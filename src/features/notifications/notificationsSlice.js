import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  getNotifications,
  markNotificationRead as markNotificationReadApi,
  markAllNotificationsRead as markAllNotificationsReadApi,
} from '../../api/client'

export const fetchNotifications = createAsyncThunk(
  'notifications/fetchNotifications',
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await getNotifications()
      return Array.isArray(data) ? data : []
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to load notifications')
    }
  }
)

export const markNotificationRead = createAsyncThunk(
  'notifications/markNotificationRead',
  async (id, { rejectWithValue }) => {
    try {
      await markNotificationReadApi(id)
      return id
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update notification')
    }
  }
)

export const markAllNotificationsRead = createAsyncThunk(
  'notifications/markAllNotificationsRead',
  async (_, { rejectWithValue }) => {
    try {
      await markAllNotificationsReadApi()
      return
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Failed to update notifications')
    }
  }
)

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotifications.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        state.items = state.items.map((n) =>
          (n.id || n._id) === action.payload ? { ...n, read: true } : n
        )
      })
      .addCase(markAllNotificationsRead.fulfilled, (state) => {
        state.items = state.items.map((n) => ({ ...n, read: true }))
      })
  },
})

export const selectNotifications = (state) => state.notifications.items
export const selectUnreadCount = (state) =>
  state.notifications.items.filter((n) => !n.read).length

export default notificationsSlice.reducer

