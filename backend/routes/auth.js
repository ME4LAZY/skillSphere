import express from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import OtpVerification from '../models/OtpVerification.js'
import { generateOTP, getExpiryMinutes } from '../utils/otp.js'
import { sendOTPEmail } from '../utils/email.js'

const router = express.Router()

function signToken(userId) {
  return jwt.sign(
    { userId },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  )
}

router.post('/request-otp', async (req, res) => {
  try {
    const { email, phone, name, password, photoUrl, bio, skills } = req.body
    const emailVal = (email || '').trim().toLowerCase()
    if (!emailVal) {
      return res.status(400).json({ message: 'Email is required' })
    }

    const otp = generateOTP(6)
    const expiresAt = getExpiryMinutes(5)

    await OtpVerification.deleteMany({ email: emailVal })
    await OtpVerification.create({
      email: emailVal,
      phone: (phone || '').trim() || undefined,
      otp,
      expiresAt,
      pendingUserData: name ? { name, phone: (phone || '').trim(), password, photoUrl, bio, skills: Array.isArray(skills) ? skills : [] } : undefined,
    })

    await sendOTPEmail(emailVal, otp)

    res.json({ message: 'OTP sent to your email', email: emailVal })
  } catch (err) {
    console.error(err)
    res.status(500).json({ message: err.message || 'Failed to send OTP' })
  }
})

router.post('/verify-otp', async (req, res) => {
  try {
    const { email, otp } = req.body
    const emailVal = (email || '').trim().toLowerCase()
    if (!emailVal || !otp) {
      return res.status(400).json({ message: 'Email and OTP are required' })
    }

    const record = await OtpVerification.findOne({
      email: emailVal,
      otp: String(otp).trim(),
      expiresAt: { $gt: new Date() },
    }).sort({ createdAt: -1 })

    if (!record) {
      return res.status(400).json({ message: 'Invalid or expired OTP' })
    }

    let user = await User.findOne({ email: emailVal })
    const pending = record.pendingUserData

    if (!user) {
      if (!pending?.name) {
        return res.status(400).json({ message: 'Signup data missing. Request OTP again with name and other details.' })
      }
      user = await User.create({
        name: pending.name,
        email: emailVal,
        phone: pending.phone || undefined,
        password: pending.password || undefined,
        photoUrl: pending.photoUrl || '',
        bio: pending.bio || '',
        skills: pending.skills || [],
        isVerified: true,
      })
    } else {
      user.isVerified = true
      await user.save({ validateBeforeSave: false })
    }

    await OtpVerification.deleteMany({ email: emailVal })

    const token = signToken(user._id.toString())
    const userObj = user.toObject ? user.toObject() : user
    delete userObj.password

    const u = user.toObject ? user.toObject() : user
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
    res.status(500).json({ message: err.message || 'Verification failed' })
  }
})

export default router
