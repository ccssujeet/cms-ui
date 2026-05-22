import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { Button, IconButton, Stack, Typography } from '@mui/material'
import { minWidth } from '@mui/system'
import { useEffect, useState } from 'react'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import CopyToClipboardButton from 'src/components/common/copyButton/CopyToClipboardButton'
import { GET_FILE_BANK_LIST, UPSERT_PLAYLIST } from 'src/services/http/EndPoints'
import { getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { getTextFromHtml } from 'src/utils'
import { IMAGEKIT_BASE_URL, SAVE_MODE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'

const useDocumentListModal = () => {
  // ** States
  const [saveMode, setSaveMode] = useState()
  const [searchValue, setSearchValue] = useState('')
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [documentResponse, setDocumentResponse] = useState()
  const [documentDetails, setDocumentDetails] = useState()

  // ** Custom hooks
  const debouncedSearch = useDebounce(searchValue, 1000)
  const companyTranslation = useTranslation(MODULE.companyDocument)

  const tableColumnsTranslation = companyTranslation?.listing?.tableColumn


  // ** Variables
  const columns = [
    {
      flex: 1,
      minWidth: 200,
      field: 'title',
      headerName: tableColumnsTranslation?.tableColumn?.title,
      valueGetter: params => getTextFromHtml(params.value)
    },
    {
      flex: 1,
      minWidth: 200,
      field: 'link',
      headerName: tableColumnsTranslation?.tableColumn?.link,
      renderCell: ({ row }) => {
        if (row?.filePath) {
          const baseLink = `${row?.domainUrl}investors`
          const pdfURL = `${row.fileName}`
          const completeURL = `${baseLink}/${encodeURI(pdfURL)}`
      
          return (
            <Stack direction='row' spacing={1} alignItems='center'>
              <a
                href={completeURL}
                target="_blank"
                rel="noopener noreferrer"
              >
            <Button variant="text" size="small" sx={{ minWidth: 'auto', padding: 0 }}>
              View PDF
            </Button>
              </a>
              <CopyToClipboardButton textToCopy={completeURL} toolTiptitle='Copy PDF URL' />
            </Stack>
          )
        } else {
          return <Icon icon='bi:dash' fontSize={25} />
        }
      }
      
      
    },
    {
      flex: 0.7,
      type: 'dateTime',
      minWidth: 120,
      field: 'createdAt',
      headerName: tableColumnsTranslation?.tableColumn?.createdAt,
      valueGetter: params => new Date(params.value)
    },
    {
      flex: 0.7,
      type: 'dateTime',
      minWidth: 120,
      field: 'updatedAt',
      headerName: tableColumnsTranslation?.tableColumn?.updatedAt,
      valueGetter: params => new Date(params.value)
    },

    {
      field: '_id',
      headerName: tableColumnsTranslation?.action,
      flex: 0.5,
      minWidth: 120,
      renderCell: params => {
        return (
          <IconButton onClick={() => handleEditDocument(params.row, SAVE_MODE.UPDATE)}>
            <Icon icon='mdi:pencil-outline' />
          </IconButton>
        )
      }
    }
  ]

  const handleEditDocument = (document, mode) => {
    setDocumentDetails(document)
    setSaveMode(mode)
  }

  const getDocumentList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setDocumentResponse(response?.data)
      }
    }

    getApiCall(
      GET_FILE_BANK_LIST(paginationModel.page, paginationModel.pageSize, searchValue, 'application/pdf'),
      responseHandler,
      { "Access-Control-Allow-Origin": "*" },
      { baseURL: getRuntimeEnv('NEXT_PUBLIC_IMAGEURL') }
 );
  }

  const handleUpsertDocumentModalClose = () => {
    setSaveMode(undefined)
    setDocumentDetails(undefined)
  }

  const handleDocumentStatusToggle = (playlistId, payload) => {
    const responseHandler = {
      onResponseSuccess(_) {
        getDocumentList()
      }
    }
    putApiCall(UPSERT_PLAYLIST(playlistId), payload, responseHandler)
  }

  // ** Hooks
  useEffect(() => {
    getDocumentList()
  }, [paginationModel, debouncedSearch])

  return {
    documentResponse,
    columns,

    paginationModel,
    setPaginationModel,

    handleEditDocument,

    searchValue,
    setSearchValue,

    getDocumentList,

    documentDetails,
    saveMode,
    setSaveMode,

    handleUpsertDocumentModalClose,

    companyTranslation
  }
}

export default useDocumentListModal
