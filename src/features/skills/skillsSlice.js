import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchSkills as fetchSkillsApi } from '../../api/client'

export const fetchSkills = createAsyncThunk('skills/fetchSkills', async () => {
  const skills = await fetchSkillsApi()
  return skills
})

const skillsSlice = createSlice({
  name: 'skills',
  initialState: {
    items: [],
    status: 'idle',
    error: null,
    selectedSkillId: null,
  },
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
        state.error = action.error.message || 'Failed to load skills'
      })
  },
})

export const { selectSkill } = skillsSlice.actions

export const selectAllSkills = (state) => state.skills.items
export const selectSkillsStatus = (state) => state.skills.status
export const selectSkillsError = (state) => state.skills.error
export const selectSelectedSkill = (state) => {
  const { items, selectedSkillId } = state.skills
  return items.find((s) => s.id === Number(selectedSkillId)) || null
}

export default skillsSlice.reducer

