import {
  AppBar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Toolbar
} from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

import Icon from 'src/@core/components/icon'
import { Transition } from 'src/components/writingStory/utils'
import { usePinStoryModal } from './usePinStoryModal'
import { disableHeaderCheckbox } from '../../../../../utils/Styles'
import Filter from 'src/components/common/filter/Filter'
import { STORY_TYPE } from 'src/utils/Constants'
import { formField } from './Constants'

const PinStoryModal = props => {
  const { open = false, maxSelectableRows, storyType } = props

  const {
    loading,

    storiesResponse,

    setCategories,
    setUserId,
    columns,

    onRowSelectionChangeHandler,
    onUploadClickHandler,

    newPinnedStories,

    searchValue,
    setSearchValue,

    setSelectedStory,

    paginationModel,
    setPaginationModel,

    setSelectedCreatedBy,

    handleModalClose
  } = usePinStoryModal(props)

  return (
    <Dialog fullScreen open={open} onClose={handleModalClose} TransitionComponent={Transition}>
      <AppBar sx={{ position: 'relative' }}>
        <Toolbar>
          {open && (
            <DialogTitle sx={{ color: 'white' }}>
              {`Pin Stories`}
              <IconButton
                size='small'
                onClick={handleModalClose}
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
          <Filter
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            setSelectedStoryType={setSelectedStory}
            setSelectedUserId={setUserId}
            setSelectedCategoryId={setCategories}
            setSelectedCreatedBy={setSelectedCreatedBy}
            filter={{
              dateRange: { visibility: false },
              deviceType: { visibility: false },
              statusCode: { visibility: false },
              dateTimeRange: { visibility: false },
            }}
            details={{
              storyType: { default: Object.values(STORY_TYPE)?.find(eachStory => eachStory?.value === storyType) }
            }}
            properties={{
              storyType: { disabled: storyType !== 'ALL' }
            }}
            customFormField={formField}
          />

          <DataGrid
            loading={loading}
            keepNonExistentRowsSelected
            className={disableHeaderCheckbox().disable}
            getRowId={row => row?.id}
            rows={storiesResponse?.data ?? []}
            columns={columns}
            rowHeight={100}
            checkboxSelection
            rowSelectionModel={newPinnedStories?.map(eachItem => eachItem?.id)}
            onRowSelectionModelChange={ids => {
              onRowSelectionChangeHandler(ids)
            }}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            paginationMode='server'
            onPageChange={(_, pageNo) => {
              setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
            }}
            rowCount={storiesResponse?.totalData}
            pageSizeOptions={[]}
            isRowSelectable={params => {
              if (maxSelectableRows && newPinnedStories.length >= maxSelectableRows) {
                return newPinnedStories.map(eachStory => eachStory?._id ?? eachStory?.id)?.includes(params?.id)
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

export default PinStoryModal
