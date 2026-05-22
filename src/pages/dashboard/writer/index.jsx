// ** MUI Imports
import { useState } from 'react'
import { Button, Card, CardContent, CardHeader, Stack, Tab } from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import useDashboard from '../useDashboard'

import Filter from '../../../components/common/filter/Filter'
import { STORY_TYPE } from 'src/utils/Constants'
import { MODULE } from 'src/translations/constants'
import { STORY_ACTION } from 'src/components/writingStory/utils'

const WriterDashboard = () => {
  // ** Custom hook
  const {
    WRITERS_TAB,

    assignStoryHandler,
    createStoryHandler,

    handleSearch,
    searchValue,
    setSearchValue,

    setSelectedStoryType,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    searchDateFilterHandler,

    setSelectedUserId,
    setSelectedCategoryId,

    dashboardTranslation,
    userModuleConfig,

  } = useDashboard()

  // ** Variables
  const writerDashboardTranslation = dashboardTranslation?.[MODULE.writer]

  // ** States
  const [value, setValue] = useState(WRITERS_TAB?.find(eachTab => eachTab?.value === STORY_ACTION.LIVE_STORIES.value)?.value)

  // ** Methods
  const handleChange = (_, newValue) => {
    setValue(newValue)
  }

  // ** JSX
  return (
    <Card>
      <CardHeader
        title={writerDashboardTranslation?.listing?.title}
        sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
        action={
          <Stack direction={'row'} gap={5}>
            {userModuleConfig?.story?.assign?.visibility && <Button size='medium' variant='outlined' color='error' onClick={assignStoryHandler}>
              {writerDashboardTranslation?.action?.assignStory}
            </Button>}
            <Button size='medium' variant='contained' color='success' onClick={createStoryHandler}>
              {writerDashboardTranslation?.action?.createStory}
            </Button>
          </Stack>
        }
      />
      <CardContent>
        <Stack direction={'column'} gap={5}>
          <Filter
            storyTypeList={Object.values(STORY_TYPE)?.filter(eachStory => eachStory.value !== STORY_TYPE.DEBATE.value)}
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            handleSearch={handleSearch}
            setSelectedStoryType={setSelectedStoryType}
            startDateRange={startDateRange}
            endDateRange={endDateRange}
            handleOnChangeRange={handleOnChangeRange}
            searchDateFilterHandler={searchDateFilterHandler}
            setSelectedUserId={setSelectedUserId}
            setSelectedCategoryId={setSelectedCategoryId}
            filter={{
              deviceType: { visibility: false },
              statusCode: { visibility: false },
              dateTimeRange: { visibility: false }
            }}
          />
          <TabContext value={value}>
            <TabList variant='fullWidth' onChange={handleChange}>
              {WRITERS_TAB.map((tab, index) => {
                return <Tab key={index} value={tab.value} label={tab.display} />
              })}
            </TabList>
            {WRITERS_TAB.map((tab, index) => {
              return (
                <TabPanel key={index} value={tab.value}>
                  {tab.component}
                </TabPanel>
              )
            })}
          </TabContext>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default WriterDashboard
