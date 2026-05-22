import { createSlice } from '@reduxjs/toolkit'
import { getValueFromLocal } from 'src/utils'
import { ACCESS_TOKEN_KEYWORD, USER_INFO } from 'src/utils/Constants'

const initialState = {
  authToken: getValueFromLocal(ACCESS_TOKEN_KEYWORD),
  userData: JSON.parse(getValueFromLocal(USER_INFO))
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    updateAuthToken(state, action) {
      state.authToken = action.payload
      window.localStorage.setItem(ACCESS_TOKEN_KEYWORD, action.payload)
    },
    updateUserData(state, action) {
      state.userData = action.payload
      window.localStorage.setItem(USER_INFO, JSON.stringify(action.payload))
    },
    getUserData() {}
  }
})

export const { updateAuthToken, updateUserData } = authSlice.actions

export default authSlice.reducer
