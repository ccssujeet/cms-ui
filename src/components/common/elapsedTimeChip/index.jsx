import { Chip } from '@mui/material'
import React, { useEffect, useState } from 'react'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

const ElapsedTimeChip = params => {
  let { date } = params
  const [elapsedTime, setElapsedTime] = useState({})

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(timer())
    }, 1000) // Update every second

    return () => clearInterval(interval)
  }, [])

  const timer = () => {
    const startTime = new Date(date)
    const currentTime = new Date()
    const timeDifference = currentTime - startTime
    const hours = Math.floor(timeDifference / (1000 * 60 * 60))
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000)

    setElapsedTime({ hours, minutes, seconds })

    return { hours, minutes, seconds }
  }

  const getTime = elapsedTime => {
    if (!elapsedTime) {
      return `Loading...`
    }
    let time = ``

    if (elapsedTime.hours) {
      time += `${elapsedTime.hours}`
      if (elapsedTime.hours > 1) {
        time += `hrs : `
      } else {
        time += `hr : `
      }
    }
    if (elapsedTime.minutes !== undefined) {
      time += `${elapsedTime.minutes}`
      if (elapsedTime.minutes > 1) {
        time += `mins : `
      } else {
        time += `min : `
      }
    }
    if (elapsedTime.seconds !== undefined) {
      time += `${elapsedTime.seconds}`
      if (elapsedTime.seconds > 1) {
        time += `secs`
      } else {
        time += `sec`
      }
    }

    return time
  }

  return <Chip sx={{ width: '100%' }} color='secondary' icon={<AccessTimeIcon />} label={getTime(elapsedTime)} />
}

export default ElapsedTimeChip
