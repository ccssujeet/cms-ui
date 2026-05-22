import { Tab, Box, Card, CardContent, CardHeader, Button, Grid } from '@mui/material'

import TabContext from '@mui/lab/TabContext'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import useNotification from './useNotification'
import { SAVE_MODE } from 'src/utils/Constants'
import useNotificationList from './listing/useNotificationList'
import Filter from '../common/filter/Filter'

const NotificationTab = props => {
  const { selectedTab,
    setSelectedTab,

    NOTIFICATION_TAB,
    setMode,

    searchValue,
    setSearchValue,
    handleSearch,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    searchDateFilterHandler

  } = useNotification()

  const { notificationTranslation } = useNotificationList(props)

  return (
    <Card>
      <CardHeader
        title={notificationTranslation?.listing?.title}
        action={
          <Button
            size='large'
            variant='contained'
            color='success'
            onClick={() => {
              setMode(SAVE_MODE.CREATE)
            }}
          >
            {notificationTranslation?.action?.create}
          </Button>
        }
      />
      <CardContent>
        <Grid container spacing={5}>
          <Grid item xs={12}>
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
                dateRange: { visibility: true },
                user: { visibility: false },
                category: { visibility: false },
                createdBy: { visibility: false },
                deviceType: { visibility: false },
                statusCode: { visibility: false },
                dateTimeRange: { visibility: false },
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TabContext value={selectedTab}>
              <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                <TabList
                  variant='fullWidth'
                  onChange={(_, value) => {
                    setSelectedTab(value)
                  }}
                >
                  {Object.values(NOTIFICATION_TAB)?.map((eachTab, index) => (
                    <Tab key={index} value={eachTab?.key} label={eachTab?.display} />
                  ))}
                </TabList>
              </Box>
              {Object.values(NOTIFICATION_TAB)?.map((eachTab, index) => (
                <TabPanel key={index} value={eachTab?.key}>
                  {eachTab?.component}
                </TabPanel>
              ))}
            </TabContext>
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  )
}

export default NotificationTab
