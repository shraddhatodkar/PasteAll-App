import { configureStore } from '@reduxjs/toolkit'
import pasteReducer from './redux/pasteSlice'

export const store = configureStore({
  reducer: {
    paste: pasteReducer,
  },
})

store.subscribe(() => {
  try {
    localStorage.setItem('pastes', JSON.stringify(store.getState().paste.pastes))
  } catch (error) {
    console.error('Unable to save pastes to local storage.', error)
  }
})
