
import { Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { DOMAIN } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { getFormatedDate } from 'src/utils/Date'
import Icon from 'src/@core/components/icon'
import Chip from '@mui/material/Chip'
import { PATH } from 'src/router/Path'
import { useRouter } from 'next/router'


export const useDomainListing = () => {
  const router = useRouter()


  // ** States
  const [domainResponse, setDomainResponse] = useState([])
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

  // ** Variables
  const columns = [
    {
      flex: 1,
      field: 'domainName',
      headerName: 'Domain Name'
    },
    {
      flex: 0.5,
      field: 'name',
      headerName: 'Name'
    },
    {
      flex: 0.5,
      field: 'prefix',
      headerName: 'Prefix',
      renderCell: params => {
        return <Chip label={params.value} />
      }
    },
    {
      flex: 0.3,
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
      field: 'processComplete',
      headerName: 'Process Complete',
      renderCell: params => {
        if (params.value) {

          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    },
    {
      flex: 0.5,
      field: 'createdAt',
      headerName: 'createdAt',
      renderCell: ({ row }) => {
        return <Typography>{getFormatedDate(row?.createdAt)}</Typography>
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
            router.push(`${PATH.DOMAIN_PAGE_UPDATE}/${params.row._id}`)
           }}
          cursor={'pointer'}
          icon={'line-md:edit-twotone'}
          fontSize={25}
          padding={10}
        />
      </Stack>]
    }
  ]


  const createDomainPageHandler = () => {
      router.push(`${PATH.DOMAIN_PAGE_CREATE}`)
  }

  const getDomainList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setDomainResponse(response?.data?.data || [])
      }
    }

    getApiCall(DOMAIN(paginationModel), responseHandler)
  }

  useEffect(() => {
    getDomainList()
  }, [])





  return {
    columns,

    domainResponse,
    setDomainResponse,

    paginationModel,
    setPaginationModel,

    createDomainPageHandler
  }
}
