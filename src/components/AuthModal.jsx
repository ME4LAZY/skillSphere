import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { requestOtp, verifyOtp } from '../api/client'
import { setAuth } from '../features/auth/authSlice'

const tabs = [
  { key: 'login', label: 'Login' },
  { key: 'signup', label: 'Sign up' },
]

export function AuthModal({ onClose, onSuccess }) {
  const dispatch = useDispatch()
  const [tab, setTab] = useState('login')
  const [step, setStep] = useState('form') // form | otp
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [photo, setPhoto] = useState(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [bio, setBio] = useState('')
  const [skillsText, setSkillsText] = useState('')
  const [otp, setOtp] = useState('')

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setPhoto(file)
      const reader = new FileReader()
      reader.onload = () => setPhotoPreview(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleRequestOtp = async (e) => {
    e.preventDefault()
    setError('')
    const emailVal = email.trim().toLowerCase()
    if (!emailVal) {
      setError('Email is required')
      return
    }
    setLoading(true)
    try {
      const payload = { email: emailVal }
      if (tab === 'signup') {
        if (!name.trim()) {
          setError('Name is required for sign up')
          setLoading(false)
          return
        }
        if (!photo) {
          setError('Profile photo is required for sign up')
          setLoading(false)
          return
        }
        const reader = new FileReader()
        const photoData = await new Promise((res) => {
          reader.onload = () => res(reader.result)
          reader.readAsDataURL(photo)
        })
        Object.assign(payload, {
          name: name.trim(),
          phone: phone.trim() || undefined,
          password: password || undefined,
          photoUrl: photoData,
          bio: bio.trim() || undefined,
          skills: skillsText.split(',').map((s) => s.trim()).filter(Boolean),
        })
      }
      await requestOtp(payload)
      setStep('otp')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = async (e) => {
    e.preventDefault()
    setError('')
    if (!otp.trim()) {
      setError('Enter the OTP you received')
      return
    }
    setLoading(true)
    try {
      const { data } = await verifyOtp({ email: email.trim().toLowerCase(), otp: otp.trim() })
      localStorage.setItem('skillsphere_token', data.token)
      localStorage.setItem('skillsphere_user', JSON.stringify(data.user))
      dispatch(setAuth(data.user))
      onSuccess?.()
      onClose?.()
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired OTP')
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setStep('form')
    setOtp('')
    setError('')
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
          aria-label="Close"
        >
          ×
        </button>
        <div className="mb-4 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => { setTab(t.key); resetForm(); }}
              className={`flex-1 rounded-lg px-3 py-2 text-sm font-medium ${
                tab === t.key ? 'bg-primary-100 text-primary-700' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {step === 'form' ? (
          <form onSubmit={handleRequestOtp} className="space-y-3">
            {tab === 'signup' && (
              <>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Name *</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Phone (optional)</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Profile photo *</span>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="h-12 w-12 overflow-hidden rounded-full bg-slate-100">
                      {photoPreview ? (
                        <img src={photoPreview} alt="" className="h-full w-full object-cover" />
                      ) : (
                        <span className="flex h-full w-full items-center justify-center text-lg text-slate-400">👤</span>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      className="text-sm file:rounded-lg file:border-0 file:bg-primary-50 file:px-3 file:py-1.5 file:text-primary-700"
                    />
                  </div>
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Bio (optional)</span>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={2}
                    placeholder="Short intro"
                    className="mt-1 w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-slate-700">Skills (optional)</span>
                  <input
                    type="text"
                    value={skillsText}
                    onChange={(e) => setSkillsText(e.target.value)}
                    placeholder="Java, Python, React"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </label>
              </>
            )}
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email *</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                required
              />
            </label>
            {tab === 'signup' && (
              <label className="block">
                <span className="text-sm font-medium text-slate-700">Password (optional)</span>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="For future login"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </label>
            )}
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send OTP to Email'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <p className="text-sm text-slate-600">
              Enter the 6-digit OTP sent to <strong>{email}</strong>
            </p>
            <input
              type="text"
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              placeholder="000000"
              maxLength={6}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-center text-lg font-mono tracking-widest"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={loading || otp.length < 6}
              className="w-full rounded-lg bg-primary-600 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {loading ? 'Verifying...' : 'Verify & Continue'}
            </button>
            <button
              type="button"
              onClick={resetForm}
              className="w-full text-sm text-slate-500 hover:text-slate-700"
            >
              Change email
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
