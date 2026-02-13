import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  fetchNotifications,
  markNotificationRead,
  markAllNotificationsRead,
  selectNotifications,
  selectUnreadCount,
} from '../features/notifications/notificationsSlice'
import { setActiveConversation } from '../features/chat/chatSlice'

export function Notifications() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectNotifications)
  const unread = useSelector(selectUnreadCount)

  useEffect(() => {
    dispatch(fetchNotifications())
  }, [dispatch])

  const handleOpen = (n) => {
    if (!n.read) {
      dispatch(markNotificationRead(n.id || n._id))
    }
    const meta = n.meta || {}
    if (meta.postId) {
      navigate(`/posts/${meta.postId}`)
    } else if (meta.fromId) {
      dispatch(
        setActiveConversation({
          userId: meta.fromId,
          userName: meta.fromName || 'Contact',
          userPhoto: '',
        }),
      )
    }
  }

  const handleMarkAll = () => {
    if (unread > 0) {
      dispatch(markAllNotificationsRead())
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Updates about your posts and messages.
          </p>
        </div>
        <button
          type="button"
          onClick={handleMarkAll}
          disabled={unread === 0}
          className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-default disabled:opacity-50"
        >
          Mark all as read
        </button>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm sm:p-6">
        {items.length === 0 ? (
          <p className="text-sm text-slate-600">You have no notifications yet.</p>
        ) : (
          <ul className="space-y-2">
            {items.map((n) => (
              <li key={n.id || n._id}>
                <button
                  type="button"
                  onClick={() => handleOpen(n)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl border px-3 py-2 text-left text-sm transition ${
                    n.read
                      ? 'border-slate-200 bg-white hover:bg-slate-50'
                      : 'border-primary-200 bg-primary-50 hover:bg-primary-100'
                  }`}
                >
                  <div>
                    <p className="font-medium text-slate-900">{n.message}</p>
                    {n.createdAt && (
                      <p className="mt-0.5 text-xs text-slate-500">
                        {new Date(n.createdAt).toLocaleString()}
                      </p>
                    )}
                  </div>
                  {!n.read && (
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary-500" />
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
