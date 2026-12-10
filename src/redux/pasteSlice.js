import { createSlice } from '@reduxjs/toolkit'

const loadPastes = () => {
  try {
    const savedPastes = localStorage.getItem('pastes')
    const parsedPastes = savedPastes ? JSON.parse(savedPastes) : []
    return Array.isArray(parsedPastes) ? parsedPastes : []
  } catch (error) {
    console.error('Unable to load saved pastes from local storage.', error)
    return []
  }
}

const pasteSlice = createSlice({
  name: 'paste',
  initialState: {
    pastes: loadPastes(),
  },
  reducers: {
    addToPastes: (state, action) => {
      state.pastes.unshift(action.payload)
    },
    updateToPastes: (state, action) => {
      const index = state.pastes.findIndex(
        (paste) => paste._id === action.payload._id,
      )
      if (index !== -1) {
        state.pastes[index] = action.payload
      }
    },
    removeFromPastes: (state, action) => {
      state.pastes = state.pastes.filter((paste) => paste._id !== action.payload)
    },
    resetAllPastes: (state) => {
      state.pastes = []
    },
  },
})

export const {
  addToPastes,
  updateToPastes,
  removeFromPastes,
  resetAllPastes,
} = pasteSlice.actions

export default pasteSlice.reducer
