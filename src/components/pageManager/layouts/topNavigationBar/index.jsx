import Icon from 'src/@core/components/icon'
import { Chip, Card, CardContent, Typography, Tooltip, Stack } from '@mui/material'
import { isNonEmptyArray } from 'src/utils'
import { GridContextProvider, GridDropZone, GridItem } from 'react-grid-dnd'

import useTopNavigationBar from './useTopNavigationBar'
import { NAVIGATION_BAR_TYPE } from 'src/components/categoryManager/upsertCategory/layouts/navigation/upsertModal/constants'
import UpsertNavigation from 'src/components/categoryManager/upsertCategory/layouts/navigation/upsertModal'

const TopNavigationBar = props => {
  // ** Props
  const { categoryTranslation, icon = <Icon icon='line-md:edit-twotone' /> } = props

  const {
    loading,

    topNavigationList,

    selectedTopNav,

    open,

    mode,

    handleOnEdit,
    handleOnClose,

    addNavigation,
    updateNavigation,
    removeNavigation,
    dragAndDropHandler
  } = useTopNavigationBar(props)

  return (
    <>
      <Card>
        <CardContent>
          {isNonEmptyArray(topNavigationList) ? (
            <GridContextProvider onChange={dragAndDropHandler}>
              <GridDropZone
                id={NAVIGATION_BAR_TYPE.TOP.key}
                boxesPerRow={4}
                rowHeight={50}
                style={{ height: 50 * Math.ceil(topNavigationList?.length / 4) }}
              >
                {topNavigationList?.map(eachItem => {
                  return (
                    <GridItem key={eachItem?.key}>
                      <div className='grid-item'>
                        <Tooltip title={eachItem?.title || 'No title'} placement='top'>
                          <Chip
                            label={eachItem?.title || 'No title'}
                            sx={{ fontSize: 18, p: 5, width: '100%' }}
                            icon={
                              !eachItem.default ? (
                                <Icon
                                  icon='mdi:close'
                                  onClick={() => {
                                    removeNavigation(eachItem)
                                  }}
                                />
                              ) : (
                                <></>
                              )
                            }
                            onDelete={() => {
                              handleOnEdit(eachItem)
                            }}
                            deleteIcon={!eachItem.default ? icon : <></>}
                          />
                        </Tooltip>
                      </div>
                    </GridItem>
                  )
                })}
              </GridDropZone>
            </GridContextProvider>
          ) : (
            <Stack direction={'row'} alignItems={'center'} justifyContent={'center'} gap={2}>
              <Icon icon='ei:exclamation' />
              <Typography fontSize={15} variant='subtitle2'>
                {categoryTranslation?.upsert?.message?.topNavDataNotFound}
              </Typography>
            </Stack>
          )}
        </CardContent>
      </Card>
      <UpsertNavigation
        loading={loading}
        mode={mode}
        open={open}
        selectedNav={selectedTopNav}
        type={NAVIGATION_BAR_TYPE.TOP}
        handleClose={handleOnClose}
        addNavigation={addNavigation}
        updateNavigation={updateNavigation}
        removeNavigation={removeNavigation}
        categoryTranslation={categoryTranslation}
      />
    </>
  )
}

export default TopNavigationBar
