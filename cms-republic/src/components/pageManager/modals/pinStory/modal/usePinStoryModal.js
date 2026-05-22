import { Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { GET_STORIES } from 'src/services/http/EndPoints'
import { postApiCall } from 'src/services/http/HttpClient'
import { generateAspectRatioImageURL, isNonEmptyArray } from 'src/utils'
import { STORY_TYPE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'

export const usePinStoryModal = props => {
  //   ** Props
  const { open, storyType, filteredStories, handlePinStoriesModalUpload, action, handlePinStoryModalClose } = props

  //   ** States
  const [loading, setLoading] = useState()
  const [userId, setUserId] = useState()
  const [categories, setCategories] = useState()
  const [storiesResponse, setStoriesResponse] = useState()
  const [newPinnedStories, setNewPinnedStories] = useState([])
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [searchValue, setSearchValue] = useState('')
  const [selectedStory, setSelectedStory] = useState()
  const debouncedSearch = useDebounce(searchValue, 1000)
  const [selectedCreatedBy, setSelectedCreatedBy] = useState()

  //   ** Variables
  const columns = [
    {
      field: 'images',
      headerName: 'Image',
      flex: 1,
      maxWidth: 100,
      renderCell: params => <img width={'100%'} alt='banner' src={generateAspectRatioImageURL(params?.row?.images)} />
    },
    {
      field: 'long_heading',
      headerName: 'Headline',
      flex: 1,
      renderCell: ({ row }) => (
        <Typography sx={{ display: 'inline-block', whiteSpace: 'pre-line' }}>
          {row?.mid_heading || row?.small_heading || row?.long_heading || row?.story_line || 'No headline assigned'}
        </Typography>
      )
    },
    {
      field: 'story_type',
      headerName: 'Story type',
      flex: 0.5
    },
    {
      flex: 1,
      field: 'status',
      headerName: 'Status',
      width: 90
    },
    {
      flex: 1,
      type: 'date',
      minWidth: 120,
      field: 'updatedAt',
      headerName: 'Updated At',
      valueGetter: params => new Date(params.value)
    }
  ]

  //   ** Methods
  const handleModalClose = () => {
    setSearchValue('')
    setNewPinnedStories([])
    setPaginationModel({ page: 0, pageSize: 10 })
    setStoriesResponse(null)

    if (handlePinStoryModalClose) {
      handlePinStoryModalClose()
    }
  }

  const onRowSelectionChangeHandler = ids => {
    const newPinnedIds = newPinnedStories?.map(eachItem => eachItem.id)

    const selectedStories = [
      ...storiesResponse?.data?.filter(eachItem => !newPinnedIds?.includes(eachItem.id)),
      ...newPinnedStories
    ]?.filter(eachStory => ids?.includes(eachStory?.id))

    setNewPinnedStories(selectedStories)
  }

  const onUploadClickHandler = () => {
    if (handlePinStoriesModalUpload) {
      handlePinStoriesModalUpload(newPinnedStories)
    }
    setNewPinnedStories([])
  }

  const getRequestBody = () => {
    if (isNonEmptyArray(filteredStories?.selected)) {
      return {
        excluded_ids: filteredStories?.selected
          ?.filter(eachItem => eachItem?._id ?? eachItem?.id)
          ?.map(eachItem => eachItem?._id ?? eachItem?.id)
      }
    }

    return
  }

  // Get stories
  const getStories = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setStoriesResponse(response?.data)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    // ** Don't get confused by this post API call inside getStories method,
    // ** we are fetching the latest unselected stories for pinning by sending the excluded_ids prop.

    postApiCall(
      GET_STORIES({
        storyType: selectedStory?.value,
        page: paginationModel.page,
        size: paginationModel.pageSize,
        searchValue: searchValue,
        action: action,
        categoryId: categories?.l1,
        categoryIdL2: categories?.l2,
        user: userId,
        createdBy: selectedCreatedBy
      }),
      getRequestBody(),
      responseHandler
    )
  }

  // Hooks
  useEffect(() => {
    if (storyType && storyType !== 'ALL') {
      setSelectedStory(Object.values(STORY_TYPE).find(story => story?.value === storyType))
    }
  }, [storyType])

  useEffect(() => {
    if (open) {
      getStories()
    }
  }, [paginationModel])

  useEffect(() => {
    if (open && paginationModel.page !== 0) {
      setPaginationModel({ ...paginationModel, page: 0 })
    } else if (open) {
      getStories()
    }
  }, [open, debouncedSearch, selectedStory, categories?.l1, categories?.l2, userId, selectedCreatedBy])

  return {
    loading,
    setLoading,

    storiesResponse,

    setCategories,
    setUserId,

    columns,

    onRowSelectionChangeHandler,
    onUploadClickHandler,

    newPinnedStories,

    setSearchValue,
    searchValue,

    setSelectedStory,

    paginationModel,
    setPaginationModel,

    setSelectedCreatedBy,

    handleModalClose
  }
}
