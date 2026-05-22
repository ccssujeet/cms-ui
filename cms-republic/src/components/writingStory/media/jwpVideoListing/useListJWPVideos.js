import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { GET_PLAYERS, GET_STORY_VIDEO, GET_VIDEO_BANK_LIST } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { isNonEmptyArray } from 'src/utils'
import { LINK_SOURCE_TYPE, VIDEO_PLAYER_TYPE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'

export const useListJWPVideos = props => {
  // ** Props
  const { setPickedVideo, pickedVideos = [], setPickedVideos, multiple } = props

  // ** States
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState()
  const [searchValue, setSearchValue] = useState()
  const [jwpVideosResponse, setJwpVideosResponse] = useState([])
  const [rendered, setRendered] = useState(false)
  const debouncedSearch = useDebounce(searchValue, 700)
  const [selectedTab, setSelectedTab] = useState(VIDEO_PLAYER_TYPE.RECORDED)
  const [responseStatus, setResponseStatus] = useState()
  const [loadMore, setLoadMore] = useState()
  const [players, setPlayers] = useState()
  const size = 12

  // ** Variables
  const defaultValues = {
    videoUrl: '',
    type: LINK_SOURCE_TYPE.CUSTOM.value,
    playerType: ''
  }

  // ** Methods
  const getPlayers = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setPlayers(response?.data ?? [])
        setLoading(false)
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(GET_PLAYERS(), responseHandler)
  }

  // ** Hooks
  useEffect(() => {
    getPlayers()
  }, [])

  function handleOnChange(selectedVideo) {
    if (multiple) {
      const currentIndex = pickedVideos?.findIndex(eachVideo => eachVideo?.id === selectedVideo?.id)

      const newPicked = [...pickedVideos]

      if (currentIndex === -1) {
        newPicked.push(selectedVideo)
      } else {
        newPicked.splice(currentIndex, 1)
      }
      setPickedVideos(newPicked)
    } else {
      setPickedVideo(selectedVideo)
    }
  }

  const handleSearch = value => {
    setSearchValue(value)
  }

  const getJwpVideos = videoListType => {
    let hostingType = videoListType?.hostingType
    
    if (responseStatus === 'FAILED') {
      return
    }
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        if(videoListType.value === VIDEO_PLAYER_TYPE.VIDEO_BANK.value){
          const isLastPage = response?.data?.totalPages === page + 1
          setLoadMore(!isLastPage)
          setJwpVideosResponse(prevState => [...prevState, ...response?.data?.data])
        }else{
          setLoadMore(isNonEmptyArray(response))
          setJwpVideosResponse(prevState => [...prevState, ...response])
        }
      },
      onResponseFailed() {
        setPage(prevValue => prevValue - 1)
        setLoading(false)
        setResponseStatus('FAILED')
      },
      onResponseError() {
        setLoading(false)
        setPage(prevValue => prevValue - 1)
        setResponseStatus('FAILED')
      }
    }
    if(videoListType?.value === VIDEO_PLAYER_TYPE.VIDEO_BANK.value) {
      getApiCall(
        GET_VIDEO_BANK_LIST(page, size, searchValue),
        responseHandler,
        { 'Access-Control-Allow-Origin': '*' },
        { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
      )
      
      return
    }else{
      getApiCall(GET_STORY_VIDEO(searchValue, page, size, hostingType ?? selectedTab?.hostingType), responseHandler)
    }
  }

  const handleLoadMore = () => {
    setPage(prevValue => prevValue + 1)
  }

  const handleTabSwitch = latestSelectedTab => {
    setSelectedTab(VIDEO_PLAYER_TYPE?.[latestSelectedTab])
    setJwpVideosResponse([])
    if (page !== 0) {
      setPage(0)
    } else {
      getJwpVideos(VIDEO_PLAYER_TYPE?.[latestSelectedTab])
    }
  }

  const getVideoType = (videoSrc) => {
    if (videoSrc.includes('youtube.com') || videoSrc.includes('youtu.be')) {
      return {
        type: LINK_SOURCE_TYPE.YOUTUBE.value,
        srcType: 'video/youtube'
      };
    } else if (videoSrc.includes('jwplatform.com') || videoSrc.includes('jwplayer.com')) {
      return {
        type: LINK_SOURCE_TYPE.CUSTOM.value,
        srcType: 'application/x-mpegURL'
      };
    } else {
      return {
        type: LINK_SOURCE_TYPE.CUSTOM.value,
        srcType: 'video/mp4'
      };
    }
  }

  const videoJsOptions = (videoSrc, thumbnailSrc) => {

    const videoType = getVideoType(videoSrc)?.srcType;

    return {
      autoplay: false,
      controls: true,
      responsive: true,
      fluid: true,
      poster: thumbnailSrc ?? '',
      sources: [{
        src: videoSrc ?? '',
        type: videoType,
      }],
      error: function (e) {

        console.error('Video playback error:', e);
      }
    }
  }

  // ** Hooks
  const {
    control,
    formState: { errors },
    reset,
    watch,
    setValue
  } = useForm({ defaultValues })

  useEffect(() => {
    getJwpVideos(selectedTab)
  }, [page])

  useEffect(() => {
    if (rendered) {
      setJwpVideosResponse([])
      if (page !== 0) {
        setPage(0)
      } else {
        getJwpVideos(selectedTab)
      }
    } else {
      setRendered(true)
    }
  }, [debouncedSearch])

  useEffect(() => {
    if (selectedTab === VIDEO_PLAYER_TYPE.CUSTOM) {
      if ((watch("videoUrl")?.length > 0)) {
        const type = getVideoType(watch("videoUrl"))?.type
        setValue("type", type)
        setPickedVideo(prev => ({ ...prev, type: type }))
      } else {
        setPickedVideo(null)
        setValue("type", LINK_SOURCE_TYPE.CUSTOM.value)
        setPickedVideo(prev => ({ ...prev, type: LINK_SOURCE_TYPE.CUSTOM.value }))
      }
    }
  }, [watch("videoUrl")])

  return {
    players,

    loading,
    jwpVideosResponse,

    handleOnChange,

    searchValue,
    setSearchValue,
    handleSearch,

    handleLoadMore,

    handleTabSwitch,
    selectedTab,

    loadMore,

    control,
    errors,
    reset,
    watch,
    setValue,

    videoJsOptions
  }
}
