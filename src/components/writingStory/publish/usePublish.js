import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useAuth } from 'src/hooks/useAuth'
import { generateSlug } from 'src/utils'
import { UPSERT_ASSIGN_STORY, UPSERT_DRAFT_STORY } from 'src/services/http/EndPoints'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { SOCIAL_SHARING_PLATFORM, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import { getCurrentTime, getFormatedDate } from 'src/utils/Date'
import { STORY_ACTION, STORY_STATUS, getStoryDetailPreviewPage, storyAssignActions } from '../utils'
import { STORY_WRITING_PAGE } from '../utils/Constants'
import { getInitialState } from '../utils/writingStoryInitialStates'

export const usePublish = props => {
  // ** Props
  const { saveMode, writePageFormDetails, setPage, saveWritingStory } = props

  // ** Custom hooks
  const { role, id: currentUserId, domain: language } = useAuth()?.user
  const storyWritingTranslation = useTranslation(MODULE.storyWriting)
  const router = useRouter()

  // ** Configs
  const publishConfig = USER_ROLE?.[role]?.moduleConfig?.story?.create?.publish

  const writingPageConfig = getInitialState().get(writePageFormDetails?.story_type)?.(
    saveMode,
    writePageFormDetails?.status,
    writePageFormDetails?.news_type,
    role,
    language[0]
  )?.writingPage

  // ** States
  const [loading, setLoading] = useState(false)
  const [selectedStoryAction, setSelectedStoryAction] = useState(false)
  const [scheduleDatetime, setScheduleDatetime] = useState(getCurrentTime())
  const [previewPageUrl, setPreviewPageUrl] = useState('')

  const [socialSharingPlatform, setSocialSharingPlatform] = useState(
    SOCIAL_SHARING_PLATFORM({
      facebookChecked: writePageFormDetails?.social_sharing?.facebook?.status
    })
  )

  const sharingPlatforms = Object.values(socialSharingPlatform)?.filter(eachPlatform => eachPlatform?.visibility)

  // ** Methods
  const generateRequestBody = action => {
    let requestBody = { ...writePageFormDetails }

    if (action === STORY_ACTION.SCHEDULE) {
      requestBody = { ...requestBody, publish_at: scheduleDatetime }
    }

    if (action !== STORY_ACTION.SCHEDULE) {
      // Delete unwanted properties
      delete requestBody.publish_at
    }

    requestBody = {
      ...requestBody,
      ...sharingPlatforms
        ?.filter(eachItem => eachItem?.visibility)
        ?.reduce((sharingPlatforms, eachPlatform) => {
          sharingPlatforms[eachPlatform?.requestKey] = eachPlatform?.checked

          return sharingPlatforms
        }, {})
    }

    // Final safety check to remove any trailing slashes from the slug
    if (requestBody.slug) {
      requestBody.slug = requestBody.slug.toString().replace(/\/+$/, '')
    }

    return requestBody
  }

  const getPublishDatetime = () => {
    if (writePageFormDetails?.publish_at && writePageFormDetails?.status === STORY_STATUS.PUBLISH) {
      return getFormatedDate(writePageFormDetails?.publish_at)
    }

    return getFormatedDate(new Date())
  }

  // ** Actions
  const onEditAiSummaryClick = () => {
    setPage(STORY_WRITING_PAGE.FIRST.index)

    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, step: STORY_WRITING_PAGE.FIRST.index + 1 }
      },
      undefined,
      { shallow: true }
    )
  }

  const goToPreviousPage = () => {
    setPage(STORY_WRITING_PAGE.SECOND.index)

    router.push(
      {
        pathname: router.pathname,
        query: { ...router.query, step: STORY_WRITING_PAGE.SECOND.index + 1 }
      },
      undefined,
      { shallow: true }
    )
  }

  const performSubmitStory = () => {
    saveWritingStory({
      endpoint: UPSERT_ASSIGN_STORY(writePageFormDetails?._id),
      requestBody: { ...generateRequestBody(), action: storyAssignActions().INREVIEW.value },
      setLoading: setLoading
    })
  }

  const performScheduleStory = () => {
    setSelectedStoryAction(false)
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, writePageFormDetails?._id),
      requestBody: generateRequestBody(STORY_ACTION.SCHEDULE),
      setLoading: setLoading
    })
  }

  const performPublishStory = () => {
    setSelectedStoryAction(false)
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, writePageFormDetails?._id),
      requestBody: generateRequestBody(STORY_ACTION.PUBLISH),
      setLoading: setLoading
    })
  }

  const getStoryURLAndUpdateState = async () => {
    const url = await getStoryDetailPreviewPage(language?.[0], writePageFormDetails?.completeSlug)
    setPreviewPageUrl(url)
  }

  useEffect(() => {
    getStoryURLAndUpdateState()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    loading,
    currentUserId,
    language,

    publishConfig,

    writingPageConfig,

    performPublishStory,
    performSubmitStory,
    performScheduleStory,

    goToPreviousPage,

    selectedStoryAction,
    setSelectedStoryAction,

    socialSharingPlatform,
    setSocialSharingPlatform,

    sharingPlatforms,

    scheduleDatetime,
    setScheduleDatetime,

    getPublishDatetime,
    previewPageUrl,

    storyWritingTranslation,

    onEditAiSummaryClick
  }
}
