import { TabContext, TabList, TabPanel } from '@mui/lab'
import { Card, CardContent, CardHeader, Stack, Tab } from '@mui/material'
import Filter from 'src/components/common/filter/Filter'
import useAgencyStory from './useAgencyStory'

const AgencyStory = () => {
  const {
    AGENCY_STORY_TAB,

    searchValue,
    setSearchValue,
    handleSearch,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    searchDateFilterHandler,

    activeTab,
    handleTabSwtich,

    agencyTranslation
  } = useAgencyStory()

  return (
    <Card>
      <CardHeader
        title={agencyTranslation?.listing?.title}
        sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
      />
      <CardContent>
        <Stack direction={'column'} gap={5}>
          <Filter
            searchValue={searchValue}
            setSearchValue={setSearchValue}
            handleSearch={handleSearch}
            startDateRange={startDateRange}
            endDateRange={endDateRange}
            handleOnChangeRange={handleOnChangeRange}
            searchDateFilterHandler={searchDateFilterHandler}
            filter={{
              storyType: { visibility: false },
              dateRange: { visibility: false },
              user: { visibility: false },
              category: { visibility: false },
              createdBy: { visibility: false },
              deviceType: { visibility: false },
              statusCode: { visibility: false },
              dateTimeRange: { visibility: false },
            }}
          />
          <TabContext value={activeTab}>
            <TabList variant='fullWidth' onChange={handleTabSwtich}>
              {AGENCY_STORY_TAB.map((tab, index) => {
                return <Tab key={index} value={tab.value} label={tab.display} />
              })}
            </TabList>
            {AGENCY_STORY_TAB.map((tab, index) => {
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

export default AgencyStory
