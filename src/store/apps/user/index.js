import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import client from 'src/services/http/ApiClient'

export const loginUser = createAsyncThunk(
  'appUsers/loginUser',
  async (data, { rejectWithValue }) => {
    try {
      const { router, ...restData } = data

      const response = await client.post(
        'admin/login',
        restData
      )

      if (response?.data?.data) {
        localStorage.setItem(
          'accessToken',
          response.data.data
        )

        router.push('/dashboard')
      }

      return response.data.data
    } catch (error) {
      return rejectWithValue(error?.response?.data)
    }
  }
)

const initialState = {
  data: {},
  userToken: '',
  loading: false,
  error: null
}

export const appUsersSlice = createSlice({
  name: 'appUsers',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(loginUser.pending, state => {
      state.loading = true
      state.error = null
    })

    builder.addCase(
      loginUser.fulfilled,
      (state, action) => {
        state.loading = false
        state.userToken = action.payload
      }
    )

    builder.addCase(
      loginUser.rejected,
      (state, action) => {
        state.loading = false
        state.error = action.payload
      }
    )
  }
})

export default appUsersSlice.reducer