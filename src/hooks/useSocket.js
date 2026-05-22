import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import { store } from 'src/store'
import { WEBSOCKET_EVENT } from 'src/utils/Constants'

const useSocket = (props) => {

    // ** Props
    const { serverURL = getRuntimeEnv('NEXT_PUBLIC_SOCKET_SERVER_URL') } = props

    // ** States
    const [socket, setSocket] = useState()
    const auth = store?.getState()?.auth

    // ** Methods
    const initializeSocket = async () => {
        // ** Variables
        // const isWebSocketConneted = localStorage.getItem(WEBSOCKET_CONNECTION_STATUS_KEY) === WEBSOCKET_CONNECTION_STATUS.CONNECTED

        // ** Socket Connection;
        const socketConnection = io(serverURL, {
            transports: ['websocket']
        })

        socketConnection?.on(WEBSOCKET_EVENT.CONNECT, () => {
            setSocket(socketConnection)
        })

        socketConnection?.on(WEBSOCKET_EVENT.DISCONNECT, () => {
            setSocket(undefined)
        })

        return socketConnection
    }

    // ** Hooks
    useEffect(() => {
        const socketConnection = initializeSocket()

        return () => {
            socketConnection?.then((socket) => socket?.disconnect())
        }
    }, [serverURL])

    return { socket }

}

export default useSocket
