import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Button, Card, CardContent, CardHeader, Stack, Tab } from '@mui/material'
import { useState } from 'react'
import useDashboard from '../useDashboard'
import Filter from '../../../components/common/filter/Filter'
import { STORY_TYPE } from 'src/utils/Constants'
import { MODULE } from 'src/translations/constants'
import { STORY_ACTION } from 'src/components/writingStory/utils'

const EditorDashboardPage = () => {
  // ** Custom hook
  const {
    EDITORS_TAB,
    createStoryHandler,

    searchValue,
    setSearchValue,
    handleSearch,

    setSelectedStoryType,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    assignStoryHandler,
    searchDateFilterHandler,

    setSelectedUserId,
    setSelectedCreatedBy,
    setSelectedCategoryId,

    dashboardTranslation,

    userModuleConfig
  } = useDashboard()

  // ** Variables
  const editorDashboardTranslation = dashboardTranslation?.[MODULE.editor]

  // ** States
  const [value, setValue] = useState(EDITORS_TAB?.find(eachTab => eachTab?.value === STORY_ACTION.LIVE_STORIES.value)?.value)

  // ** Methods
  const handleChange = (_, newValue) => {
    setValue(newValue)
  }

  // ** JSX
  return (
    <>
      <Card>
        <CardHeader
          title={editorDashboardTranslation?.listing?.title}
          sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
          action={
            <Stack direction={'row'} gap={5}>
              {userModuleConfig?.story?.assign?.visibility && <Button size='medium' variant='outlined' color='error' onClick={assignStoryHandler}>
                {editorDashboardTranslation?.action?.assignStory}
              </Button>}
              <Button size='medium' variant='contained' color='success' onClick={createStoryHandler}>
                {editorDashboardTranslation?.action?.createStory}
              </Button>
            </Stack>
          }
        />
        <CardContent>
          <Stack direction={'column'} gap={5}>
            <Filter
              storyTypeList={Object.values(STORY_TYPE)?.filter(
                eachStory => eachStory.value !== STORY_TYPE.DEBATE.value
              )}
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              handleSearch={handleSearch}
              setSelectedStoryType={setSelectedStoryType}
              startDateRange={startDateRange}
              endDateRange={endDateRange}
              handleOnChangeRange={handleOnChangeRange}
              searchDateFilterHandler={searchDateFilterHandler}
              setSelectedUserId={setSelectedUserId}
              setSelectedCreatedBy={setSelectedCreatedBy}
              setSelectedCategoryId={setSelectedCategoryId}
              filter={{
                deviceType: { visibility: false },
                statusCode: { visibility: false },
                dateTimeRange: { visibility: false }
              }}
            />
            <TabContext value={value}>
              <TabList variant='fullWidth' onChange={handleChange}>
                {EDITORS_TAB.map((tab, index) => {
                  return <Tab key={index} value={tab.value} label={tab.display} />
                })}
              </TabList>
              {EDITORS_TAB.map((tab, index) => {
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
    </>
  )
}

export default EditorDashboardPage
