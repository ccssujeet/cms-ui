import { useEffect, useState } from 'react'
import { GET_CATEGORIES } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { CATEGORY_LEVEL, PAGE_TYPE, SAVE_MODE } from 'src/utils/Constants'
import { IconButton, Typography, Box, Button } from '@mui/material'
import { CATEGORY_TYPE, initialCategoryState } from './Constants'
import { useAuth } from '../../../hooks/useAuth'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import useDebounce from 'src/utils/UseDebounce'
import Icon from '../../../@core/components/icon'

const useCategoryManager = () => {
  const initialPagination = { page: 0, pageSize: 10 }

  // ** States
  const [loading, setLoading] = useState(false)
  const [categoryListResponse, setCategoryListResponse] = useState()
  const [paginationModel, setPaginationModel] = useState(initialPagination)
  const [searchValue, setSearchValue] = useState('')
  const [mode, setMode] = useState()
  const [categoryDetails, setEditCategoryDetails] = useState()
  const [selectedCategory, setSelectedCategory] = useState(initialCategoryState)
  const [status, setStatus] = useState('')


  const [changeTemplateModel, setChangeTemplateModel] = useState()
  const [editPageDetails, setEditPageDetails] = useState()

  // ** Custom hooks
  const { role, permissions } = useAuth()?.user
  const debouncedSearch = useDebounce(searchValue, 1000)
  const categoryTranslation = useTranslation(MODULE.categoryManagement)

  // ** Variables
  let columns = [
    {
      flex: 1,
      field: 'name',
      headerName: categoryTranslation?.listing?.tableColumn?.title,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {row?.name}
          </Typography>
        )
      }
    },
    {
      flex: 1,
      field: 'menu_name',
      headerName: categoryTranslation?.listing?.tableColumn?.menuTitle,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {row?.menu_name}
          </Typography>
        )
      }
    },
    {
      flex: 1,
      field: 'parentName',
      headerName: categoryTranslation?.listing?.tableColumn?.parentTitle,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {row?.parentName}
          </Typography>
        )
      }
    },
    {
      flex: 0.5,
      field: 'visible',
      headerName: categoryTranslation?.listing?.tableColumn?.visible,
      renderCell: ({ row }) => {
        if (row.visible) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 0.5,
      sortable: false,
      headerName: categoryTranslation?.listing?.tableColumn?.enabled,
      field: 'enable',
      renderCell: ({ row }) => {
        if (row.enable) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 1,
      sortable: false,
      field: 'actions',
      headerName: categoryTranslation?.listing?.tableColumn?.action,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            sx={{ alignSelf: 'flex-end' }}
            onClick={() => {
              handleEditCategory(row)
            }}
          >
            <Icon icon='mdi:pencil-outline' />
          </IconButton>

          <Button
            variant='contained'
            size='small'
            onClick={() => {
              setChangeTemplateModel(true)
              setEditPageDetails({ ...row, type: PAGE_TYPE.CATEGORY.value })
            }}
          >
            Change Template
          </Button>
        </Box>
      )
    }
  ]

  columns = columns.filter(column => {
    if (selectedCategory?.level === CATEGORY_TYPE.l1.level) {
      if (column.field == 'parentName') {
        return
      } else return column
    }

    return column
  })

  const handleSearch = value => {
    setSearchValue(value)
  }

  const handleModalClose = () => {
    setMode(undefined)
    setEditCategoryDetails(undefined)
  }

  const openUpsertModal = () => {
    setMode(SAVE_MODE.CREATE)
  }

  const handleEditCategory = category => {
    setEditCategoryDetails(category)
    setMode(SAVE_MODE.UPDATE)
  }

  const getCategoriesListResponse = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setCategoryListResponse(response?.data)
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(
      GET_CATEGORIES({
        level: CATEGORY_LEVEL[selectedCategory?.level],
        page: paginationModel.page,
        size: paginationModel.pageSize,
        searchValue: searchValue,
        status: status
      }),
      responseHandler
    )
  }

  // change Modal
  const handleChangeTemplateModalClose = () => {
    setChangeTemplateModel(undefined)
  }

  useEffect(() => {
    getCategoriesListResponse()
  }, [paginationModel, selectedCategory, debouncedSearch, status])

  return {
    loading,

    columns,
    permissions,
    role,

    setCategoryListResponse,
    categoryListResponse,

    paginationModel,
    setPaginationModel,
    initialPagination,

    searchValue,
    setSearchValue,
    handleSearch,

    handleModalClose,

    mode,
    setMode,

    setStatus,
    status,

    handleEditCategory,

    categoryDetails,

    selectedCategory,
    setSelectedCategory,

    openUpsertModal,

    getCategoriesListResponse,

    categoryTranslation,

    changeTemplateModel,
    setChangeTemplateModel,
    handleChangeTemplateModalClose,
    editPageDetails,
    setEditPageDetails

  }
}

export default useCategoryManager
