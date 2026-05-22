import { Button, Chip, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import { GET_PAGE_LIST } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import EditNoteTwoToneIcon from '@mui/icons-material/EditNoteTwoTone'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { useRouter } from 'next/router'
import { CATEGORY_LEVEL, PAGE_TYPE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'
import lodash from 'lodash'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'
import { useAuth } from 'src/hooks/useAuth'
import { pageManagerConfig } from '../Constants'
import CopyToClipboardButton from 'src/components/common/copyButton/CopyToClipboardButton'

const usePageManagerList = () => {
  // ** hooks
  const router = useRouter()

  // ** States
  const [loading, setLoading] = useState(false)
  const [pageListResponse, setPageListResponse] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [searchValue, setSearchValue] = useState('')
  const [mode, setMode] = useState()
  const [_, setSelectedDetails] = useState()
  const [pageType, setPageType] = useState(PAGE_TYPE.PAGE)
  const [level, setLevel] = useState('')
  const [rendered, setRendered] = useState(false)

  const [changeTemplateModel, setChangeTemplateModel] = useState()
  const [editPageDetails, setEditPageDetails] = useState()

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const pageManagerTranslation = useTranslation(MODULE.pageManager)
  const commonFieldsTranslation = useTranslation(MODULE.commonEntities)
  const { role } = useAuth()?.user

  // ** Variables
  const tableColumnTranslation = pageManagerTranslation?.listing?.tableColumn

  const columns = [
    {
      flex: 1,
      field: 'title',
      headerName: tableColumnTranslation?.title,
      renderCell: ({ row }) => {
        return (
          <>
          <Typography sx={{ display: 'inline-block', whiteSpace: 'pre-line' }} variant='body1' fontWeight={700}>
            {lodash?.startCase(row.title)}
          </Typography>
          </>
        )
      }
    },
    {
      flex: 2,
      field: 'slug',
      headerName: tableColumnTranslation?.path,
      renderCell: ({ row }) => {
        if (row?.slug) {
          const filteredSlug = row?.slug?.startsWith('/') ? row?.slug?.substring(1) : row?.slug

          const slugs = filteredSlug?.split('/')

          return (
            <Stack direction='row' spacing={1}>
              {slugs?.map((eachItem, index) => (
                <Stack key={index} direction={'row'} alignItems={'center'}>
                  <Chip
                    key={index}
                    label={
                      <Typography sx={{ display: 'inline-block', whiteSpace: 'pre-line' }} variant='inherit'>
                        {eachItem}
                      </Typography>
                    }
                  />
                  {index + 1 < slugs?.length ? <Typography>-</Typography> : ''}
                </Stack>
              ))}
            <CopyToClipboardButton textToCopy={row?.pageURLInfo?.completeURL} toolTiptitle={'Copy URL'} />
            </Stack>
          )
        } else {
          return <Icon icon='bi:dash' fontSize={25} />
        }
      }
    },
    {
      flex: 0.5,
      field: 'pageType',
      headerName: tableColumnTranslation?.pageType,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body1'>
            {PAGE_TYPE[row?.pageType]?.display ?? <Icon icon='bi:dash' fontSize={25} />}
          </Typography>
        )
      }
    },
    {
      flex: 1,
      field: 'level',
      headerName: tableColumnTranslation?.categoryLevel,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body1'>
            {row.level ?? <Icon icon='bi:dash' fontSize={25} />}
          </Typography>
        )
      }
    },
    {
      flex: 0.5,
      field: 'status',
      headerName: tableColumnTranslation?.status,
      renderCell: ({ row }) => {
        if (row.status) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 1,
      field: '_id',
      type: 'actions',
      headerName: tableColumnTranslation?.action,
      getActions: params => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <EditNoteTwoToneIcon
            onClick={() => {
              router.push(`${PATH.PAGE_DETAILS}/${params?.row?._id}?type=${params?.row?.pageType}`)
            }}
            style={{ fontSize: '25px', cursor: 'pointer' }}
          />
          {
            pageManagerConfig(role)?.listing?.allowTemplateUpdate && <Button
              variant='contained'
              size='small'
              onClick={() => {
                setChangeTemplateModel(true)
                setEditPageDetails(params?.row)
              }}
            >
              Change Template
            </Button>
          }
        </Stack>
      ]
    }
  ]

  // ** Methods
  const handleSearch = value => {
    setSearchValue(value)
  }

  const handleModalClose = () => {
    setMode(undefined)
  }

  const onEditHandler = pageDetails => {
    setSelectedDetails(pageDetails)
    setMode(SAVE_MODE.UPDATE)
  }

  // change Modal
  const handleChangeTemplateModalClose = () => {
    setChangeTemplateModel(undefined)
  }

  const getPageList = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setPageListResponse(response?.data)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(
      GET_PAGE_LIST(
        paginationModel.page,
        paginationModel.pageSize,
        pageType?.value,
        CATEGORY_LEVEL[level],
        searchValue
      ),
      responseHandler
    )
  }

  // ** Hooks
  useEffect(() => {
    if (paginationModel?.page !== 0) {
      setPaginationModel({ ...paginationModel, page: 0 })
    } else {
      getPageList()
    }
  }, [pageType, level, debouncedSearch])

  useEffect(() => {
    if (rendered) {
      getPageList()
    } else {
      setRendered(true)
    }
  }, [paginationModel])

  return {
    loading,

    columns,

    pageListResponse,

    mode,
    setMode,

    onEditHandler,

    paginationModel,
    setPaginationModel,

    searchValue,
    setSearchValue,
    handleSearch,

    handleModalClose,

    getPageList,

    pageType,
    setPageType,

    level,
    setLevel,

    pageManagerTranslation,
    commonFieldsTranslation,

    changeTemplateModel,
    setChangeTemplateModel,
    handleChangeTemplateModalClose,
    editPageDetails,
    setEditPageDetails,

    role
  }
}

export default usePageManagerList
