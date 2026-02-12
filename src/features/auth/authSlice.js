import { createSlice } from '@reduxjs/toolkit'

const loadUser = () => {
  try {
    const saved = localStorage.getItem('skillsphere_user')
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

const saveUser = (user) => {
  try {
    if (user) localStorage.setItem('skillsphere_user', JSON.stringify(user))
    else localStorage.removeItem('skillsphere_user')
  } catch {}
}

const loadUsers = () => {
  try {
    const saved = localStorage.getItem('skillsphere_users')
    if (saved) return JSON.parse(saved)
  } catch {}
  return []
}

const saveUsers = (users) => {
  try {
    localStorage.setItem('skillsphere_users', JSON.stringify(users))
  } catch {}
}

const initialState = {
  user: loadUser(),
  users: loadUsers(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    register(state, action) {
      const { name, email, password, photoUrl } = action.payload
      const exists = state.users.some((u) => u.email === email)
      if (exists) return state
      const user = {
        id: `u${Date.now()}`,
        name,
        email,
        password,
        photoUrl: photoUrl || '',
      }
      state.users.push(user)
      saveUsers(state.users)
      return state
    },
    login(state, action) {
      const { email, password } = action.payload
      const user = state.users.find(
        (u) => u.email === email && u.password === password
      )
      if (user) {
        state.user = {
          id: user.id,
          name: user.name,
          email: user.email,
          photoUrl: user.photoUrl,
        }
        saveUser(state.user)
      }
      return state
    },
    logout(state) {
      state.user = null
      saveUser(null)
      return state
    },
    updateUserPhoto(state, action) {
      if (state.user) {
        state.user.photoUrl = action.payload
        saveUser(state.user)
        const u = state.users.find((x) => x.id === state.user.id)
        if (u) u.photoUrl = action.payload
        saveUsers(state.users)
      }
      return state
    },
  },
})

export const { register, login, logout, updateUserPhoto } = authSlice.actions
export const selectUser = (state) => state.auth.user
export const selectUsers = (state) => state.auth.users
export const selectIsAuthenticated = (state) => !!state.auth.user

export default authSlice.reducer
