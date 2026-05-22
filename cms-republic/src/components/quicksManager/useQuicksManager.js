import { useEffect, useState } from 'react'
import { GET_AND_UPDATE_QUICKS } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { getLatestMaxStoriesCount } from 'src/utils'
import { SAVE_MODE } from 'src/utils/Constants'
import { useAuth } from 'src/hooks/useAuth'
import toast from 'react-hot-toast'
import { swap } from 'react-grid-dnd'
import useDebounce from 'src/utils/UseDebounce'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

export const MAX_QUICKS_COUNT = 40

export const QUICK_SLUG = 'quick'

const useQuicksManager = () => {
  const { domain: lang } = useAuth()?.user

  // ** States
  const [quicksReponse, setQuicksResponse] = useState()
  const [saveMode, setSaveMode] = useState()
  const [filteredQuicks, setFilteredQuicks] = useState({ selected: [], unselected: [] })
  const [selectedQuicks, setSelectedQuicks] = useState()
  const [updateQuicks, setUpdateQuicks] = useState()

  // Custom hooks
  const debouncedSearch = useDebounce(updateQuicks, 500)
  const quicksTranslation = useTranslation(MODULE.quicks)
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Methods
  const generateRequestBody = pinnedStories => {
    return {
      lang,
      slug: QUICK_SLUG,
      storyId: pinnedStories ?? []
    }
  }

  const performPinQuicks = requestBody => {
    const responseHandler = {
      onResponseSuccess(response) {
        toast.success(response?.message ?? 'Quicks Updated')
        setFilteredQuicks(updateFilteredQuicks(response?.data?.storyDetails))
      }
    }

    putApiCall(GET_AND_UPDATE_QUICKS, requestBody, responseHandler)
  }

  const updateFilteredQuicks = (pinnedQuicks = []) => {
    setSelectedQuicks(pinnedQuicks) //For unwanted drag and drop

    const updatedQuicks = pinnedQuicks?.concat(
      Array.from(Array(getLatestMaxStoriesCount(MAX_QUICKS_COUNT, pinnedQuicks?.length)))
    )

    const finalFilteredQuicks = {
      selected: updatedQuicks
    }

    return finalFilteredQuicks
  }

  // Add Quicks
  const handlePinStoryModalUpload = newPinned => {
    const updatedQuicks = [...filteredQuicks.selected, ...newPinned]

    const finalPinnedStories = updateFilteredQuicks(updatedQuicks)
      ?.selected?.filter(eachPinQuick => eachPinQuick?._id)
      ?.map(eachPinQuick => eachPinQuick?._id)

    performPinQuicks(generateRequestBody(finalPinnedStories))
    setSaveMode(undefined)
  }

  // Remove Quicks
  const removeFromQuicks = unpinQuick => {
    const updatedPinnedQuicksAfterRemoving = filteredQuicks?.selected?.filter(
      eachQiuck => eachQiuck && (unpinQuick?._id ?? unpinQuick?.id) !== eachQiuck?._id
    )

    const finalFilteredQuicks = updateFilteredQuicks(updatedPinnedQuicksAfterRemoving)
      ?.selected?.filter(eachPinQuick => eachPinQuick)
      ?.map(eachPinQuick => eachPinQuick?._id)

    performPinQuicks(generateRequestBody(finalFilteredQuicks))
  }

  const getQuicks = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setQuicksResponse(response?.data)
      }
    }

    getApiCall(GET_AND_UPDATE_QUICKS, responseHandler)
  }

  const handlePinStoryModalOpen = () => {
    setSaveMode(SAVE_MODE.UPDATE)
  }

  const handlePinStoryModalClose = () => {
    setSaveMode(undefined)
  }

  function onChange(sourceId, sourceIndex, targetIndex) {
    if (
      sourceIndex !== targetIndex && //Should not drop on the same location
      sourceIndex >= 0 && // Should be a valid card
      sourceIndex < selectedQuicks?.length && //Should be a valid card
      targetIndex >= 0 && //Should be a valid card
      targetIndex < selectedQuicks?.length //Should be a valid card
    ) {
      const result = swap(filteredQuicks[sourceId], sourceIndex, targetIndex)

      setFilteredQuicks({
        ...filteredQuicks,
        [sourceId]: result
      })
      setUpdateQuicks(true)
    }
  }

  const setInitialValues = () => {
    setFilteredQuicks(updateFilteredQuicks(filteredQuicks?.selected?.concat(quicksReponse?.storyDetails)))
  }

  // ** Hooks
  useEffect(() => {
    getQuicks()
  }, [])

  useEffect(() => {
    if (updateQuicks) {
      performPinQuicks(
        generateRequestBody(filteredQuicks?.selected?.filter(eachItem => eachItem?._id)?.map(eachItem => eachItem?._id))
      )
      setUpdateQuicks(false)
    }
  }, [debouncedSearch])

  useEffect(() => {
    if (quicksReponse) {
      setInitialValues()
    }
  }, [quicksReponse])

  return {
    saveMode,

    filteredQuicks,

    handlePinStoryModalOpen,
    handlePinStoryModalUpload,
    handlePinStoryModalClose,

    removeFromQuicks,

    onChange,

    commonEntitiesTranslation,
    quicksTranslation
  }
}

export default useQuicksManager
