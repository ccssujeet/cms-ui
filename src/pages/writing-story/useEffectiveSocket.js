import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useSelector } from 'react-redux'
import useSocket from 'src/hooks/useSocket'

export default function useEffectiveSocket() {
    const reduxSocket = useSelector((state) => state?.webSocket?.socket)

    const { socket: hookSocket } = useSocket({
        serverURL: getRuntimeEnv('NEXT_PUBLIC_SOCKET_SERVER_URL')
    })

    const socket = reduxSocket || hookSocket

    return { socket }
}
