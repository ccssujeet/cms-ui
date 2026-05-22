import UpsertNavigation from '../upsertModal'
import Icon from 'src/@core/components/icon'
import { Chip, Card, CardHeader, CardContent, Typography, Tooltip, Button, Stack } from '@mui/material'
import { isNonEmptyArray } from 'src/utils'
import { HEADING_STYLE, SAVE_MODE } from 'src/utils/Constants'
import { GridContextProvider, GridDropZone, GridItem } from 'react-grid-dnd'
import { NAVIGATION_BAR_TYPE } from '../upsertModal/constants'
import useTopNav from './useTopNav'

const TopNavigation = props => {
  // ** Props
  const {
    categoryTranslation,
    list = [],
    icon = <Icon icon='line-md:edit-twotone' />,
    dragAndDropHandler = () => {}
  } = props

  const {
    selectedTopNav,

    mode,
    setMode,

    handleOnEdit,
    handleOnClose,

    addNavigation,
    updateNavigation,
    removeNavigation
  } = useTopNav(props)

  return (
    <>
      <Card>
        <CardHeader
          title={<Typography sx={HEADING_STYLE}>{categoryTranslation?.upsert?.section?.topNavigation}</Typography>}
          action={
            <Button
              variant='contained'
              onClick={() => {
                setMode(SAVE_MODE.CREATE)
              }}
            >
              {categoryTranslation?.action?.create}
            </Button>
          }
        />
        <CardContent>
          {isNonEmptyArray(list) ? (
            <GridContextProvider onChange={dragAndDropHandler}>
              <GridDropZone
                id={NAVIGATION_BAR_TYPE.TOP.key}
                boxesPerRow={4}
                rowHeight={50}
                style={{ height: 50 * Math.ceil(list?.length / 4) }}
              >
                {list.map(eachItem => {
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
        mode={mode}
        open={mode !== undefined}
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

export default TopNavigation
