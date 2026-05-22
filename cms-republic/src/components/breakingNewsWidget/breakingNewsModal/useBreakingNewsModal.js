import { useEffect, useState } from 'react'

export const useBreakingNewsModal = ({ lastActionTimestamp, onAction }) => {
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      const currentTime = Date.now()
      if (currentTime - lastActionTimestamp >= 0.1 * 60 * 1000) {
        setIsModalOpen(true)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [lastActionTimestamp])

  const handleCloseModal = () => {
    setIsModalOpen(false)
    onAction() // Notify the parent that an action was performed
  }

  return {
    isModalOpen,
    setIsModalOpen,

    handleCloseModal
  }
}
