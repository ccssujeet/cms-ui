import { useState } from 'react'
import NotificationList from './listing/Index'
import { NOTIFICATION_STATUS } from './upsertNotificationManager/Constants'
import { subDays } from 'date-fns'

const useNotification = () => {

  // ** States
  const [startDateRange, setStartDateRange] = useState(subDays(new Date(), 30))
  const [endDateRange, setEndDateRange] = useState(new Date())
  const [searchDateFilter, setSearchDateFilter] = useState()
  const [selectedTab, setSelectedTab] = useState(NOTIFICATION_STATUS.SENT.key)
  const [searchValue, setSearchValue] = useState()
  const [mode, setMode] = useState()

  // ** Variables
  const NOTIFICATION_TAB = {
    SENT: {
      ...NOTIFICATION_STATUS.SENT,
      component: (
        <NotificationList
          searchValue={searchValue}
          mode={mode}
          handleModalClose={handleModalClose}
          status={NOTIFICATION_STATUS?.SENT}
          dateFilterTrigger={searchDateFilter}
          startDate={startDateRange}
          endDate={endDateRange}
        />
      )
    },
    SCHEDULE: {
      ...NOTIFICATION_STATUS.SCHEDULE,
      component: (
        <NotificationList
          searchValue={searchValue}
          mode={mode}
          handleModalClose={handleModalClose}
          status={NOTIFICATION_STATUS?.SCHEDULE}
          dateFilterTrigger={searchDateFilter}
          startDate={startDateRange}
          endDate={endDateRange}
        />
      )
    },
    DRAFT: {
      ...NOTIFICATION_STATUS.DRAFT,
      component: (
        <NotificationList
          searchValue={searchValue}
          mode={mode}
          handleModalClose={handleModalClose}
          status={NOTIFICATION_STATUS?.DRAFT}
          dateFilterTrigger={searchDateFilter}
          startDate={startDateRange}
          endDate={endDateRange}
        />
      )
    }
  }

  // ** Methods
  function handleModalClose() {
    setMode()
  }

  const handleOnChangeRange = dates => {
    const [start, end] = dates
    setStartDateRange(start)
    setEndDateRange(end)
  }

  const searchDateFilterHandler = () => {
    setSearchDateFilter(!searchDateFilter)
  }

  const handleSearch = value => {
    setSearchValue(value)
  }


  return {
    selectedTab,
    setSelectedTab,

    setMode,
    searchValue,
    setSearchValue,

    NOTIFICATION_TAB,

    handleSearch,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    searchDateFilterHandler,
  }
}

export default useNotification
