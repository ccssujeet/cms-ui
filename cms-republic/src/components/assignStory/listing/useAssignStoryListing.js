import { Stack } from '@mui/material'
import { useEffect, useState } from 'react'
import { useAuth } from 'src/hooks/useAuth'
import { GET_AGENCY_STORIES } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { STORY_TYPE } from 'src/utils/Constants'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { useRouter } from 'next/navigation'
import { PATH } from 'src/router/Path'

const useAssignStoryListing = props => {
  // ** Props
  const { user } = props

  // ** Custom Hooks
  const language = useAuth()?.user?.domain

  const router = useRouter()

  // ** States
  const [assignStoryListResponse, setAssingStoryListReponse] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  // ** Variables
  const columns = [
    {
      flex: 0.25,
      minWidth: 200,
      field: 'headline',
      headerName: 'Headline'
    },
    {
      flex: 0.15,
      minWidth: 230,
      field: 'news_type',
      headerName: 'News Type'
    },
    {
      flex: 0.15,
      minWidth: 130,
      field: 'story_type',
      headerName: 'Story Type',
      renderCell: params => STORY_TYPE[params.value]?.display
    },
    {
      flex: 0.15,
      type: 'date',
      minWidth: 120,
      field: 'updatedAt',
      headerName: 'Updated At',
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 0.15,
      minWidth: 120,
      field: 'createdAt',
      headerName: 'Elapsed Time',
      renderCell: params => <></>
    },
    {
      flex: 0.1,
      minWidth: 80,
      type: 'actions',

      // headerName: user === USER_ROLE.WRITER ? 'Write' : 'Write', //TODO
      getActions: params => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <Icon
            onClick={() => {
              router.push({
                pathname: PATH.CREATE_STORY,
                query: { ...params.row }
              })
            }}
            cursor={'pointer'}
            icon={'streamline-emojis:writing-hand-2'}
            fontSize={25}
            padding={10}
          />
        </Stack>
      ]
    }
  ]

  const getAssignStoryList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setAssingStoryListReponse(response)
      }
    }

    // getApiCall(GET_AGENCY_STORIES(language, paginationModel.page, paginationModel.size), responseHandler)
  }

  useEffect(() => {
    getAssignStoryList()
  }, [paginationModel])

  return {
    assignStoryListResponse,
    columns,
    paginationModel,
    setPaginationModel
  }
}

export default useAssignStoryListing
