import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { addPost, selectFeedPosts } from '../features/feed/feedSlice'

const navLinkBase =
  'inline-flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors'

export function Navbar({ onToggleSidebar }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [skillsText, setSkillsText] = useState('Java, Python, Machine Learning')
  const [bio, setBio] = useState('')
  const [mediaUrl, setMediaUrl] = useState('')

  const dispatch = useDispatch()
  const posts = useSelector(selectFeedPosts)

  const profile = useMemo(
    () => ({
      name: 'Mallikarjun',
      bio: 'Aspiring software engineer focused on building practical skills and shipping projects.',
    }),
    [],
  )

  const myPosts = useMemo(
    () => posts.filter((p) => p.authorName === profile.name),
    [posts, profile.name],
  )

  return (
    <header className="border-b bg-white/70 backdrop-blur-sm">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Open categories sidebar"
            onClick={() => onToggleSidebar?.()}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-primary-300 hover:text-primary-700"
          >
            <span className="flex flex-col items-center justify-center gap-0.5">
              <span className="block h-0.5 w-4 rounded-full bg-current" />
              <span className="block h-0.5 w-4 rounded-full bg-current" />
              <span className="block h-0.5 w-4 rounded-full bg-current" />
            </span>
          </button>

          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-500 text-white font-semibold">
              SS
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                SkillSphere
              </p>
              <p className="text-xs text-slate-500">
                Grow and showcase your skills
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-sm">
          <div className="hidden items-center gap-2 md:flex">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/skills"
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Skills
            </NavLink>
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                [
                  navLinkBase,
                  isActive
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-100',
                ].join(' ')
              }
            >
              Dashboard
            </NavLink>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsProfileOpen((previous) => !previous)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-2 py-1 shadow-sm transition hover:border-primary-300 hover:bg-primary-50"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 text-xs font-semibold text-white">
                {profile.name.slice(0, 1).toUpperCase()}
              </span>
              <span className="hidden text-xs font-medium text-slate-700 sm:inline">
                {profile.name}
              </span>
            </button>

            {isProfileOpen && (
              <div className="absolute right-0 z-50 mt-2 w-72 rounded-2xl border border-slate-200 bg-white p-3 text-xs shadow-xl sm:w-80">
                <div className="flex items-start gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 text-sm font-semibold text-white">
                    {profile.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {profile.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      {profile.bio}
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl bg-slate-50 p-2">
                  <p className="text-[11px] font-semibold text-slate-700">
                    Posts you&apos;ve added
                  </p>
                  <div className="mt-1 max-h-40 space-y-1.5 overflow-y-auto pr-1">
                    {myPosts.length === 0 ? (
                      <p className="text-[11px] text-slate-500">
                        You haven&apos;t added any posts yet from the home
                        feed.
                      </p>
                    ) : (
                      myPosts.map((post) => (
                        <div
                          key={post.id}
                          className="rounded-lg bg-white px-2 py-1.5 shadow-sm"
                        >
                          <p className="truncate text-[11px] font-semibold text-slate-900">
                            {post.title}
                          </p>
                          {post.skills?.length ? (
                            <p className="mt-0.5 line-clamp-1 text-[10px] text-slate-600">
                              Skills:{' '}
                              {post.skills
                                .slice(0, 3)
                                .join(', ')
                                .toString()}
                              {post.skills.length > 3 ? '…' : ''}
                            </p>
                          ) : null}
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <form
                  className="mt-3 grid gap-2 rounded-xl bg-slate-50 p-2"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const skills = skillsText
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean)
                    dispatch(
                      addPost({
                        authorName: profile.name,
                        title: title.trim() || 'Open to opportunities',
                        bio: bio.trim() || profile.bio,
                        skills,
                        mediaUrl: mediaUrl.trim(),
                      }),
                    )
                    setTitle('')
                    setBio('')
                    setMediaUrl('')
                  }}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Create a post
                  </p>
                  <label className="grid gap-1">
                    <span className="text-[11px] font-medium text-slate-600">
                      Title
                    </span>
                    <input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Seeking Java Developer role"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-800 shadow-sm outline-none transition focus:border-primary-400"
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-[11px] font-medium text-slate-600">
                      Skills (comma separated)
                    </span>
                    <input
                      value={skillsText}
                      onChange={(e) => setSkillsText(e.target.value)}
                      placeholder="Java, Python, Machine Learning"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-800 shadow-sm outline-none transition focus:border-primary-400"
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-[11px] font-medium text-slate-600">
                      Media link (image or video)
                    </span>
                    <input
                      value={mediaUrl}
                      onChange={(e) => setMediaUrl(e.target.value)}
                      placeholder="https://… (optional)"
                      className="rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-800 shadow-sm outline-none transition focus:border-primary-400"
                    />
                  </label>
                  <label className="grid gap-1">
                    <span className="text-[11px] font-medium text-slate-600">
                      Bio
                    </span>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Describe your strengths in 1–2 lines…"
                      rows={2}
                      className="resize-none rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-[11px] text-slate-800 shadow-sm outline-none transition focus:border-primary-400"
                    />
                  </label>
                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex items-center rounded-lg bg-primary-600 px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm transition hover:bg-primary-700"
                    >
                      Post
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}

