import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

function signToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  )
}

// Register with email + password
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, photoUrl, bio, skills } = req.body

    const emailVal = (email || '').trim().toLowerCase()
    if (!name || !emailVal || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' })
    }

    const existing = await User.findOne({ email: emailVal })
    if (existing) {
      return res.status(400).json({ message: 'Email is already registered' })
    }

    const user = await User.create({
      name: name.trim(),
      email: emailVal,
      phone: (phone || '').trim() || undefined,
      password,
      photoUrl: photoUrl || '',
      bio: bio || '',
      skills: Array.isArray(skills) ? skills : [],
      isVerified: true,
    })

    const token = signToken(user._id.toString())
    const u = user.toObject()
    delete u.password

    res.status(201).json({
      token,
      user: {
        ...u,
        id: user._id.toString(),
        _id: user._id.toString(),
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message || 'Registration failed' })
  }
})

// Login with email + password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const emailVal = (email || '').trim().toLowerCase()

    if (!emailVal || !password) {
      return res.status(400).json({ message: 'Email and password are required' })
    }

    const user = await User.findOne({ email: emailVal })
    if (!user || !user.password) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid email or password' })
    }

    const token = signToken(user._id.toString())
    const u = user.toObject()
    delete u.password

    res.json({
      token,
      user: {
        ...u,
        id: user._id.toString(),
        _id: user._id.toString(),
      },
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message || 'Login failed' })
  }
})

export default router
