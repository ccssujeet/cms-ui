import { useState } from 'react'
import { generateAspectRatioImageURL, getFullImageUrl } from 'src/utils'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'

export const usePinAnchorModal = props => {
  //   ** Props
  const { handlePinAnchorModalUpload } = props

  //   ** States
  const [newPinnedAnchor, setNewPinnedAnchor] = useState([])
  const [searchValue, setSearchValue] = useState('')

  //   ** Variables
  const columns = [
    {
      flex: 1,
      field: 'filePath',
      headerName: 'Profile',
      maxWidth: 100,
      renderCell: params => <img width={'100%'} alt='banner' src={generateAspectRatioImageURL(params?.row?.image)} />
    },
    {
      headerName: 'Full Name',
      flex: 1,
      renderCell: params => `${params?.row?.firstName} ${params?.row?.lastName}`
    },
    {
      flex: 1,
      field: 'email',
      headerName: 'Email',
      renderCell: params => params?.row?.value
    }
  ]

  //   ** Methods
  const onRowSelectionChangeHandler = ids => {
    setNewPinnedAnchor(ids)
  }

  const onUploadClickHandler = () => {
    if (handlePinAnchorModalUpload) {
      handlePinAnchorModalUpload(newPinnedAnchor)
    }
  }

  return {
    setSearchValue,
    searchValue,

    columns,
    onRowSelectionChangeHandler,
    onUploadClickHandler,
    newPinnedAnchor
  }
}
