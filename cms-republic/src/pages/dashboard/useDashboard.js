import { useRouter } from 'next/router'
import { useState } from 'react'
import StoryList from 'src/components/stories/list'
import { STORY_ACTION } from 'src/components/writingStory/utils'
import { subDays } from 'date-fns'
import StoryTypeStats from './utils/StoryTypeStats'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { DASHBOARD, SAVE_MODE, USER_ROLE } from 'src/utils/Constants'
import { PATH } from 'src/router/Path'
import { UPSERT_DRAFT_STORY } from "../../services/http/EndPoints";
import useWritingStoryPage from "../writing-story/useWritingStoryPage";
import { useAuth } from "../../hooks/useAuth";
import { STORY_WRITING_PAGE } from 'src/components/writingStory/utils/Constants'

const useDashboard = () => {
  const router = useRouter()
  const { role } = useAuth()?.user

  // ** States
  const [searchValue, setSearchValue] = useState()
  const [selectedStoryType, setSelectedStoryType] = useState()
  const [startDateRange, setStartDateRange] = useState(subDays(new Date(), 30))
  const [endDateRange, setEndDateRange] = useState(new Date())
  const [searchDateFilter, setSearchDateFilter] = useState()
  const [selectedUserId, setSelectedUserId] = useState()
  const [selectedCreatedBy, setSelectedCreatedBy] = useState()
  const [selectedCategoryId, setSelectedCategoryId] = useState()
  const [storyTypeStats, setStoryTypeStats] = useState()

  // ** Custom hooks
  const { saveWritingStory } = useWritingStoryPage()
  const dashboardTranslation = useTranslation(MODULE.dashboard)
  const writerDashboardTranslation = dashboardTranslation?.[MODULE.writer]
  const editorDashboardTranslation = dashboardTranslation?.[MODULE.editor]
  const userModuleConfig = USER_ROLE?.[role]?.moduleConfig

  const filters = {
    searchValue: searchValue,
    dateRange: { startDate: startDateRange, endDate: endDateRange },
    searchDateFilter: searchDateFilter,
    user: selectedUserId,
    categoryId: selectedCategoryId?.l1,
    createdBy: selectedCreatedBy
  }


  const WRITERS_TAB = [
    {
      value: STORY_ACTION.ASSIGNED.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.WRITER}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.ASSIGNED}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.ASSIGNED.display(writerDashboardTranslation?.tab?.assigned)}
          count={storyTypeStats?.assigned}
        />
      )
    },
    {
      value: STORY_ACTION.TODO.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.WRITER}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.TODO}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.TODO.display(writerDashboardTranslation?.tab?.todo)}
          count={storyTypeStats?.todo}
        />
      )
    },
    {
      value: STORY_ACTION.LIVE_STORIES.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.WRITER}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.LIVE_STORIES}
          storyType={selectedStoryType?.value}
          hideColumns={[STORY_ACTION.UNPUBLISH.value, STORY_ACTION.MOVE_TO_DRAFT.value, STORY_ACTION.DELETE.value]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.LIVE_STORIES.display(writerDashboardTranslation?.tab?.live)}
          count={storyTypeStats?.live}
        />
      )
    },
    {
      value: STORY_ACTION.DRAFT.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.WRITER}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.DRAFT}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.DRAFT.display(writerDashboardTranslation?.tab?.draft)}
          count={storyTypeStats?.draft}
        />
      )
    }
  ]

  const EDITORS_TAB = [
    {
      value: STORY_ACTION.ASSIGNED.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.EDITOR}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.ASSIGNED}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.ASSIGNED.display(editorDashboardTranslation?.tab?.assigned)}
          count={storyTypeStats?.assigned}
        />
      )
    },
    {
      value: STORY_ACTION.TODO.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.EDITOR}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.TODO}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.TODO.display(editorDashboardTranslation?.tab?.p2p)}
          count={storyTypeStats?.todo}
        />
      )
    },
    {
      value: STORY_ACTION.LIVE_STORIES.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.EDITOR}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.LIVE_STORIES}
          storyType={selectedStoryType?.value}
          hideColumns={[STORY_ACTION.MOVE_TO_DRAFT.value, STORY_ACTION.DELETE.value]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.LIVE_STORIES.display(editorDashboardTranslation?.tab?.live)}
          count={storyTypeStats?.live}
        />
      )
    },
    {
      value: STORY_ACTION.DRAFT.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.EDITOR}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.DRAFT}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.DRAFT.display(editorDashboardTranslation?.tab?.draft)}
          count={storyTypeStats?.draft}
        />
      )
    },
    {
      value: STORY_ACTION.SCHEDULE.value,
      component: (
        <StoryList
          dashboard={DASHBOARD.EDITOR}
          setStoryTypeStats={setStoryTypeStats}
          action={STORY_ACTION.SCHEDULE}
          storyType={selectedStoryType?.value}
          hideColumns={[
            'comments',
            STORY_ACTION.UNPUBLISH.value,
            STORY_ACTION.MOVE_TO_DRAFT.value,
            STORY_ACTION.DELETE.value,
            STORY_ACTION.SEND_NOTIFICATION.value,
            STORY_ACTION.SOCIAL_SHARE_PREVIEW.value
          ]}
          filters={filters}
        />
      ),
      display: (
        <StoryTypeStats
          title={STORY_ACTION.SCHEDULE.display(editorDashboardTranslation?.tab?.schedule)}
          count={storyTypeStats?.schedule}
        />
      )
    }
  ]

  // ** Methods
  const handleOnChangeRange = dates => {
    const [start, end] = dates
    setStartDateRange(start)
    setEndDateRange(end)
  }

  const handleSearch = value => {
    setSearchValue(value)
  }

  const assignStoryHandler = () => {
    router.push(`${PATH.ASSIGN_STORY}`)
  }

  const createStoryHandler = () => {
    const customResponseHandler = {
      onResponseSuccess(response) {
        router.push({
          pathname: `${PATH.UPDATE_STORY}/${response?.data?._id}`,
          query: {
            step: STORY_WRITING_PAGE.FIRST.index + 1
          }
        })
      },
      onResponseFailed() {
      },
      onResponseError() {
      }
    }

    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(),
      customResponseHandler: customResponseHandler,
      customSaveMode: SAVE_MODE.CREATE
    })
  }

  const searchDateFilterHandler = () => {
    setSearchDateFilter(!searchDateFilter)
  }

  return {
    WRITERS_TAB,
    EDITORS_TAB,

    createStoryHandler,
    assignStoryHandler,

    searchValue,
    setSearchValue,
    handleSearch,

    selectedStoryType,
    setSelectedStoryType,

    startDateRange,
    endDateRange,
    handleOnChangeRange,

    searchDateFilterHandler,

    setSelectedUserId,
    setSelectedCreatedBy,
    setSelectedCategoryId,

    dashboardTranslation,

    userModuleConfig
  }
}

export default useDashboard
