import { useState } from 'react'
import { generateAspectRatioImageURL, getFullImageUrl } from 'src/utils'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'

export const usePinPlaylistModal = props => {
  //   ** Props
  const { handlePinModalUpload } = props

  //   ** States
  const [newPinned, setNewPinned] = useState([])
  const [searchValue, setSearchValue] = useState('')

  //   ** Variables
  const columns = [
    {
      field: 'image',
      headerName: 'Image',
      flex: 1,
      maxWidth: 100,
      renderCell: ({ row }) => (
        <img width={'100%'} alt={row?.image?.alt ?? 'playlist'} src={generateAspectRatioImageURL(row?.image)} />
      )
    },
    { field: 'name', headerName: 'Name', flex: 1 },
    {
      flex: 1,
      field: 'meta_key',
      headerName: 'Meta Keywords'
    },
    {
      flex: 1,
      field: 'meta_desc',
      headerName: 'Meta Description'
    },
    {
      flex: 1,
      type: 'date',
      minWidth: 120,
      field: 'updatedAt',
      headerName: 'Updated At',
      valueGetter: params => new Date(params.value)
    }
  ]

  //   ** Methods
  const onRowSelectionChangeHandler = ids => {
    setNewPinned(ids)
  }

  const onUploadClickHandler = () => {
    if (handlePinModalUpload) {
      handlePinModalUpload(newPinned)
    }
  }

  return {
    setSearchValue,
    searchValue,

    columns,
    onRowSelectionChangeHandler,
    onUploadClickHandler,
    newPinnedShows: newPinned
  }
}
