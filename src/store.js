import { configureStore } from '@reduxjs/toolkit'
import skillsReducer from './features/skills/skillsSlice'
import feedReducer from './features/feed/feedSlice'

export const store = configureStore({
  reducer: {
    skills: skillsReducer,
    feed: feedReducer,
  },
})

