import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import {
  fetchSkills,
  selectAllSkills,
  selectSelectedSkill,
  selectSkill,
  selectSkillsStatus,
} from '../features/skills/skillsSlice'
import {
  fetchPosts,
  selectFeedPosts,
  selectFeedStatus,
} from '../features/feed/feedSlice'
import { selectUser } from '../features/auth/authSlice'
import { setActiveConversation } from '../features/chat/chatSlice'

export function SkillDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const skills = useSelector(selectAllSkills)
  const status = useSelector(selectSkillsStatus)
  const selectedSkill = useSelector(selectSelectedSkill)
  const posts = useSelector(selectFeedPosts)
  const feedStatus = useSelector(selectFeedStatus)
  const currentUser = useSelector(selectUser)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchSkills())
    }
  }, [dispatch, status])

  useEffect(() => {
    if (feedStatus === 'idle') {
      dispatch(fetchPosts())
    }
  }, [dispatch, feedStatus])

  useEffect(() => {
    if (!id) return
    dispatch(selectSkill(id))
  }, [dispatch, id])

  const skill =
    selectedSkill ||
    skills.find((s) => String(s.id) === String(id)) ||
    (status === 'succeeded' ? null : undefined)

  const relatedPosts = useMemo(() => {
    if (!skill) return []
    const nameLower = (skill.name || '').toLowerCase()
    const tagSet = new Set((skill.tags || []).map((t) => t.toLowerCase()))
    return posts.filter((post) => {
      const skillNames = (post.skills || []).map((s) => s.toLowerCase())
      return skillNames.some((s) => s === nameLower || tagSet.has(s))
    })
  }, [skill, posts])

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Loading skill…</p>
      </div>
    )
  }

  if (!skill) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Skill not found.</p>
        <button
          type="button"
          onClick={() => navigate('/skills')}
          className="mt-4 inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          Back to skills
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-xs font-medium text-slate-600 hover:text-slate-800"
      >
        ← Back
      </button>

      <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm">
        {skill.imageUrl && (
          <div className="h-56 w-full overflow-hidden bg-slate-100">
            <img
              src={skill.imageUrl}
              alt={skill.name}
              className="h-full w-full object-cover"
            />
          </div>
        )}
        <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary-600">
              {skill.category}
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
              {skill.name}
            </h1>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-800">
              Level: {skill.level}
            </span>
          </div>
        </div>

        {skill.description && (
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            {skill.description}
          </p>
        )}

        {skill.tags?.length ? (
          <div className="mt-4">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Focus areas
            </h2>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {skill.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full bg-primary-50 px-2.5 py-0.5 text-[11px] font-medium text-primary-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        <section className="mt-8 border-t border-slate-200 pt-6">
          <h2 className="text-sm font-semibold text-slate-900">
            Posts for this skill
          </h2>
          {feedStatus === 'loading' && (
            <p className="mt-2 text-sm text-slate-600">Loading posts…</p>
          )}
          {feedStatus === 'succeeded' && relatedPosts.length === 0 && (
            <p className="mt-2 text-sm text-slate-600">
              No posts found matching this skill yet.
            </p>
          )}
          {relatedPosts.length > 0 && (
            <div className="mt-4 space-y-3">
              {relatedPosts.map((post) => {
                const createdAtText = post.createdAt
                  ? new Date(post.createdAt).toLocaleString()
                  : ''
                const isMine =
                  currentUser &&
                  post.authorId &&
                  String(post.authorId) ===
                    String(currentUser.id || currentUser._id)

                return (
                  <article
                    key={post.id || post._id}
                    className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {post.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          Posted by {post.authorName}
                          {isMine && (
                            <span className="ml-1 text-[11px] text-slate-400">
                              (You)
                            </span>
                          )}
                        </p>
                        {post.authorEmail && (
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            Email: <span className="font-medium">{post.authorEmail}</span>
                          </p>
                        )}
                        {post.authorPhone && (
                          <p className="mt-0.5 text-[11px] text-slate-500">
                            Phone: <span className="font-medium">{post.authorPhone}</span>
                          </p>
                        )}
                        {createdAtText && (
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            Uploaded: {createdAtText}
                          </p>
                        )}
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
                              }),
                            )
                          }
                          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
                        >
                          Chat
                        </button>
                        <button
                          type="button"
                          onClick={() => navigate(`/posts/${post.id || post._id}`)}
                          className="inline-flex items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm transition hover:bg-slate-50"
                        >
                          View post
                        </button>
                      </div>
                    </div>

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
                  </article>
                )
              })}
            </div>
          )}
        </section>
        </div>
      </div>
    </div>
  )
}

