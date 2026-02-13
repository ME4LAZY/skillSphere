import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { updateProfile } from '../features/auth/authSlice'
import { selectUser } from '../features/auth/authSlice'

const INTERESTED_OPTIONS = [
  'Java', 'Python', 'Machine Learning', 'Artificial Intelligence',
  'Cloud Computing', 'Data Science', 'Prompt Engineer', 'SAP',
  'Photography', 'Editing', 'Arts', 'Animation', 'Hrs', 'Full Stack',
]

export function Profile() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [skillsText, setSkillsText] = useState('')
  const [interestedFields, setInterestedFields] = useState([])
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (user) {
      setName(user.name || '')
      setPhone(user.phone || '')
      setBio(user.bio || '')
      setSkillsText((user.skills || []).join(', '))
      setInterestedFields(user.interestedFields || [])
    }
  }, [user])

  const toggleInterested = (field) => {
    setInterestedFields((prev) =>
      prev.includes(field) ? prev.filter((f) => f !== field) : [...prev, field]
    )
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const skills = skillsText.split(',').map((s) => s.trim()).filter(Boolean)
    await dispatch(updateProfile({ name, phone, bio, skills, interestedFields }))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-slate-900">Edit profile</h1>
      <p className="mt-1 text-sm text-slate-600">
        Update your skills and choose fields that match your passion.
      </p>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Phone</span>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Bio</span>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            rows={3}
            className="mt-1 w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Skills (comma separated)</span>
          <input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="Java, Python, React"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </label>
        <div>
          <span className="text-sm font-medium text-slate-700">Interested fields (match your passion)</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {INTERESTED_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => toggleInterested(opt)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  interestedFields.includes(opt)
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
        <button
          type="submit"
          className="rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-700"
        >
          {saved ? 'Saved!' : 'Save profile'}
        </button>
      </form>
    </div>
  )
}
