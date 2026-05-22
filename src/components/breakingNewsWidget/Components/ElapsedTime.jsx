import { Chip } from '@mui/material'
import React, { useEffect, useState } from 'react'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

const ElapsedTimeChip = ({ createdAt, isActive }) => {
  const [elapsedTime, setElapsedTime] = useState({
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  useEffect(() => {
    const interval = setInterval(() => {
      const { hours, minutes, seconds } = timer()
      setElapsedTime({ hours, minutes, seconds })
    }, 1000) // Update every second

    return () => clearInterval(interval)
  }, [])

  const timer = () => {
    const startTime = new Date(createdAt)
    const currentTime = new Date(new Date().toUTCString())
    const timeDifference = currentTime - startTime

    const hours = Math.floor((timeDifference / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60))
    const seconds = ((timeDifference % 60000) / 1000).toFixed(0)

    return { hours, minutes, seconds }
  }

  const formatTime = (hours, minutes) => {
    if (hours === 0 || hours === -1) {
      return `${minutes}m`
    }
    if (minutes === 0) {
      return `${hours}h`
    }

    return `${hours}h ${minutes}m`
  }

  const chipLabel =
    new Date(new Date().toUTCString()) > new Date(new Date(createdAt).toUTCString())
      ? `Expired ${formatTime(elapsedTime.hours, elapsedTime.minutes)} ago`
      : formatTime(elapsedTime.hours, elapsedTime.minutes)

  return (
    <Chip
      color={new Date() > new Date(createdAt) || !isActive ? 'error' : 'success'}
      icon={<AccessTimeIcon />}
      label={chipLabel}
    />
  )
}

export default ElapsedTimeChip
