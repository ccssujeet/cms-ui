import { createSlice } from '@reduxjs/toolkit';
import { WEBSOCKET_CONNECTION_ID_KEY, WEBSOCKET_CONNECTION_STATUS, WEBSOCKET_CONNECTION_STATUS_KEY } from 'src/utils/Constants';

const initialState = {
    socket: undefined
}

export const webSocket = createSlice({
    name: 'webSocket',
    initialState,
    reducers: {
        updateConnection: (state, action) => {
            state.socket = action?.payload

            localStorage.setItem(
                WEBSOCKET_CONNECTION_STATUS_KEY,
                action.payload !== undefined ?
                    WEBSOCKET_CONNECTION_STATUS.CONNECTED :
                    WEBSOCKET_CONNECTION_STATUS.DISCONNECTED)
            localStorage.setItem(WEBSOCKET_CONNECTION_ID_KEY, action?.payload?.id)
        }
    },
})

// Action creators are generated for each case reducer function
export const { updateConnection } = webSocket.actions

export default webSocket.reducer