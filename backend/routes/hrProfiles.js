import express from 'express'
import HRProfile from '../models/HRProfile.js'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', protect, async (req, res) => {
  try {
    const hrs = await HRProfile.find()
      .populate('userId', 'name email photoUrl')
      .lean()
    const list = hrs.map((h) => ({
      id: h._id.toString(),
      userId: h.userId?._id?.toString(),
      name: h.name,
      company: h.company,
      role: h.role,
      photoUrl: h.photoUrl || h.userId?.photoUrl,
      skills: h.skills || [],
      bio: h.bio,
    }))
    res.json(list)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
