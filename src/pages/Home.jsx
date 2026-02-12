import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { selectFeedPosts, toggleHrLike } from '../features/feed/feedSlice'
import { setActiveConversation } from '../features/chat/chatSlice'

const TECHNICAL_SKILLS = [
  'Java',
  'Python',
  'Artificial Intelligence',
  'Machine Learning',
  'Cloud Computing',
  'Data Science',
  'Prompt Engineer',
  'SAP',
  'Hrs',
]

const CREATIVE_SKILLS = ['Photography', 'Editing', 'Arts', 'Animation']

export function Home() {
  const dispatch = useDispatch()
  const posts = useSelector(selectFeedPosts)

  const [search, setSearch] = useState('')

  const visiblePosts = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) => {
      const hay = [
        p.title,
        p.bio,
        p.authorName,
        ...(p.skills || []),
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [posts, search])
  const groupedPosts = useMemo(() => {
    const groups = {
      Technical: [],
      Creative: [],
      Hrs: [],
    }

    visiblePosts.forEach((post) => {
      const skillsLower = (post.skills || []).map((s) => s.toLowerCase())
      const isCreative = skillsLower.some((s) =>
        CREATIVE_SKILLS.some((c) => c.toLowerCase() === s),
      )
      const isHrs = skillsLower.includes('hrs') || skillsLower.includes('hr')
      const isTechnical = skillsLower.some((s) =>
        TECHNICAL_SKILLS.some((t) => t.toLowerCase() === s),
      )

      if (isCreative) groups.Creative.push(post)
      if (isHrs) groups.Hrs.push(post)
      if (isTechnical || (!isCreative && !isHrs)) groups.Technical.push(post)
    })

    return groups
  }, [visiblePosts])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            SkillSphere
          </h1>
          <span className="inline-flex items-center rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
            Technical · Creative · Hrs
          </span>
        </div>
        <section className="rounded-2xl border border-slate-200 bg-white/70 p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 sm:text-base">
                Explore posts
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Posts from users. HRs can like and interact.
              </p>
            </div>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts…"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-primary-400 sm:w-64"
            />
          </div>

          <div className="mt-4 space-y-4">
            {['Technical', 'Creative', 'Hrs'].map((category) => {
              const postsInCategory = groupedPosts[category] || []
              if (postsInCategory.length === 0) return null

              return (
                <section key={category} className="space-y-3">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {category}
                  </h3>
                  <div className="space-y-3">
                    {postsInCategory.map((post) => {
                      const mediaUrl = (post.mediaUrl || '').trim()
                      const mediaType = (post.mediaType || '').toLowerCase()

                      const isImageFromType = mediaType === 'image'
                      const isVideoFromType = mediaType === 'video'

                      let isImageByUrl = false
                      if (!mediaType && mediaUrl) {
                        try {
                          const url = new URL(mediaUrl, window.location.href)
                          isImageByUrl = /\.(png|jpe?g|gif|webp)$/i.test(
                            url.pathname,
                          )
                        } catch {
                          isImageByUrl = false
                        }
                      }

                      const showImage = !!mediaUrl && (isImageFromType || isImageByUrl)
                      const showVideo = !!mediaUrl && isVideoFromType

                      return (
                        <article
                          key={post.id}
                          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          {showImage && (
                            <div className="mb-3 overflow-hidden rounded-lg">
                              <img
                                src={mediaUrl}
                                alt={post.title}
                                className="h-52 w-full object-cover"
                              />
                            </div>
                          )}

                          {showVideo && (
                            <div className="mb-3 overflow-hidden rounded-lg">
                              <video
                                src={mediaUrl}
                                controls
                                className="h-52 w-full rounded-lg bg-black object-cover"
                              />
                            </div>
                          )}

                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold text-slate-900">
                                {post.title}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                Posted by {post.authorName}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() =>
                                  dispatch(
                                    setActiveConversation({
                                      userId: post.authorId || post.authorName,
                                      userName: post.authorName,
                                      userPhoto: post.authorPhotoUrl || '',
                                    })
                                  )
                                }
                                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                              >
                                Chat
                              </button>
                              <button
                                type="button"
                                onClick={() => dispatch(toggleHrLike(post.id))}
                                className={[
                                  'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm transition',
                                  post.likedByHr
                                    ? 'border-primary-300 bg-primary-50 text-primary-700'
                                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
                                ].join(' ')}
                              >
                                {post.likedByHr ? 'Liked by HR' : 'HR Like'}
                                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                                  {post.likes}
                                </span>
                              </button>
                            </div>
                          </div>

                          <p className="mt-3 text-sm text-slate-700">
                            {post.bio}
                          </p>

                          {post.skills?.length ? (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {post.skills.map((s) => (
                                <span
                                  key={s}
                                  className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-medium text-primary-700"
                                >
                                  {s}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          {mediaUrl && !showImage && !showVideo && (
                            <div className="mt-3">
                              <a
                                href={mediaUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center text-xs font-medium text-primary-700 hover:underline"
                              >
                                View related media
                              </a>
                            </div>
                          )}
                        </article>
                      )
                    })}
                  </div>
                </section>
              )
            })}
            {visiblePosts.length === 0 ? (
              <p className="text-sm text-slate-600">No posts found.</p>
            ) : null}
          </div>
        </section>
      </section>
    </div>
  )
}

