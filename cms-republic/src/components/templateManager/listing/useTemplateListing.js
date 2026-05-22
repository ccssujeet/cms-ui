import { useRouter } from 'next/router'
import React, { useEffect, useState } from 'react'
import { COPY_TEMPALTE, TEMPLATE } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import Icon from 'src/@core/components/icon'
import { Button, Stack } from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'
import { PATH } from 'src/router/Path'
import toast from 'react-hot-toast'



export const useTemplateListing = () => {
  const router = useRouter()

  const [templateList, setTemplateList] = useState([])
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [searchValue, setSearchValue] = useState(null)


  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)

  // ** Variables
  const columns = [
    {
      flex: 1,
      field: 'name',
      headerName: 'Name'
    },
    {
      flex: 1,
      field: 'status',
      headerName: 'status',
      renderCell: params => {
        if (params.value) {

          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 0.5,
      field: '_id',
      type: 'actions',
      headerName: 'actions',
      getActions: params => [
        <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
          <Icon
            onClick={() => {
              router.push(`${PATH.TEMPLATE_UPDATE}/${params.row._id}`)
            }}
            cursor={'pointer'}
            icon={'line-md:edit-twotone'}
            fontSize={25}
            padding={10}
          />
          <Button
            variant='contained'
            size='small'
            onClick={() => {
              copyTemplate(params.row._id)
            }}
          >
            Clone Template
          </Button>
        </Stack>]
    }
  ]

  const getTamplateList = () => {


    const responseHandler = {
      onResponseSuccess(response) {
        
        setTemplateList(response?.data)
      }
    }
    getApiCall(TEMPLATE({}, searchValue), responseHandler)

  }

  const copyTemplate = (templateId) => {
    const responseHandler = {
      onResponseSuccess(response) {
        toast.success('Copy successfully')
        getTamplateList()
      },
      onResponseFailed() {
        toast.error('Please try Later')
      },
      onResponseError() {
        toast.error('Please try Later')
      }
    }

    putApiCall(COPY_TEMPALTE(templateId), {}, responseHandler)
  }



  // ** Methods
  const handleSearch = value => {
    setSearchValue(value)
  }

  useEffect(() => { getTamplateList() }, [paginationModel, debouncedSearch])


  return {
    columns,
    paginationModel,
    setPaginationModel,
    templateList,
    setTemplateList,
    searchValue,
    setSearchValue,
    handleSearch,
    getTamplateList,
  }
}


