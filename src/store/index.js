// ** Toolkit imports
import { configureStore } from '@reduxjs/toolkit'

// ** Reducers
import adminReducer from './apps/admin'
import authReducer from './apps/authentication/slice'
import socketReducer from './apps/socket/slice'
import appUsersReducer from './apps/user'
import domainReducer from './apps/domain/slice'

export const store = configureStore({
  reducer: {
    user: appUsersReducer,
    admin: adminReducer,
    auth: authReducer,
    webSocket: socketReducer,
    domains: domainReducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false
    })
})
