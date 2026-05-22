// ** React Imports
import { useState, useEffect } from 'react'

// ** MUI Imports
import Box from '@mui/material/Box'
import Card from '@mui/material/Card'
import Grid from '@mui/material/Grid'
import MenuItem from '@mui/material/MenuItem'
import IconButton from '@mui/material/IconButton'
import CardHeader from '@mui/material/CardHeader'
import InputLabel from '@mui/material/InputLabel'
import FormControl from '@mui/material/FormControl'
import CardContent from '@mui/material/CardContent'
import { DataGrid } from '@mui/x-data-grid'
import Select from '@mui/material/Select'
import { Input, Stack, Switch } from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { getTags } from 'src/services/api/tagManagerApi'

import Button from '@mui/material/Button'
import Dialog from '@mui/material/Dialog'
import DialogActions from '@mui/material/DialogActions'
import DialogContent from '@mui/material/DialogContent'
import DialogContentText from '@mui/material/DialogContentText'
import DialogTitle from '@mui/material/DialogTitle'
import { SAVE_MODE } from '../../../utils/Constants'
import UpsertTagDialog from '../upsert'
import { TAG_PERSONALITY_TYPE, columnsDefault } from './Constants'
import { useAuth } from '../../../hooks/useAuth'
import { putApiCall } from 'src/services/http/HttpClient'
import { UPSERT_TAG } from 'src/services/http/EndPoints'
import SearchTextField from 'src/components/common/SearchTextField'
import useDebounce from 'src/utils/UseDebounce'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const TagPersonalityManager = () => {
  const defaultFilter = { email: '', accountType: '', domain: '', isActive: true }
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [filter] = useState(defaultFilter)
  const [tagPersonalityResponse, setTagPersonalityResponse] = useState([])
  const [totalRows, setTotalRows] = useState(0)
  const [open, setOpen] = useState(false)
  const [deletableTag, setIsActiveTag] = useState('')
  const [filterByType, setFilterByType] = useState('')
  const [isActive, setIsActive] = useState(true)
  const [openDialog, setOpenDialog] = useState()
  const [tagDetail, setTagDetail] = useState()
  const [searchValue, setSearchValue] = useState('')
  const debouncedSearch = useDebounce(searchValue, 1000)
  const [getResponseFlag, setGetResponseFlag] = useState(false)
  const language = useAuth()?.user?.domain

  const tagPersonalityTranslation = useTranslation(MODULE.tagAndPersonality)

  const filterTranslation = tagPersonalityTranslation?.listing?.filter

  const handleClickOpen = tagDetail => {
    setIsActiveTag(tagDetail)
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

  const editFormMethod = row => {
    setOpenDialog(SAVE_MODE.UPDATE)
    setTagDetail(row)
  }

  const hanldeIsActive = event => {
    setIsActive(event.target.value)
  }

  const columns = [
    ...columnsDefault(tagPersonalityTranslation?.listing?.tableColumn),
    {
      flex: 0.1,
      minWidth: 200,
      sortable: false,
      field: 'actions',
      headerName: tagPersonalityTranslation?.listing?.tableColumn?.action,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton onClick={() => editFormMethod(row)}>
            <Icon icon='mdi:pencil-outline' />
          </IconButton>
          <Switch
            checked={row.isActive}
            onChange={event => {
              handleClickOpen(row)
            }}
          />
        </Box>
      )
    }
  ]

  let getRTagsFx = async () => {
    const response = await getTags(searchValue, filterByType, language, paginationModel, isActive)
    if (response?.data?.data) {
      setTagPersonalityResponse(response?.data?.data)
      setTotalRows(response?.data?.totalData)
    } else {
      setTagPersonalityResponse([])
      setTotalRows([])
    }
  }

  const handleDeleteFx = async () => {
    handleDeleteTag(deletableTag)
  }

  function handleDeleteTag(deletableTag) {
    const responseHandler = {
      onResponseSuccess(_) {
        getRTagsFx()
        handleClose()
      }
    }

    const payload = { name: deletableTag?.name, slug: deletableTag?.slug, isActive: !deletableTag?.isActive }

    putApiCall(UPSERT_TAG(deletableTag?._id), payload, responseHandler)
  }

  useEffect(() => {
    getRTagsFx()
  }, [paginationModel, debouncedSearch, filterByType, getResponseFlag, isActive])

  const handleRoleChange = async e => {
    setFilterByType(e.target.value)
  }

  const handleModalClose = shouldCloseModal => {
    if (shouldCloseModal) {
      setOpenDialog(undefined)
    }
  }

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title={tagPersonalityTranslation?.listing?.title}
              sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
              action={
                <Stack direction={'row'} gap={5}>
                  <Button
                    onClick={() => {
                      setOpenDialog(SAVE_MODE.CREATE)
                    }}
                    fullWidth
                    variant='contained'
                    sx={{ height: '55px' }}
                  >
                    {tagPersonalityTranslation?.action?.create}
                  </Button>
                </Stack>
              }
            />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <Grid container spacing={5}>
                    <Grid item xs={2.5}>
                      <SearchTextField
                        value={searchValue}
                        onChange={event => {
                          setSearchValue(event.target.value)
                        }}
                        clearSearch={() => {
                          setSearchValue('')
                        }}
                      />
                    </Grid>
                    <Grid item xs={2}>
                      <FormControl fullWidth>
                        <InputLabel>{filterTranslation?.type?.title}</InputLabel>
                        <Select
                          fullWidth
                          name='type'
                          value={filter.type}
                          label={filterTranslation?.type?.title}
                          onChange={handleRoleChange}
                        >
                          {Object.values(TAG_PERSONALITY_TYPE).map(type => (
                            <MenuItem key={type.key} value={type.value}>
                              {filterTranslation?.type?.[type.key]}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid item xs={2}>
                      <FormControl fullWidth>
                        <InputLabel>{filterTranslation?.status?.title}</InputLabel>
                        <Select
                          fullWidth
                          name='isActive'
                          value={isActive}
                          label={filterTranslation?.status?.title}
                          onChange={hanldeIsActive}
                        >
                          <MenuItem key={true} value={true}>
                            {filterTranslation?.status?.active}
                          </MenuItem>
                          <MenuItem key={false} value={false}>
                            {filterTranslation?.status?.inactive}
                          </MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  <DataGrid
                    autoHeight
                    getRowId={row => row?._id}
                    rows={tagPersonalityResponse}
                    columns={columns}
                    pageSizeOptions={[]}
                    paginationModel={paginationModel}
                    onPaginationModelChange={setPaginationModel}
                    onPageChange={params => getRTagsFx(params)}
                    onPageSizeChange={params => getRTagsFx(params)}
                    paginationMode='server'
                    rowCount={totalRows}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby='alert-dialog-title'
        aria-describedby='alert-dialog-description'
      >
        <DialogTitle id='alert-dialog-title'>{'Change status Tag/Personality?'}</DialogTitle>
        <DialogContent>
          <DialogContentText id='alert-dialog-description'>
            Do You want to change status of this Tag/Personality
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>No</Button>
          <Button onClick={handleDeleteFx} autoFocus>
            Yes,Confirm
          </Button>
        </DialogActions>
      </Dialog>

      <UpsertTagDialog
        openDialog={openDialog}
        setOpenDialog={setOpenDialog}
        handleClose={handleModalClose}
        editTag={tagDetail}
        getRTagsFx={getRTagsFx}
        setGetResponseFlag={setGetResponseFlag}
        setTagPersonalityRespons={setTagPersonalityResponse}
      />
    </>
  )
}

export default TagPersonalityManager
