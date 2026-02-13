import { configureStore } from '@reduxjs/toolkit'
import skillsReducer from './features/skills/skillsSlice'
import feedReducer from './features/feed/feedSlice'
import authReducer from './features/auth/authSlice'
import chatReducer from './features/chat/chatSlice'
import notificationsReducer from './features/notifications/notificationsSlice'

export const store = configureStore({
  reducer: {
    skills: skillsReducer,
    feed: feedReducer,
    auth: authReducer,
    chat: chatReducer,
    notifications: notificationsReducer,
  },
})

