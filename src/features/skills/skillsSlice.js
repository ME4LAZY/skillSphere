import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getSkills } from '../../api/client'

export const fetchSkills = createAsyncThunk('skills/fetchSkills', async (_, { rejectWithValue }) => {
  try {
    const { data } = await getSkills()
    return Array.isArray(data) ? data.map((s) => ({ ...s, id: s.id || s._id })) : []
  } catch (err) {
    return rejectWithValue(err.response?.data?.message || 'Failed to fetch skills')
  }
})

const skillsSlice = createSlice({
  name: 'skills',
  initialState: { items: [], status: 'idle', error: null, selectedSkillId: null },
  reducers: {
    selectSkill(state, action) {
      state.selectedSkillId = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSkills.pending, (state) => {
        state.status = 'loading'
        state.error = null
      })
      .addCase(fetchSkills.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchSkills.rejected, (state, action) => {
        state.status = 'failed'
        state.error = action.payload
      })
  },
})

export const { selectSkill } = skillsSlice.actions
export const selectAllSkills = (state) => state.skills.items
export const selectSkillsStatus = (state) => state.skills.status
export const selectSkillsError = (state) => state.skills.error
export const selectSelectedSkill = (state) => {
  const { items, selectedSkillId } = state.skills
  return items.find((s) => String(s.id) === String(selectedSkillId)) || null
}

export default skillsSlice.reducer
