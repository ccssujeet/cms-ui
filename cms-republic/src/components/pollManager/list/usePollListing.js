import { useEffect, useState } from 'react'
import { GET_POLLS } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Stack } from '@mui/material'
import { useAuth } from 'src/hooks/useAuth'
import useDebounce from 'src/utils/UseDebounce'
import { getTextFromHtml } from 'src/utils'
import { useRouter } from 'next/router'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'

const usePollListing = () => {
  const router = useRouter()

  // ** States
  const [searchValue, setSearchValue] = useState('')
  const [pollListResponse, setPollListReponse] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  // ** Custom hooks
  const language = useAuth()?.user?.domain
  const debouncedSearch = useDebounce(searchValue, 1000)
  const pollTranslation = useTranslation(MODULE.pollManagement)
  const listingTranslation = pollTranslation?.listing

  // ** Variables
  const columns = [
    {
      flex: 1,
      minWidth: 200,
      field: 'question',
      headerName: listingTranslation?.tableColumn?.question,
      valueGetter: params => getTextFromHtml(params.value)
    },
    {
      flex: 0.7,
      type: 'dateTime',
      minWidth: 120,
      field: 'createdAt',
      headerName: listingTranslation?.tableColumn?.createdAt,
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 0.7,
      type: 'dateTime',
      minWidth: 120,
      field: 'updatedAt',
      headerName: listingTranslation?.tableColumn?.updatedAt,
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 0.5,
      minWidth: 80,
      field: 'isvisible',
      headerName: listingTranslation?.tableColumn?.publish,
      renderCell: params => {
        if (params.value) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 1,
      minWidth: 120,
      field: 'options',
      headerName: listingTranslation?.tableColumn?.answers || 'Answers',
      renderCell: params => {
        const options = params.row.options || [];

        const totalVotes = options?.reduce((sum, opt) => sum + (opt.vote || 0), 0);

        return (
          <div>
            {options?.map(opt => {
              const percent = totalVotes ? ((opt.vote || 0) / totalVotes * 100).toFixed(1) : '0';
              
return (
                <div key={opt._id}>
                  <strong>{opt.title}</strong>: {opt.vote} votes ({percent}%)
                </div>
              );
            })}
          </div>
        );
      }
    },
    {
      flex: 1,
      minWidth: 80,
      field: '_id',
      type: 'actions',
      headerName: listingTranslation?.tableColumn?.action,
      getActions: params => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <Icon
            onClick={() => {
              router.push(`${PATH.UPDATE_POLL}/${params.row._id}`)
            }}
            cursor={'pointer'}
            icon={'line-md:edit-twotone'}
            fontSize={25}
            padding={10}
          />
          {/* TODO implement active and inactive poll logic */}
          {/* <Icon cursor={'pointer'} icon={'fxemoji:noentrysign'} fontSize={20} /> */}
        </Stack>
      ]
    }
  ]

  const createPollHandler = () => {
    router.push(PATH.CREATE_POLL)
  }

  const handleSearch = value => {
    setSearchValue(value)
  }

  const getPolls = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setPollListReponse(response.data)
      }
    }

    getApiCall(GET_POLLS(language, paginationModel.page, paginationModel.pageSize, searchValue), responseHandler)
  }

  useEffect(() => {
    getPolls()
  }, [paginationModel, debouncedSearch])

  return {
    columns,
    pollListResponse,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,

    createPollHandler,

    handleSearch,

    pollTranslation
  }
}

export default usePollListing
