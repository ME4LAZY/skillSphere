import express from 'express'
import Post from '../models/Post.js'
import { protect } from '../middleware/auth.js'

const router = express.Router()

router.get('/', protect, async (req, res) => {
  try {
    const posts = await Post.find()
      .sort({ createdAt: -1 })
      .lean()
    res.json(
      posts.map((p) => ({
        ...p,
        id: p._id.toString(),
        authorId: (p.authorId || p.author)?._id?.toString?.() || p.authorId?.toString?.(),
        likedByHr: (p.likedBy || []).some(
          (id) => (id?.toString?.() || id) === req.user._id.toString()
        ),
        likes: (p.likedBy || []).length,
        createdAt: p.createdAt?.getTime?.() || new Date(p.createdAt).getTime(),
      }))
    )
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/', protect, async (req, res) => {
  try {
    const { title, bio, skills, mediaUrl, mediaType } = req.body
    const post = await Post.create({
      authorId: req.user._id,
      authorName: req.user.name || 'User',
      authorPhotoUrl: req.user.photoUrl || '',
      title: title || 'Open to opportunities',
      bio: bio || '',
      skills: Array.isArray(skills) ? skills : [],
      mediaUrl: mediaUrl || '',
      mediaType: mediaType || '',
    })
    const obj = post.toObject()
    res.status(201).json({
      ...obj,
      id: obj._id.toString(),
      authorId: obj.authorId?.toString?.(),
      likedByHr: false,
      likes: 0,
      createdAt: post.createdAt?.getTime?.() || Date.now(),
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.patch('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.authorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit' })
    }
    const { title, bio, skills } = req.body
    if (title !== undefined) post.title = title
    if (bio !== undefined) post.bio = bio
    if (Array.isArray(skills)) post.skills = skills
    await post.save()
    const obj = post.toObject()
    res.json({
      ...obj,
      id: obj._id.toString(),
      authorId: obj.authorId?.toString(),
      likedByHr: (obj.likedBy || []).some(
        (id) => id?.toString() === req.user._id.toString()
      ),
      likes: (obj.likedBy || []).length,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    if (post.authorId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete' })
    }
    await post.deleteOne()
    res.json({ message: 'Post deleted' })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

router.post('/:id/like', protect, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id)
    if (!post) return res.status(404).json({ message: 'Post not found' })
    const uid = req.user._id.toString()
    const idx = (post.likedBy || []).findIndex((id) => id?.toString() === uid)
    if (idx >= 0) {
      post.likedBy.splice(idx, 1)
    } else {
      post.likedBy = post.likedBy || []
      post.likedBy.push(req.user._id)
    }
    await post.save()
    res.json({
      likedByHr: idx < 0,
      likes: (post.likedBy || []).length,
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
