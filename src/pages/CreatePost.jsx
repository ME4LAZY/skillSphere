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
  const [mediaUrl, setMediaUrl] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    dispatch(
      addPost({
        authorId: user?.id || '',
        authorName: user?.name || 'User',
        authorPhotoUrl: user?.photoUrl || '',
        title: title.trim() || 'Open to opportunities',
        bio: bio.trim() || '',
        skills,
        mediaUrl: mediaUrl.trim(),
      })
    )
    setTitle('')
    setBio('')
    setMediaUrl('')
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
              Image URL (showcase your skills)
            </span>
            <input
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://… (optional - project screenshot, portfolio image)"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-primary-400"
            />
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
