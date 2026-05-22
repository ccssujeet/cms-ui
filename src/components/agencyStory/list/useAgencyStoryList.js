import { useEffect, useState } from 'react'
import { useAuth } from 'src/hooks/useAuth'
import { GET_AGENCY_STORIES, UPSERT_DRAFT_STORY } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

import Icon from 'src/@core/components/icon'
import { SAVE_MODE, STORY_TYPE } from 'src/utils/Constants'
import { useRouter } from 'next/router'
import { Typography } from '@mui/material'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'
import useWritingStoryPage from 'src/pages/writing-story/useWritingStoryPage'
import { STORY_WRITING_PAGE } from 'src/components/writingStory/utils/Constants'

const useAgencyStoryList = props => {
  // ** Props
  const { source, searchValue, debouncedSearch } = props

  // ** Variables
  const languages = ['E', 'H']

  // ** Custom Hooks
  const { saveWritingStory } = useWritingStoryPage()
  let { domain: language } = useAuth()?.user
  const agencyListingTranslation = useTranslation(MODULE.agencyStory)?.listing?.tableColumn

  // ** Predefined Hooks
  const router = useRouter()

  // ** States
  const [loading, setLoading] = useState(false)
  const [agencyStoryListResponse, setAgencyStoryListReponse] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 50 })

  // ** Variables
  const columns = [
    {
      flex: 1,
      field: 'image_url',
      headerName: agencyListingTranslation?.image,
      maxWidth: 100,
      renderCell: ({ row }) => <img width={'100%'} alt='story_img' src={row?.image_url} />
    },
    {
      flex: 1,
      minWidth: 200,
      field: 'title',
      headerName: agencyListingTranslation?.title,
      renderCell: ({ row }) => (
        <Typography sx={{ display: 'inline-block', whiteSpace: 'pre-line' }}>{row?.title}</Typography>
      )
    },
    {
      flex: 0.5,
      type: 'dateTime',
      minWidth: 120,
      field: 'updated_at',
      headerName: agencyListingTranslation?.updatedAt,
      valueGetter: ({ row }) => new Date(row?.updated_at)
    },
    {
      flex: 0.5,
      minWidth: 80,
      field: 'id',
      headerName: '',
      type: 'actions',
      getActions: ({ row }) => {
        return [
          <Icon
            key={0}
            onClick={() => {
              createStoryHandler(row)
            }}
            cursor={'pointer'}
            icon={'material-symbols:publish'}
            fontSize={25}
            padding={10}
          />
        ]
      }
    }
  ]

  // ** Methods
  const getAssignStoryList = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setAgencyStoryListReponse(response)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(
      GET_AGENCY_STORIES(languages.includes(language[0]) ? language[0] : 'E', source?.key, paginationModel.page + 1, paginationModel.pageSize, searchValue),
      responseHandler,
      { lang: false }
    )
  }

  const createStoryHandler = (agencyStoryInfo) => {

    const customResponseHandler = {
      onResponseSuccess(response) {
        router.push({
          pathname: `${PATH.UPDATE_STORY}/${response?.data?._id}`,
          query: {
            type: STORY_TYPE.AGENCY.value,
            uuid: agencyStoryInfo?.id,
            step: STORY_WRITING_PAGE.FIRST.index + 1
          }
        });

      },
      onResponseFailed() {
      },
      onResponseError() {
      }
    }

    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(),
      customResponseHandler: customResponseHandler,
      customSaveMode: SAVE_MODE.CREATE
    })
  }

  useEffect(() => {
    getAssignStoryList()
  }, [paginationModel.page, debouncedSearch])

  return {
    loading,

    router,

    columns,

    agencyStoryListResponse,

    paginationModel,
    setPaginationModel
  }
}

export default useAgencyStoryList
