import {
  AppBar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Stack,
  Toolbar
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

import Icon from 'src/@core/components/icon'
import { Transition } from 'src/components/writingStory/utils'
import { usePinAnchorModal } from './usePinAnchorModal'
import { disableHeaderCheckbox } from '../../../../../utils/Styles'
import SearchTextField from 'src/components/common/SearchTextField'

const PinAnchorModal = props => {
  const { open, handlePinAnchorModalClose, filteredAnchor, maxSelectableRows } = props

  const {
    columns,

    onRowSelectionChangeHandler,
    onUploadClickHandler,

    newPinnedAnchor,

    searchValue,
    setSearchValue
  } = usePinAnchorModal(props)

  return (
    <Dialog fullScreen open={open} onClose={handlePinAnchorModalClose} TransitionComponent={Transition}>
      <AppBar sx={{ position: 'relative' }}>
        <Toolbar>
          {open && (
            <DialogTitle sx={{ color: 'white' }}>
              {`Pin Anchors`}
              <IconButton
                size='small'
                onClick={handlePinAnchorModalClose}
                sx={{ position: 'absolute', right: '1rem', top: '1rem', color: 'white' }}
              >
                <Icon icon='mdi:close' />
              </IconButton>
            </DialogTitle>
          )}
        </Toolbar>
      </AppBar>

      <DialogContent>
        <Stack direction={'column'} height={'100%'} justifyContent={'space-between'} gap={5}>
          <Grid container>
            <Grid item xs={2}>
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
          </Grid>

          <DataGrid
            className={disableHeaderCheckbox().disable}
            getRowId={row => row._id}
            rows={filteredAnchor?.unselected ?? []}
            columns={columns}
            rowHeight={100}
            checkboxSelection={true}
            pageSizeOptions={[]}
            onRowSelectionModelChange={ids => {
              onRowSelectionChangeHandler(ids)
            }}
            isRowSelectable={params => {
              if (maxSelectableRows && newPinnedAnchor.length >= maxSelectableRows) {
                return newPinnedAnchor?.includes(params.id)
              }

              return true
            }}
          />
        </Stack>
      </DialogContent>

      <DialogActions>
        <Button variant='contained' onClick={onUploadClickHandler}>
          Add
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default PinAnchorModal
