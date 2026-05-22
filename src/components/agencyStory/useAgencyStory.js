import { AGENCY_STORY_SOURCE } from 'src/utils/Constants'
import { useState } from 'react'
import { subDays } from 'date-fns'
import AgencyStoryListing from './list'
import useDebounce from 'src/utils/UseDebounce'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { useAuth } from 'src/hooks/useAuth'

const useAgencyStory = () => {
  // ** States
  const [searchValue, setSearchValue] = useState()

  // TODO Date wise filter is pending in API
  const [startDateRange, setStartDateRange] = useState(subDays(new Date(), 30))
  const [endDateRange, setEndDateRange] = useState(new Date())
  const [searchDateFilter, setSearchDateFilter] = useState()
  const debouncedSearch = useDebounce(searchValue, 1000)

  // Custom hooks
  const agencyTranslation = useTranslation(MODULE.agencyStory)
  const { domain: language } = useAuth()?.user

  const languages = ['E', 'H']

  // Variables
  const AGENCY_STORY_TAB = Object.values(AGENCY_STORY_SOURCE(agencyTranslation.listing?.tab)?.[languages.includes(language[0]) ? language[0] : 'E'])
    ?.filter(eachSource => eachSource?.visibility)
    ?.map(eachSource => {
      return {
        value: eachSource.value,
        component: (
          <AgencyStoryListing source={eachSource} searchValue={searchValue} debouncedSearch={debouncedSearch} />
        ),
        display: eachSource.display
      }
    })

  const [activeTab, setActiveTab] = useState(AGENCY_STORY_TAB?.[0]?.value)

  // Methods

  const handleTabSwtich = (_, selectedTab) => {
    setActiveTab(selectedTab)
  }

  const handleOnChangeRange = dates => {
    const [start, end] = dates
    setStartDateRange(start)
    setEndDateRange(end)
  }

  const handleSearch = value => {
    setSearchValue(value)
  }

  const searchDateFilterHandler = () => {
    setSearchDateFilter(!searchDateFilter)
  }

  return {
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
  }
}

export default useAgencyStory
