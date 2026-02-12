import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addPost } from '../features/feed/feedSlice'
import { selectUser } from '../features/auth/authSlice'

export function CreatePost() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const [title, setTitle] = useState('')
  const [skillsText, setSkillsText] = useState('Java, Python, Machine Learning')
  const [bio, setBio] = useState('')
  const [mediaFile, setMediaFile] = useState(null)
  const [mediaPreview, setMediaPreview] = useState('')
  const [mediaType, setMediaType] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleMediaChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) {
      setMediaFile(null)
      setMediaPreview('')
      setMediaType('')
      return
    }

    if (!file.type.startsWith('image/') && !file.type.startsWith('video/')) {
      // Only allow images and videos
      setMediaFile(null)
      setMediaPreview('')
      setMediaType('')
      return
    }

    setMediaFile(file)
    const kind = file.type.startsWith('image/') ? 'image' : 'video'
    setMediaType(kind)

    const reader = new FileReader()
    reader.onload = () => {
      setMediaPreview(reader.result?.toString() || '')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    let mediaUrl = ''
    if (mediaFile && mediaPreview) {
      mediaUrl = mediaPreview
    }

    dispatch(
      addPost({
        authorId: user?.id || '',
        authorName: user?.name || 'User',
        authorPhotoUrl: user?.photoUrl || '',
        title: title.trim() || 'Open to opportunities',
        bio: bio.trim() || '',
        skills,
        mediaUrl,
        mediaType,
      })
    )
    setTitle('')
    setBio('')
    setMediaFile(null)
    setMediaPreview('')
    setMediaType('')
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 2000)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Create a post
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Share your skills and interests. HRs can discover and connect with you.
        </p>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-slate-700">Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Seeking Java Developer role"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              Skills (comma separated)
            </span>
            <input
              value={skillsText}
              onChange={(e) => setSkillsText(e.target.value)}
              placeholder="Java, Python, Machine Learning"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400"
            />
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">
              Upload image or video (showcase your skills)
            </span>
            <div className="mt-2 space-y-2">
              <input
                type="file"
                accept="image/*,video/*"
                onChange={handleMediaChange}
                className="block w-full text-sm text-slate-600 file:mr-2 file:rounded-lg file:border-0 file:bg-primary-50 file:px-3 file:py-2 file:text-sm file:font-medium file:text-primary-700 hover:file:bg-primary-100"
              />
              {mediaPreview && (
                <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-2">
                  {mediaType === 'image' ? (
                    <img
                      src={mediaPreview}
                      alt="Preview"
                      className="max-h-60 w-full object-cover"
                    />
                  ) : (
                    <video
                      src={mediaPreview}
                      controls
                      className="max-h-60 w-full rounded-lg bg-black"
                    />
                  )}
                </div>
              )}
            </div>
          </label>

          <label className="block">
            <span className="text-sm font-medium text-slate-700">Bio</span>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Describe your strengths and what you're looking for…"
              rows={3}
              className="mt-1 w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400"
            />
          </label>

          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="inline-flex rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary-700"
            >
              Post
            </button>
            {submitted && (
              <span className="text-sm text-green-600">Post published!</span>
            )}
          </div>
        </form>
      </section>
    </div>
  )
}
