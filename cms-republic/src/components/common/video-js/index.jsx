import { useRef, useEffect, useState } from 'react'
import videojs from 'video.js'
import "videojs-youtube"
import 'video.js/dist/video-js.css'

export const VideoJS = (props) => {
    // ** Props
    const { options, onReady, onPlay, onStop } = props

    // ** States/Refs
    const [isInViewport, setIsInViewport] = useState(true)
    const videoRef = useRef(null)
    const playerRef = useRef(null)

    // ** Hooks
    useEffect(() => {

        // Make sure Video.js player is only initialized once
        if (!playerRef.current) {
            // The Video.js player needs to be _inside_ the component el for React 18 Strict Mode.
            const videoElement = document.createElement('video-js')

            videoElement.classList.add('vjs-big-play-centered', 'w-full', 'aspect-video')
            videoRef?.current?.appendChild(videoElement)

            const player = playerRef.current = videojs(videoElement, options, () => {
                onReady && onReady(player)
            })

            // Attach event listeners for play and playing events
            player.on('play', () => {
                // Add your custom callback here
                if (onPlay) {
                    onPlay()
                }
            })

            player.on('pause', () => {
                // Add your custom callback here
                if (onStop) {
                    onStop()
                }
            })

        } else {
            // You could update an existing player in the `else` block here
            const player = playerRef.current

            player.autoplay(options.autoplay)
            player.src(options.sources)
        }
        /* eslint-disable-next-line react-hooks/exhaustive-deps */
    }, [options, videoRef])

    // Dispose the Video.js player when the functional component unmounts
    useEffect(() => {
        const player = playerRef.current

        if (player) {
            player.on('play', () => {
                const allPlayers = videojs.getPlayers()
                Object.keys(allPlayers).forEach((key) => {
                    if (key !== player.id()) {
                        allPlayers[key].pause()
                    }
                })
            })
        }

        return () => {
            if (player && !player.isDisposed()) {
                player.dispose()
                playerRef.current = null
            }
        }
    }, [playerRef])

    useEffect(() => {
        const handleIntersection = (entries = []) => {
            entries.forEach((entry) => {
                setIsInViewport(entry.isIntersecting)
            })
        }

        const observer = new IntersectionObserver(handleIntersection, {
            root: null,
            rootMargin: '0px',
            threshold: 0,
        })

        if (videoRef.current) {
            observer.observe(videoRef.current)
        }

        return () => {
            if (videoRef.current) {
                /* eslint-disable-next-line react-hooks/exhaustive-deps */
                observer.unobserve(videoRef?.current)
            }
        }
    }, [])

    useEffect(() => {
        const player = playerRef.current

        if (player && !isInViewport) {
            player.pause()
        }

    }, [isInViewport])

    return (
        <div className='h-full' data-vjs-player>
            <div className='h-full' ref={videoRef} />
        </div>
    )
}

export default VideoJS