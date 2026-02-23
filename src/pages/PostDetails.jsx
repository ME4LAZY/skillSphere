import { useEffect, useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchPosts, selectFeedPosts, selectFeedStatus } from '../features/feed/feedSlice.js'

export function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const posts = useSelector(selectFeedPosts)
  const status = useSelector(selectFeedStatus)

  useEffect(() => {
    if (status === 'idle') dispatch(fetchPosts())
  }, [dispatch, status])

  const post = useMemo(() => {
    return posts.find((p) => String(p.id || p._id) === String(id))
  }, [posts, id])

  if (status === 'loading' || status === 'idle') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Loading post…</p>
      </div>
    )
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <p className="text-sm text-slate-600">Post not found.</p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-4 inline-flex items-center rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          ← Go back
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">{post.title}</h1>
        {post.skills?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {post.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {post.bio && <p className="mt-4 text-sm text-slate-700">{post.bio}</p>}

        {post.mediaUrl && (
          <div className="mt-4 overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
            <img src={post.mediaUrl} alt="" className="w-full object-cover" />
            <div className="mt-2 space-y-1 text-xs text-slate-600">
              <p>
                Posted by{' '}
                <span className="font-semibold text-slate-800">
                  {post.authorName || post.user?.name || 'Unknown'}
                </span>
              </p>

              {(post.authorEmail || post.user?.email) && (
                <p>
                  Email:{' '}
                  <a
                    href={`mailto:${post.authorEmail || post.user?.email}`}
                    className="text-primary-700 hover:underline"
                  >
                    {post.authorEmail || post.user?.email}
                  </a>
                </p>
              )}

              {(post.authorPhone || post.user?.phone) && (
                <p>
                  Phone:{' '}
                  <a
                    href={`tel:${post.authorPhone || post.user?.phone}`}
                    className="text-primary-700 hover:underline"
                  >
                    {post.authorPhone || post.user?.phone}
                  </a>
                </p>
              )}

              {post.createdAt && (
                <p className="text-[11px] text-slate-400">
                  Uploaded: {new Date(post.createdAt).toLocaleString()}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
