import { Box, Button, Card, CardContent, CardHeader, Chip, Grid, Stack, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'
import SearchTextField from 'src/components/common/SearchTextField'
import useStoryList from 'src/components/stories/list/useStoryList'
import RepublicAccordion from 'src/components/common/republicAccordion'
import useDashboard from 'src/pages/dashboard/useDashboard'
import { useState } from 'react'
import { subDays } from 'date-fns'
import { isNonEmptyArray } from 'src/utils'
import { STORY_ACTION } from 'src/components/writingStory/utils'
import { STORY_TYPE } from 'src/utils/Constants'

const DebateList = props => {
  // ** States
  const [searchValue, setSearchValue] = useState('')

  // ** Custom Hooks
  const { createStoryHandler } = useDashboard(props)

  const { loading, columns, groupDebate, debateTranslation } = useStoryList({
    storyType: STORY_TYPE.DEBATE.value,
    action: STORY_ACTION.DEBATES,
    hideColumns: [STORY_ACTION.MOVE_TO_DRAFT.value, STORY_ACTION.DELETE.value],
    filters: {
      searchValue: searchValue,
      dateRange: {
        startDate: subDays(new Date(), 7),
        endDate: new Date()
      }
    }
  })

  return (
    <Card>
      <CardHeader
        title={debateTranslation?.listing?.title}
        action={
          <Button
            size='large'
            variant='contained'
            color='success'
            onClick={() => {
              createStoryHandler()
            }}
          >
            {debateTranslation?.action?.create}
          </Button>
        }
      />
      <CardContent>
        <Stack direction={'column'} gap={5}>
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
          </Grid>
          {isNonEmptyArray(groupDebate) ? (
            <RepublicAccordion
              data={groupDebate.map(eachItem => {
                return {
                  id: eachItem?.publishedDate,
                  header: (
                    <>
                      <Typography fontWeight={700} sx={{ width: '15%', flexShrink: 0 }}>
                        {new Date(eachItem?.publishedDate).toDateString()}
                      </Typography>
                      <Chip label={eachItem?.debates?.length} variant='outlined' />
                    </>
                  ),
                  details: (
                    <Box p={5}>
                      <DataGrid
                        autoHeight
                        rowHeight={130}
                        getRowId={row => row?._id}
                        columns={columns}
                        rows={eachItem?.debates ?? []}
                        disableRowSelectionOnClick
                      />
                    </Box>
                  )
                }
              })}
            />
          ) : (
            <Box width={'100%'} height={'100%'} display={'flex'} p={50} alignItems={'center'} justifyContent={'center'}>
              <Typography textAlign={'center'} variant='h6'>
                {loading ? `Loading...` : `At this time, there are no debates available.`}
              </Typography>
            </Box>
          )}
        </Stack>
      </CardContent>
    </Card>
  )
}

export default DebateList
