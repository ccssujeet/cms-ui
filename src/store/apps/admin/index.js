import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { axios, auth_axios } from '../../../services/config/apiConfig'

export const createAdmin = createAsyncThunk('admin/createAdmin', async (data, { getState, dispatch }) => {
  // const { router, ...restData } = data
  const response = await auth_axios.post('admin/create', data)

  return response.data.data
})

const initialState = {
  data: {},
  loading: false,
  error: null
}

export const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(createAdmin.pending, state => {
      state.loading = true
      state.error = undefined
    })
    builder.addCase(createAdmin.fulfilled, (state, action) => {
      state.loading = false
      state.data = action.payload
    })
    builder.addCase(createAdmin.rejected, (state, action) => {
      state.loading = false
      state.error = action.error.message
    })
  }
})

export const {} = adminSlice.actions

export default adminSlice.reducer
