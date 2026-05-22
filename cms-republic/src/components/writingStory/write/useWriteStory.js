import lodash, { escapeRegExp } from 'lodash'
import { useSearchParams } from 'next/navigation'
import { useRouter } from 'next/router'
import queryString from 'query-string'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useSelector } from 'react-redux'
import { useAuth } from 'src/hooks/useAuth'
import { useAxios } from 'src/hooks/useAxios'
import useUserList from 'src/hooks/users/useUserList'
import {
  GENERATE_AI_SUMMARY,
  GET_DISCLAIMER,
  GET_PLAYLIST,
  GET_POLLS,
  GET_PREFIXES,
  GET_RELATED_KEYWORD,
  GET_STICKERS,
  GET_TAGS,
  STORY_GENERATE_AI,
  UPSERT_ASSIGN_STORY,
  UPSERT_DRAFT_STORY
} from 'src/services/http/EndPoints'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import {
  filterDescription,
  getTextFromHtml,
  getWordAndCharaterCount,
  isNonEmptyArray,
  isNonEmptyObject,
  removeLocalStorageItem,
  removeSpecialChars,
  reorder
} from 'src/utils'
import {
  HTTP_STATUS_CODE,
  NEWS_TYPE,
  SAVE_MODE,
  STORY_CONTENT_TYPE,
  STORY_TYPE,
  USER_ROLE
} from 'src/utils/Constants'
import { v4 as uuidKey } from 'uuid'
import { useMedia } from '../media/useMedia'
import { MediaModalModeType } from '../media/mediaModal'
import { getDefaultSelectedAuthor, getUniqueStoryId, handleAgencyNewsMedia, STORY_ACTION, STORY_STATUS, storyAssignActions, useStyles } from '../utils'
import { MUST_WATCH_TYPE, STORY_WRITING_PAGE } from '../utils/Constants'
import { getInitialState } from '../utils/writingStoryInitialStates'

const useWriteStory = props => {
  const MAX_GALLERIES = 3
  const MAX_IMAGES_PER_GALLERY = 5

  // ** Props
  const { saveMode, writePageFormDetails, setWritePageFormDetails, setPage, saveWritingStory } = props

  const { domain: language, role, id: userId } = useAuth()?.user

  const storyType = queryString?.parse(typeof window !== 'undefined' && window?.location?.search)

  const roleBasedStoryConfig = USER_ROLE?.[role]?.moduleConfig?.story?.create?.write

  // ** Custom Hooks
  const { userListResponse } = useUserList()
  const { response: stickers } = useAxios(GET_STICKERS(language))
  const { response: tags } = useAxios(GET_TAGS(language))
  const { response: prefixes } = useAxios(GET_PREFIXES({ lang: language }))
  const { response: polls } = useAxios(GET_POLLS())
  const { response: personalities } = useAxios(GET_TAGS(language, undefined, 'Personality'))
  const storyWritingTranslation = useTranslation(MODULE.storyWriting)
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)
  const { validateFormFields: mediaPageValidation, errors: mediaPageErrors, handleSubmit: mediaPageHandleSubmit } = useMedia(props)
  const query = useSearchParams()
  const uuid = query?.get('uuid')
  const router = useRouter()

  // ** States
  const [localFormValues] = useState(JSON.parse(localStorage.getItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, writePageFormDetails))))

  const [mode, setMode] = useState()
  const [inshortModalVisibility, setInshortModalVisibility] = useState(false)
  const [inshortDetails, setInshortDetails] = useState(localFormValues?.in_shorts ?? writePageFormDetails?.in_shorts)
  const [selectedInshort, setSelectedInshort] = useState()

  const [aiSummaryModalVisibility, setAiSummaryModalVisibility] = useState(false)
  const [aiSummaryModal, setAiSummaryModal] = useState(false)
  const [aiSummaryDetails, setAiSummaryDetails] = useState(isNonEmptyArray(localFormValues?.ai_summary) ? localFormValues?.ai_summary : getAiSummaryPoints())
  const [selectedAiSummary, setSelectedAiSummary] = useState()

  const [questionnaireFaqModalVisibility, setQuestionnaireFaqModalVisibility] = useState(false)
  const [questionnaireFaqDetails, setQuestionnaireFaqDetails] = useState(localFormValues?.questionnaireFaqDetails ?? writePageFormDetails?.questionnaire?.faq ?? [])
  const [selectedQuestionnaireFaq, setSelectedQuestionnaireFaq] = useState()

  const [newsType, setNewsType] = useState(NEWS_TYPE?.[localFormValues?.newsType || writePageFormDetails?.news_type])
  const [aiGeneratedStoryResponse, setAIGeneratedStoryResponse] = useState()
  const [keywordSuggestions, setKeywordSuggestions] = useState({})

  const [openPinStoryModal, setOpenPinStoryModal] = useState(false)
  const [mustWatchVideoType, setMustWatchVideoType] = useState(localFormValues?.must_watch_type ?? writePageFormDetails?.must_watch_type ?? MUST_WATCH_TYPE.VIDEO_STORY)
  const [mustWatchVideoDetails, setMustWatchVideoDetails] = useState(localFormValues?.must_watch_details ?? writePageFormDetails?.must_watch_details ?? '' ? [localFormValues?.must_watch_details ?? writePageFormDetails?.must_watch_details ?? ''] : [])

  const classes = useStyles()

  const [keywordDensities, setKeywordDensities] = useState(
    calculateKeywordDensities(
      getTextFromHtml(localFormValues?.description ?? writePageFormDetails?.description),
      isNonEmptyArray(localFormValues?.keywords) ? localFormValues?.keywords : writePageFormDetails?.keywords?.split(',') ?? []
    )
  )

  // ** Redux States 
  const domains = useSelector((state) => state?.domains)?.domains ?? []


  // ** CK Editor
  const [editorDescription, setEditorDescription] = useState(localFormValues?.description ?? writePageFormDetails?.description ?? '')
  const [tempEditorDescription, setTempEditorDescription] = useState(localFormValues?.tempDescription ?? '')

  const [loading, setLoading] = useState(false)
  const [_, setCategories] = useState()
  const [levelCategories, setLevelCategories] = useState()
  const [keywordLoading, setKeywordLoading] = useState(false)
  const [categoryObject, setCategoryObject] = useState()

  const [disclaimers, setDisclaimers] = useState()

  const [seoCheckerMode, setSeoCheckerMode] = useState(false)
  const [seoCheckerModeType, setSeoCheckerModeType] = useState("PLAGIARISM")

  const inititalStoryTypeState =
    localFormValues?.storyType ??
    writePageFormDetails?.story_type ??
    storyType?.type ??
    roleBasedStoryConfig?.allowedStoryType?.[0]?.value ??
    STORY_TYPE.REGULAR.value

  const [selectedStoryType, setSelectedStoryType] = useState(inititalStoryTypeState)

  const [addStoryType, setAddStoryType] = useState()
  const [errorMsg, setErrorMsg] = useState()

  const [selectedStateAndCity, setSelectedStateAndCity] = useState({
    state: localFormValues?.state ?? writePageFormDetails?.state ?? '',
    city: localFormValues?.city ?? writePageFormDetails?.city ?? ''
  })

  const [pickedStories, setPickedStories] = useState(getInitialPickedStories())

  const [showBackDate, setShowBackDate] = useState(false)
  const [confirmBackDate, setConfirmBackDate] = useState(false)

  // Live blog and deep focus description
  const [descriptionDetails, setDescriptionDetails] = useState(getLatestDescriptionState())
  const [selectedDescriptionDetails, setSelectedDescriptionDetails] = useState()
  const [descriptionType, setDescriptionType] = useState(false)

  // Deep focus media list
  const [mediaItemsModalVisibility, setMediaItemsModalVisibility] = useState(false)
  const [mediaItems, setMediaItems] = useState(isNonEmptyArray(localFormValues?.deep_focus?.media_items) ? localFormValues?.deep_focus?.media_items : writePageFormDetails?.deep_focus?.media_items ?? [])
  const [selectedMediaItem, setSelectedMediaItem] = useState() //For Deep focus story
  const [imageGalleryModalType, setImageGalleryModalType] = useState(false)
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0)
  const [storyGalleries, setStoryGalleries] = useState(getNormalizedGalleries(writePageFormDetails?.galleries ?? []))

  const [pickedGalleryMedia, setPickedGalleryMedia] = useState({
    images: getNormalizedGalleries(writePageFormDetails?.galleries ?? [])?.[0]?.images ?? []
  })

  const [assignStoryModalVisibility, setAssignStoryModalVisibility] = useState()
  const [action, setAction] = useState()

  const [selectedAssigneeInfo, setSelectedAssigneeInfo] = useState({
    id: writePageFormDetails?.assigned_to || null,
    comment: writePageFormDetails?.assigned_comment || null
  })

  const [assignAction, setAssignAction] = useState(
    writePageFormDetails?.status === STORY_STATUS.PUBLISH
      ? storyAssignActions().UPDATE.value
      : storyAssignActions().WRITING.value
  )

  // Playlist
  const [playlistResponse, setPlaylistResponse] = useState()

  // Extra Tags (SEO Footer)
  const [extraTags, setExtraTags] = useState(getExtraTags())
  const [extraTagsModalVisibility, setExtraTagsModalVisibility] = useState(false)
  const [selectedExtraTag, setSelectedExtraTag] = useState()

  const [writingPageConfig, setWritingPageConfig] = useState(
    getInitialState().get(selectedStoryType)?.(saveMode, writePageFormDetails?.status, newsType?.value, role, language?.[0], writePageFormDetails, categoryObject)
      ?.writingPage
  )

  // ** Variables
  const defaultValues = {

    // Campaign Seciton
    isExternal: writePageFormDetails?.isExternal ?? false,
    externalURL: writePageFormDetails?.externalURL ?? '',
    expiry: writePageFormDetails?.expiry ? new Date(writePageFormDetails?.expiry) : null,
    isSponsored: writePageFormDetails?.isSponsored ?? false,

    categoryL1: writePageFormDetails?.category_id ?? null,
    categoryL2: writePageFormDetails?.subcategory_id ?? null,
    categoryL3: writePageFormDetails?.l3_category_id ?? null,
    categoryL4: writePageFormDetails?.l4_category_id ?? null,
    storyType: writePageFormDetails?.story_type ?? inititalStoryTypeState ?? null,
    newsType: writePageFormDetails?.news_type ?? newsType?.value ?? '',
    author: getDefaultSelectedAuthor(writePageFormDetails?.story_type, writePageFormDetails?.source, language[0], localFormValues?.author ?? writePageFormDetails?.author, userListResponse),
    assignee: writePageFormDetails?.assignTo ?? null,
    editor: writePageFormDetails?.edited ?? null,
    reporter: writePageFormDetails?.reported ?? null,
    description: writePageFormDetails?.description ?? '',
    live_blog_headline: writePageFormDetails?.live_blog_headline ?? '',
    live_blog_conclusion: writePageFormDetails?.live_blog_conclusion ?? '',
    keywords: writePageFormDetails?.keywords?.split(',')?.filter(eachItem => eachItem) ?? [],
    prefix: writePageFormDetails?.prefix ?? null,
    longHeadline: writePageFormDetails?.long_heading ?? '',
    midHeadline: writePageFormDetails?.mid_heading ?? '',
    shortHeadline: writePageFormDetails?.small_heading ?? '',
    slug: writePageFormDetails?.slug ?? '',
    publishDateTime: getPublishDateTime(),
    updatedDateTime: getUpdatedDateTime(),
    summary: writePageFormDetails?.summary ?? '',
    storyRedirect: writePageFormDetails?.redirect_url ?? '',
    statusCode: Object.values(HTTP_STATUS_CODE).find(eachCode => eachCode?.value == writePageFormDetails?.status_code)?.value?.toString() ?? null,
    metaTitle: writePageFormDetails?.meta_title ?? '',
    metaKeywords: writePageFormDetails?.meta_keyword?.split(',')?.filter(eachItem => eachItem) ?? [],
    metaDescription: writePageFormDetails?.meta_description ?? '',
    multiSelectTagManager: writePageFormDetails?.tags ?? [],
    socialHashtags: writePageFormDetails?.socialHashtags ?? [],
    state: writePageFormDetails?.state ?? null,
    city: writePageFormDetails?.city ?? null,
    sticker: writePageFormDetails?.sticker ?? null,
    disclaimer: writePageFormDetails?.disclaimer ?? null,
    extraTags: writePageFormDetails?.extra_added_tags ?? [],
    customCanonicalUrl: writePageFormDetails?.customCanonicalUrl ?? '',
    alternateUrl: writePageFormDetails?.alternateUrl ?? '',
    in_shorts: writePageFormDetails?.in_shorts ?? [],

    aiSummary: getAiSummaryPoints(),

    questionnaireTitle: writePageFormDetails?.questionnaire?.title ?? '',
    questionnaireAdditionalText: writePageFormDetails?.questionnaire?.additional_text ?? '',

    must_watch_type: writePageFormDetails?.must_watch_type ?? MUST_WATCH_TYPE.VIDEO_STORY,
    must_watch_youtube_embed: mustWatchVideoType === MUST_WATCH_TYPE.YOUTUBE_EMBED ? writePageFormDetails?.must_watch : '',

    showVideoDetailsPageOnTv: writePageFormDetails?.showVideoDetailsPageOnTv,

    // Playlist
    playlist: writePageFormDetails?.playlist ?? [],

    // Debates form fields
    poll: writePageFormDetails?.poll_id ?? null,
    personality: writePageFormDetails?.participant ?? [],
    participants: writePageFormDetails?.participants ?? [],
    showTime: writePageFormDetails?.show_time ? new Date(writePageFormDetails?.show_time) : null,
    debateType: writePageFormDetails?.debate_type ?? null,
    hashTag: writePageFormDetails?.hashtag ?? null,

    // Shows
    showType: writePageFormDetails?.show_type ?? null,
    contentType: writePageFormDetails?.content_type ?? STORY_CONTENT_TYPE.ARTICLE.value,

    // Quote for Opinion types of story
    opinionQuote: writePageFormDetails?.opinion_quote ?? null,
  }

  const columns = [
    { field: 'keyword', headerName: 'Keyword', flex: 1 },
    { field: 'difficulty', headerName: 'Difficulty', flex: 1 },
    { field: 'weight', headerName: 'Weight', flex: 1 },
  ];

  const rows = keywordSuggestions?.matchKeywords?.map((eachSuggestion, index) => ({
    id: index,
    keyword: eachSuggestion?.keyword || 'NA',
    difficulty: eachSuggestion?.difficulty || 'NA',
    weight: eachSuggestion?.weight || 'NA',
  })) || [];

  const statusCodeList = Object.keys(HTTP_STATUS_CODE)?.filter(key => HTTP_STATUS_CODE?.[key]?.visibleInStory).map((key) => ({
    label: `${HTTP_STATUS_CODE[key].value} - ${HTTP_STATUS_CODE[key].display}`,
    value: HTTP_STATUS_CODE[key].value?.toString(),
  }))

  // ** Methods
  function normalizeGalleryImage(eachImage, index = 0) {
    const baseImage = eachImage?.image ?? eachImage

    const filePath =
      eachImage?.filePath ??
      baseImage?.filePath ??
      eachImage?.versions?.file?.filePath ??
      eachImage?.versions?.['16_9']?.filePath ??
      ''

    const fileName = eachImage?.fileName ?? baseImage?.fileName ?? filePath?.split('/')?.pop() ?? `image-${index + 1}.jpg`

    return {
      id: eachImage?.id ?? eachImage?._id ?? `image-${index + 1}`,
      fileName,
      filePath,
      title: eachImage?.title ?? baseImage?.title ?? '',
      alt: eachImage?.alt ?? baseImage?.alt ?? '',
      caption: eachImage?.caption ?? baseImage?.caption ?? '',
      source:
        eachImage?.source ||
        baseImage?.source ||
        eachImage?.caption ||
        baseImage?.caption ||
        eachImage?.title ||
        baseImage?.title ||
        ''
    }
  }

  function getNormalizedGalleries(galleries = []) {
    return galleries
      ?.slice(0, MAX_GALLERIES)
      ?.map((gallery, index) => ({
        id: gallery?.id ?? `gallery-${index + 1}`,
        name: gallery?.name ?? `Gallery ${index + 1}`,
        images: (gallery?.images ?? [])?.slice(0, MAX_IMAGES_PER_GALLERY)?.map((image, imageIndex) => normalizeGalleryImage(image, imageIndex))
      })) ?? []
  }

  function getGalleryImages(galleryIndex) {
    return storyGalleries?.[galleryIndex]?.images ?? []
  }

  function upsertGallery(galleryIndex, images = []) {
    const normalizedImages = images?.slice(0, MAX_IMAGES_PER_GALLERY)?.map((image, imageIndex) => normalizeGalleryImage(image, imageIndex)) ?? []

    setStoryGalleries(prevState => {
      const normalizedState = getNormalizedGalleries(prevState)
      const updatedGalleries = [...normalizedState]

      if (normalizedImages?.length) {
        updatedGalleries[galleryIndex] = {
          id: updatedGalleries?.[galleryIndex]?.id ?? `gallery-${galleryIndex + 1}`,
          name: updatedGalleries?.[galleryIndex]?.name ?? `Gallery ${galleryIndex + 1}`,
          images: normalizedImages
        }
      } else {
        updatedGalleries.splice(galleryIndex, 1)
      }

      return getNormalizedGalleries(updatedGalleries)
    })
  }

  function getLatestDescriptionState() {
    if (writePageFormDetails?.story_type === STORY_TYPE.LIVE_BLOG.value) {
      return writePageFormDetails?.live_blog_texts
    } else if (writePageFormDetails?.story_type === STORY_TYPE.DEEP_FOCUS.value) {
      return writePageFormDetails?.deep_focus?.content ?? []
    } else {
      return []
    }
  }

  function getAiSummaryPoints() {
    return isNonEmptyArray(writePageFormDetails?.ai_summary) ? writePageFormDetails?.ai_summary?.map((eachItem) => ({
      id: uuidKey(),
      point: eachItem?.point || ''
    })) : []
  }

  function getExtraTags() {
    return localFormValues?.extraTags ?? writePageFormDetails?.extra_added_tags ?? []
  }

  function getInitialPickedStories() {
    return {
      recommended: {
        selected: localFormValues?.recommended_story ?? writePageFormDetails?.recommended_story_details ?? [],
        unselected: []
      },
      interlink: {
        selected: localFormValues?.interlinks_story ?? writePageFormDetails?.interlinks_story_details ?? [],
        unselected: []
      },
      also_read_story: {
        selected: localFormValues?.also_read_story ?? writePageFormDetails?.also_read_story_details ?? [],
        unselected: []
      }
    }
  }

  function getPublishDateTime() {
    if (writePageFormDetails?.status === STORY_STATUS.PUBLISH) {
      return new Date(writePageFormDetails?.publish_at)
    } else {
      return new Date()
    }
  }

  function getUpdatedDateTime() {
    if (writePageFormDetails?.updatedAt) {
      return new Date(writePageFormDetails?.updatedAt)
    } else {
      return new Date()
    }
  }


  function getDisclamers() {
    const responseHandler = {
      onResponseSuccess(response) {
        setDisclaimers(response?.data)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(GET_DISCLAIMER(), responseHandler)
  }

  function getPlaylist() {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setPlaylistResponse(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    getApiCall(GET_PLAYLIST(), responseHandler)
  }

  function getDescriptionRequestBody() {
    if (selectedStoryType === STORY_TYPE.GALLERY.value) {
      return
    } else if (selectedStoryType === STORY_TYPE.LIVE_BLOG.value) {
      return { live_blog_texts: descriptionDetails } //descriptionDetails -> {header: '', text: '', pin: '', position: ''}
    } else if (selectedStoryType === STORY_TYPE.DEEP_FOCUS.value) {
      return { deep_focus: { content: descriptionDetails, media_items: mediaItems } } //descriptionDetails -> {header: '', text: '', pin: '', position: ''}
    } else {
      return { description: editorDescription }
    }
  }

  function getDescriptionRequestBodyForAiSummary() {
    if (selectedStoryType === STORY_TYPE.GALLERY.value) {
      return ''
    } else if ((selectedStoryType === STORY_TYPE.DEEP_FOCUS.value) || (selectedStoryType === STORY_TYPE.LIVE_BLOG.value)) {
      return descriptionDetails?.reduce((description, eachItem) => description += eachItem.text, '')
    } else {
      return editorDescription
    }
  }

  function getDebatesOrShowsRequestBody(formData) {
    const reqBody = {
      show_time: formData.showTime,
      participant: formData.personality, //Confusing, will remove this in future.
      participants: formData.participants,
      poll_id: formData.poll
    }

    if (selectedStoryType === STORY_TYPE.DEBATE.value) {
      return {
        ...reqBody,
        ...{ debate_type: formData.debateType, hashtag: formData.hashTag, is_live_debate: true }
      }
    } else if (selectedStoryType === STORY_TYPE.SHOW.value) {
      return { ...reqBody, ...{ show_type: formData.showType } }
    }
  }

  function getSelectedStories(selectedStoriesInfo) {
    return selectedStoriesInfo?.map(eachStory => eachStory?.id)
  }

  // ************************************************** AI SUMMARY START **************************************************

  const onAiSummaryDetailDelete = removeIndex => {
    setAiSummaryDetails(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  const onAiSummaryDetailEdit = editIndex => {
    setMode(SAVE_MODE.UPDATE)
    setAiSummaryModalVisibility(true)
    setSelectedAiSummary({ ...aiSummaryDetails?.find((_, index) => index === editIndex) })
  }

  const onAiSummaryModalClose = () => {
    setMode(undefined)
    setSelectedAiSummary(undefined)
    setAiSummaryModalVisibility(false)
  }

  const onDragEndAiSummaryList = ({ destination, source }) => {
    // dropped outside the list
    if (!destination) return

    const updatedAiSummaryList = reorder(aiSummaryDetails, source.index, destination.index)

    setAiSummaryDetails(updatedAiSummaryList)
  }

  const performGenerateAiSummary = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false);

        const updatedResponse = Array.isArray(response)
          ? response.map((eachItem) => ({
            id: uuidKey(),
            point: eachItem?.point ?? ''
          }))
          : [];

        setTempEditorDescription(editorDescription)
        setAiSummaryDetails(updatedResponse);
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    postApiCall(GENERATE_AI_SUMMARY, { text: getDescriptionRequestBodyForAiSummary(), lang: language?.[0] }, responseHandler, {
      authorization: false
    })
  }

  // ************************************************** AI SUMMARY END **************************************************

  // ************************************************** INSHORT START **************************************************
  const onInshortDetailDelete = removeIndex => {
    setInshortDetails(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  const onInshortDetailEdit = editInshortIndex => {
    setMode(SAVE_MODE.UPDATE)
    setInshortModalVisibility(true)
    setSelectedInshort({ ...inshortDetails?.find((_, index) => index === editInshortIndex) })
  }

  const onInshortModalClose = () => {
    setMode(undefined)
    setSelectedInshort(undefined)
    setInshortModalVisibility(false)
  }

  const onDragEndInshortList = ({ destination, source }) => {
    // dropped outside the list
    if (!destination) return

    const updatedInshortList = reorder(inshortDetails, source.index, destination.index)

    setInshortDetails(updatedInshortList)
  }

  // ************************************************** INSHORT END **************************************************

  // ************************************************** QUESTIONNAIRE FAQ START **************************************************
  const onQuestionnaireFaqDelete = removeIndex => {
    setQuestionnaireFaqDetails(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  const onQuestionnaireFaqEdit = editInshortIndex => {
    setMode(SAVE_MODE.UPDATE)
    setQuestionnaireFaqModalVisibility(true)
    setSelectedQuestionnaireFaq({ ...questionnaireFaqDetails?.find((_, index) => index === editInshortIndex) })
  }

  const onQuestionnaireFaqModalClose = () => {
    setMode(undefined)
    setSelectedQuestionnaireFaq(undefined)
    setQuestionnaireFaqModalVisibility(false)
  }

  const onDragEndQuestionnaireFaqList = ({ destination, source }) => {
    // dropped outside the list
    if (!destination) return

    const updatedQuestionnaireFaqList = reorder(questionnaireFaqDetails, source.index, destination.index)

    setQuestionnaireFaqDetails(updatedQuestionnaireFaqList)
  }

  // ************************************************** QUESTIONNAIRE FAQ END **************************************************

  // ************************************************** EXTRA TAG START **************************************************
  const onExtraTagsModalOpen = () => {
    setExtraTagsModalVisibility(true)
    setMode(SAVE_MODE.CREATE)
  }

  const onExtraTagsModalClose = () => {
    setExtraTagsModalVisibility(false)
    setMode(undefined)
    setSelectedExtraTag(null)
  }

  const onExtraTagEdit = editExtraTagIndex => {
    setMode(SAVE_MODE.UPDATE)
    setSelectedExtraTag({ ...extraTags?.find((_, index) => index === editExtraTagIndex) })
    setExtraTagsModalVisibility(true)
  }

  const onExtraTagDelete = removeIndex => {
    setExtraTags(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  const onExtraTagsDragEnd = ({ destination, source }) => {
    // dropped outside the list
    if (!destination) return

    const updatedList = reorder(extraTags, source.index, destination.index)

    setExtraTags(updatedList)
  }

  // ************************************************** EXTRA TAG END **************************************************

  // ************************************************** DEEP FOCUS & LIVE BLOG - DESCRIPTION START **************************************************
  function onDescripitionModalOpen() {
    setMode(SAVE_MODE.CREATE)
    setDescriptionType(selectedStoryType)
  }

  function onDescriptionDetailsDelete(removeIndex) {
    setDescriptionDetails(prevValue => prevValue.filter((_, index) => index !== removeIndex))
  }

  function onDescriptionDetailsEdit(editDescriptionIndex) {
    setMode(SAVE_MODE.UPDATE)
    setSelectedDescriptionDetails({ ...descriptionDetails?.find((_, index) => index === editDescriptionIndex) })

    setDescriptionType(selectedStoryType)
  }

  function onDescriptionDetailUpdate(key, value, descriptionDetail) {
    const updatedDescription = {
      ...descriptionDetail,
      [key]: value
    }

    const updatedDescriptionDetails = descriptionDetails?.map(eachDescription =>
      (eachDescription?._id ?? eachDescription?.id) === (updatedDescription?._id ?? updatedDescription?.id)
        ? updatedDescription
        : key === 'pin'
          ? { ...eachDescription, pin: false }
          : eachDescription
    )

    setDescriptionDetails(updatedDescriptionDetails)
  }

  function onDescripitionModalClose() {
    setMode(undefined)
    setDescriptionType(false)
  }

  function onDragEnd({ destination, source }) {
    // dropped outside the list
    if (!destination) return

    const updatedDescriptionList = reorder(descriptionDetails, source.index, destination.index)

    setDescriptionDetails(updatedDescriptionList)
  }

  // ************************************************** DEEP FOCUS & LIVE BLOG - DESCRIPTION END **************************************************

  // ************************************************** DEEP FOCUS - MEDIA ITEMS START **************************************************
  const onMediaItemsModalOpen = () => {
    setMode(SAVE_MODE.CREATE)
    setMediaItemsModalVisibility(true)
  }

  const onMediaItemEdit = editID => {
    setMode(SAVE_MODE.UPDATE)
    setMediaItemsModalVisibility(true)
    setSelectedMediaItem({ ...mediaItems.find(eachItem => eachItem?.id === editID) })
  }

  const onMediaItemDelete = removeID => {
    setMediaItems(prevValue => prevValue.filter(eachItem => eachItem?.id !== removeID))
  }

  const onMediaItemsModalClose = () => {
    setMode(undefined)
    setSelectedMediaItem(undefined)
    setMediaItemsModalVisibility(false)
  }

  // ************************************************ DEEP FOCUS - MEDIA ITEMS END ************************************************

  // ************************************************** LINKED STORIES START **************************************************
  const pickedStoriesModalHandler = newPinnedStories => {
    setPickedStories(prevState => ({
      ...prevState,
      [addStoryType?.key]: {
        selected: [...(prevState ?? [])?.[addStoryType?.key]?.selected, ...(newPinnedStories ?? [])],
        unselected: []
      }
    }))
    setAddStoryType(undefined)
  }

  const removeFromLinkedStories = (removedLinkedStoryInfo, linkedStoryType) => {
    const updatedPinnedStories = pickedStories?.[linkedStoryType?.key]?.selected.filter(
      eachSelectedStory => eachSelectedStory?.id !== removedLinkedStoryInfo?.id
    )

    setPickedStories(prevState => ({
      ...prevState,
      [linkedStoryType?.key]: {
        selected: updatedPinnedStories,
        unselected: []
      },
    }))
  }

  const onAddStoryModalClose = () => {
    setAddStoryType(undefined)
  }

  // ************************************************** LINKED STORIES END **************************************************

  // ************************************************** MUST WATCH VIDEO START **************************************************
  function onMustWatchVideoModalClose() {
    setOpenPinStoryModal(false)
  }

  function onMustWatchVideoModalUpload(pickedVideoStory) {
    setMustWatchVideoDetails(pickedVideoStory ?? '')
    setOpenPinStoryModal(false)
  }

  function removeMustWatchVideo(removeVideoStory) {
    setMustWatchVideoDetails(prevState => {
      return prevState?.filter(eachVideo => eachVideo?.id !== removeVideoStory?.id)
    })
  }

  function onImageGalleryModalClose() {
    setImageGalleryModalType(false)
  }

  function onImageGalleryModalOpen(galleryIndex) {
    setActiveGalleryIndex(galleryIndex)
    setPickedGalleryMedia({ images: getGalleryImages(galleryIndex) })
    setImageGalleryModalType(MediaModalModeType.IMAGES)
  }

  function onImageGalleryUpload(_, pickedMedia) {
    const galleryImages = pickedMedia?.images ?? []

    if (galleryImages?.length > MAX_IMAGES_PER_GALLERY) {
      toast.error(`Each gallery can have at most ${MAX_IMAGES_PER_GALLERY} images.`, { position: 'top-center' })

      return
    }

    const normalizedImages = galleryImages?.map((image, index) => normalizeGalleryImage(image, index)) ?? []

    setPickedGalleryMedia({ images: normalizedImages })
    upsertGallery(activeGalleryIndex, normalizedImages)
    setImageGalleryModalType(false)
  }

  function removeFromImageGallery(galleryIndex, removedImageInfo) {
    const updatedGallery = getGalleryImages(galleryIndex)?.filter(eachImage => {
        const currentImageId = eachImage?.id ?? eachImage?._id ?? eachImage?.filePath
        const removedImageId = removedImageInfo?.id ?? removedImageInfo?._id ?? removedImageInfo?.filePath

        return currentImageId !== removedImageId
      })

    if (galleryIndex === activeGalleryIndex) {
      setPickedGalleryMedia({ images: updatedGallery ?? [] })
    }

    upsertGallery(galleryIndex, updatedGallery)
  }

  function reorderImageGallery(galleryIndex, startIndex, endIndex) {
    if (startIndex === endIndex || startIndex < 0 || endIndex < 0) {
      return
    }

    const currentGalleryImages = [...(getGalleryImages(galleryIndex) ?? [])]
    const [movedImage] = currentGalleryImages.splice(startIndex, 1)

    if (!movedImage) {
      return
    }

    currentGalleryImages.splice(endIndex, 0, movedImage)

    if (galleryIndex === activeGalleryIndex) {
      setPickedGalleryMedia({ images: currentGalleryImages })
    }

    upsertGallery(galleryIndex, currentGalleryImages)
  }

  // ************************************************** MUST WATCH VIDEO END **************************************************

  // ************************************************** SEO START **************************************************
  async function getRelatedKeywords(storyId, keywords, country, recheck = false) {

    setKeywordLoading(true);

    const responseHandler = {
      onResponseSuccess(response) {
        setKeywordSuggestions(response?.data);
        setKeywordLoading(false);
      },
      onResponseFailed() {
        setKeywordLoading(false);
      },
      onResponseError() {
        setKeywordLoading(false);
      }
    };
    await getApiCall(GET_RELATED_KEYWORD(storyId, keywords, country, recheck), responseHandler);
  };

  function calculateKeywordDensities(bodyCopyText = '', keywords = []) {
    const lowercaseBodyCopyText = bodyCopyText.toLowerCase()

    const keywordDensities = {}

    if (isNonEmptyArray(keywords)) {
      keywords?.forEach(keyword => {
        const lowercaseKeyword = removeSpecialChars(keyword?.toLowerCase())
        const escapedKeyword = escapeRegExp(lowercaseKeyword);

        // Use regular expression   to find all occurrences of the keyword in the text
        const keywordMatches = lowercaseBodyCopyText.match(new RegExp(escapedKeyword, 'g')) || []
        const noOfWordsInKeyword = parseInt(getWordAndCharaterCount(escapedKeyword.toLowerCase())?.word)
        const totalWords = parseInt(getWordAndCharaterCount(filterDescription(bodyCopyText))?.word)

        // Calculate keyword density
        const subtract1FromKeywordWords = noOfWordsInKeyword - 1

        const matchedKeywordsCountTimesSubtract1 = keywordMatches?.length * subtract1FromKeywordWords

        const totalWordsSubtractFromMatchedCountTimesSubtract1 = totalWords - matchedKeywordsCountTimesSubtract1

        const matchedKeywordCountDivideByTotalWordsSubtract =
          keywordMatches?.length / totalWordsSubtractFromMatchedCountTimesSubtract1

        const keywordDensity = matchedKeywordCountDivideByTotalWordsSubtract * 100

        keywordDensities[keyword] = {
          density: !isNaN(keywordDensity) ? keywordDensity?.toFixed(2) : 0,
          count: keywordMatches?.length
        }
      })
    }

    return keywordDensities
  }

  // ************************************************** SEO END **************************************************

  // ************************************************** PAYLOAD GENERATION START **************************************************
  const validateFields = formData => {

    setAiSummaryModal(false)

    if (writingPageConfig?.descriptionOnModal?.visibility && !(descriptionDetails?.length >= 1)) {
      setErrorMsg('Story body cannot be empty. Add at least one section to the story body')

      return false //Field is not valid
    }

    if (
      writingPageConfig?.recommendedStory?.visibility &&
      pickedStories?.recommended?.selected?.length < writingPageConfig?.recommendedStory?.rules?.minLength?.value
    ) {
      setErrorMsg(writingPageConfig?.recommendedStory?.rules?.minLength?.message)

      return false //Field is not valid
    }

    if (writingPageConfig?.questionnaire?.visibility && questionnaireFaqDetails?.length < writingPageConfig?.questionnaire?.faq?.rules?.minLength?.value) {
      setErrorMsg(writingPageConfig?.questionnaire?.faq?.rules?.minLength?.message)

      return false
    }


    if (writingPageConfig?.questionnaire?.visibility && questionnaireFaqDetails?.length > writingPageConfig?.questionnaire?.faq?.rules?.maxLength?.value) {
      setErrorMsg(writingPageConfig?.questionnaire?.faq?.rules?.maxLength?.message)

      return false
    }

    // TODO Make it optional for now
    // if (
    //   writingPageConfig?.interLinkStory?.visibility &&
    //   pickedStories?.interlink?.selected?.length < writingPageConfig?.interLinkStory?.rules?.minLength?.value
    // ) {
    //   setErrorMsg(writingPageConfig?.interLinkStory?.rules?.minLength?.message)

    //   return false //Field is not valid
    // }

    // Always keep his check at the end
    if (writingPageConfig?.aiSummary?.visibility && aiSummaryDetails?.length < writingPageConfig?.aiSummary?.rules?.minLength?.value) {
      setAiSummaryModal(true)

      // setErrorMsg(writingPageConfig?.aiSummary?.rules?.minLength?.message)
      return false
    }

    return true
  }

  async function generateRequestBody(formData) {
    function getWordCount() {
      if (formData?.description) {
        return parseInt(getWordAndCharaterCount(filterDescription(formData?.description))?.word)
      } else if (isNonEmptyArray(descriptionDetails)) {
        return descriptionDetails?.reduce((totalWordCount, currectValue) => {
          totalWordCount += parseInt(getWordAndCharaterCount(filterDescription(currectValue?.text))?.word) || 0

          return totalWordCount
        }, 0)
      }

      return 0
    }

    async function getImageVersions() {
      let imageVersions
      if (writePageFormDetails?.agencyImageUrl) {
        await handleAgencyNewsMedia(writePageFormDetails?.agencyImageUrl, writePageFormDetails?.small_heading)
          .then(res => {
            imageVersions = res
          })
          .catch(err => {
            if (err?.response?.data?.errors) {
              const { data } = err.response
              toast.error(`${data.errors[0]}`, { position: 'top-center' })
            }
            setLoading(false)
          })
      }

      if (imageVersions?.versions) {
        if (imageVersions?.versions) {
          imageVersions = {
            ...imageVersions,
            alt: writePageFormDetails.small_heading,
            caption: writePageFormDetails.small_heading,
            source: writePageFormDetails.small_heading,
            title: writePageFormDetails.small_heading,
          }

          imageVersions.versions = Object.keys(imageVersions?.versions).reduce((acc, key) => {
            acc[key] = {
              ...imageVersions.versions[key], // Preserve existing properties
              alt: writePageFormDetails.small_heading ?? '',
              caption: writePageFormDetails.small_heading ?? '',
              title: writePageFormDetails.small_heading ?? '',
              source: writePageFormDetails.small_heading ?? ''
            };

            return acc;
          }, {});

        }
      }

      return imageVersions
    }

    function generateLiveBLogSlug(slug) {
      if (slug.endsWith('-live-news')) {
        return slug
      } else {
        return `${slug}-live-news`
      }
    }

    function getMustWatchDetails() {
      if (mustWatchVideoType === MUST_WATCH_TYPE.VIDEO_STORY) {
        return mustWatchVideoDetails?.[0]?.id
      } else if (mustWatchVideoType === MUST_WATCH_TYPE.YOUTUBE_EMBED) {
        return formData?.must_watch_youtube_embed
      }
    }

    let request = {
      ...writePageFormDetails,
      ...{
        lang: language,
        story_type: formData.storyType,

        // Campaign
        isExternal: formData?.isExternal,
        externalURL: formData?.externalURL,
        expiry: formData?.expiry,

        // Headlines
        long_heading: formData.longHeadline,
        mid_heading: formData.midHeadline,
        small_heading: formData.shortHeadline,

        // Categories
        category_id: formData.categoryL1,
        subcategory_id: formData.categoryL2,
        l3_category_id: formData.categoryL3,
        l4_category_id: formData.categoryL4,
        l5_category_id: formData.categoryL5,
        l6_category_id: formData.categoryL6,

        news_type: formData.newsType,
        word_count: getWordCount(),

        showVideoDetailsPageOnTv: formData?.showVideoDetailsPageOnTv,

        // Linked stories
        recommended_story: getSelectedStories(pickedStories?.recommended?.selected),
        interlinks_story: getSelectedStories(pickedStories.interlink?.selected),
        also_read_story: getSelectedStories(pickedStories.also_read_story?.selected),

        keywords: formData.keywords?.join(','),
        prefix: formData.prefix,
        slug: selectedStoryType === STORY_TYPE.LIVE_BLOG.value ? generateLiveBLogSlug(formData.slug) : formData.slug,
        summary: formData.summary,
        short_description: formData.longHeadline,
        state: formData.state,
        city: formData.city,
        redirect_url: formData.storyRedirect,
        status_code: formData?.statusCode,
        tags: formData.multiSelectTagManager,
        socialHashtags: formData.socialHashtags,
        views: 0,
        sticker: formData.sticker,
        disclaimer: formData.disclaimer,
        meta_title: formData.metaTitle,
        meta_keyword: formData.metaKeywords?.join(','),
        meta_description: formData.metaDescription,
        source: writePageFormDetails?.source ?? 'SELF',
        author: formData.author,
        edited: formData.editor,
        reported: formData.reporter,
        story_assignment_id: writePageFormDetails?.story_assignment_id ?? null,
        ...getDescriptionRequestBody(),
        ...getDebatesOrShowsRequestBody(formData),
        live_blog_headline: formData.live_blog_headline ?? '',
        live_blog_conclusion: formData.live_blog_conclusion ?? '',
        extra_added_tags: extraTags,

        content_type: formData.contentType,

        playlist: formData?.playlist,

        ai_summary: aiSummaryDetails,
        in_shorts: inshortDetails,

        questionnaire: {
          title: formData?.questionnaireTitle ?? '',

          // description: formData?.questionnaireDescription ?? '',
          faq: questionnaireFaqDetails,
          additional_text: formData?.questionnaireAdditionalText ?? ''
        },

        // Assignee
        assigned_to: selectedAssigneeInfo?.id ?? null,
        assigned_comment: selectedAssigneeInfo?.comment ?? null,

        // Opinion quote field
        opinion_quote: formData?.opinionQuote,

        // Agency Banner Image versions
        images: writePageFormDetails?.images ?? (await getImageVersions()),
        galleries: getNormalizedGalleries(storyGalleries),

        customCanonicalUrl: formData.customCanonicalUrl,
        alternateUrl: formData.alternateUrl,

        isSponsored: formData?.isSponsored,

        must_watch_type: formData?.must_watch_type,
        must_watch: getMustWatchDetails(),
      }
    }

    // Delete unwanted properties
    delete request.publish_at;

    return request
  }

  const updateStoryDetailsAndContinue = async formData => {
    if (!validateFields(formData)) {
      return
    }
    setLoading(true)
    const requestBody = await generateRequestBody(formData)

    const responseHandler = {
      onResponseSuccess(response) {
        setWritePageFormDetails({ ...response.data })
        setPage(STORY_WRITING_PAGE.SECOND.index)

        setLoading(false)
        removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, response?.data))

        router.push(
          {
            pathname: router.pathname,
            query: { ...router.query, step: STORY_WRITING_PAGE.SECOND.index + 1 },
          },
          undefined,
          { shallow: true }
        );
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    saveWritingStory({
      endpoint: writePageFormDetails?._id
        ? UPSERT_DRAFT_STORY(STORY_ACTION.NEXT.value, writePageFormDetails?._id)
        : UPSERT_DRAFT_STORY(),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading
    })
  }

  const updatePublishedOrUpdatedDatetime = (requestBody = {}) => {
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, writePageFormDetails?._id, true),
      requestBody: requestBody,
      setLoading: setLoading,
      customSaveMode: SAVE_MODE.UPDATE,
      shouldRedirect: false
    })
  }

  // ************************************************** PAYLOAD GENERATION END **************************************************

  // ************************************************** AUTO SAVE START **************************************************
  const performAutoSave = async () => {
    if (role !== USER_ROLE.ADMIN.key) {
      const requestBody = await generateRequestBody(getValues())

      const responseHandler = {
        onResponseSuccess(response) {
          // toast.success('Auto Saved', {
          //   position: 'top-center'
          // })
        },
        onResponseFailed() { },
        onResponseError() { }
      }

      saveWritingStory({
        endpoint: writePageFormDetails?._id
          ? UPSERT_DRAFT_STORY(STORY_ACTION.AUTOSAVE.value, writePageFormDetails?._id)
          : UPSERT_DRAFT_STORY(),
        requestBody: requestBody,
        customResponseHandler: responseHandler
      })
    }
  }

  const getStoryFormFieldsObject = () => {
    return {
      _id: writePageFormDetails?._id,
      story_type: writePageFormDetails?.story_type,
      updatedAt: writePageFormDetails?.updatedAt,
      story_assignment_id: writePageFormDetails?.story_assignment_id,
      ...getValues(),
      ...getDescriptionRequestBody(),
      ...{
        recommended_story: pickedStories?.recommended?.selected,
        interlinks_story: pickedStories.interlink?.selected,
        also_read_story: pickedStories.also_read_story?.selected,
      },
      in_shorts: inshortDetails,
      questionnaireFaqDetails: questionnaireFaqDetails,
      ai_summary: aiSummaryDetails,
      tempDescription: isNonEmptyArray(writePageFormDetails?.ai_summary) ? editorDescription : tempEditorDescription,
      extraTags: extraTags,
      must_watch_details: mustWatchVideoDetails?.[0] ?? null,
    }
  }

  const checkFormChanges = () => {
    if (isNonEmptyObject(writePageFormDetails)) {
      const formValues = getStoryFormFieldsObject()
      const formKeys = Object.keys(formValues);

      const fieldMap = {
        isExternal: 'isExternal',
        externalURL: 'externalURL',
        expiry: 'expiry',
        categoryL1: 'category_id',
        categoryL2: 'subcategory_id',
        categoryL3: 'l3_category_id',
        categoryL4: 'l4_category_id',
        storyType: 'story_type',
        newsType: 'news_type',
        author: 'author',
        assignee: 'assignTo',
        editor: 'edited',
        reporter: 'reported',
        description: 'description',
        keywords: 'keywords',
        prefix: 'prefix',
        longHeadline: 'long_heading',
        midHeadline: 'mid_heading',
        shortHeadline: 'small_heading',
        slug: 'slug',
        publishDateTime: 'publish_at',
        updatedDateTime: 'updatedAt',
        summary: 'summary',
        storyRedirect: 'redirect_url',
        statusCode: 'status_code',
        metaTitle: 'meta_title',
        metaKeywords: 'meta_keyword',
        metaDescription: 'meta_description',
        multiSelectTagManager: 'tags',
        socialHashtags: 'socialHashtags',
        state: 'state',
        city: 'city',
        sticker: 'sticker',
        disclaimer: 'disclaimer',
        playlist: 'playlist',
        poll: 'poll_id',
        personality: 'participant',
        participants: 'participants',
        showTime: 'show_time',
        debateType: 'debate_type',
        hashTag: 'hashtag',
        showType: 'show_type',
        contentType: 'content_type',
        opinionQuote: 'opinion_quote',
        showVideoDetailsPageOnTv: 'showVideoDetailsPageOnTv',
        extraTags: 'extra_added_tags',
        in_shorts: 'in_shorts'
      };

      const normalizeValue = (value) => {
        if ((value === null || value === undefined || value === false)) {
          return '';
        } else if (typeof value === 'object' && !Array.isArray(value)) {
          return JSON.stringify(value);
        }

        return value;

      };

      for (let i = 0; i < formKeys.length; i++) {
        const key = formKeys[i];
        const mappedKey = fieldMap[key] || key;

        let formValue = formValues[key];
        let writePageFormValue = writePageFormDetails[mappedKey];

        if (key === 'publishDateTime' && writePageFormDetails?.status !== STORY_STATUS.PUBLISH) {
          continue;

        } else if (key === 'publishDateTime' || key === 'expiry' || key === 'showTime' || key === 'updatedDateTime') {
          formValue = formValue ? new Date(formValue)?.getTime() : null;
          writePageFormValue = writePageFormValue ? new Date(writePageFormValue)?.getTime() : null;

        } else if (key === 'participants' || key === 'keywords' || key === 'metaKeywords') {
          formValue = formValue ? formValue?.filter(eachItem => eachItem) : [];
          writePageFormValue = writePageFormValue ? writePageFormValue.split(',')?.filter(eachItem => eachItem) : [];

        } else if (key === 'deep_focus') {
          if (!writePageFormValue) {
            writePageFormValue = { content: [], media_items: [] }
          } else {
            delete writePageFormValue?._id
          }

        } else if (key === 'description') {
          formValue = getTextFromHtml(formValue);
          writePageFormValue = getTextFromHtml(writePageFormValue);

        } else if (key === 'extraTags') {
          formValue = extraTags;

        } else if (key === 'recommended_story') {
          formValue = formValue?.map(eachStory => eachStory?.id) ?? [];

        } else if (key === 'must_watch_type') {
          writePageFormValue = writePageFormValue ?? MUST_WATCH_TYPE.VIDEO_STORY

        } else {
          formValue = normalizeValue(formValue);
          writePageFormValue = normalizeValue(writePageFormValue);

        }

        if (!lodash.isEqual(formValue, writePageFormValue)) {

          // console.log({ formValue }, { writePageFormValue }, { key });

          return true; // Form has been changed
        }
      }

      return false; // Form has not been changed
    }
  }

  const saveFieldValuesToLocalStorage = () => {
    if (isNonEmptyObject(writePageFormDetails)) {
      localStorage.setItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, writePageFormDetails), JSON.stringify(getStoryFormFieldsObject()));
    }
  }

  const getFieldValuesFromLocalStorage = () => {
    if (writePageFormDetails) {
      if (localFormValues) {

        const formDataAvailableInLocal = getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, localFormValues) === getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, writePageFormDetails)
        const formNotUpdated = new Date(localFormValues?.updatedAt).getTime() === new Date(writePageFormDetails?.updatedAt).getTime();

        if (formDataAvailableInLocal && (uuid ? true : formNotUpdated)) {
          isNonEmptyObject(localFormValues) && Object.keys(localFormValues).forEach(key => {
            if (key === 'live_blog_texts') {
              setDescriptionDetails(localFormValues?.live_blog_texts ?? [])

            } else if (key === 'deep_focus') {
              setDescriptionDetails(localFormValues?.deep_focus?.content ?? [])
              setMediaItems(localFormValues?.deep_focus?.media_items ?? [])

            } else if (key === 'description') {
              setEditorDescription(localFormValues?.description ?? '')
              setValue('description', localFormValues?.description)

            } else if (key === 'in_shorts') {
              setInshortDetails(localFormValues?.in_shorts ?? '')

            } else if (key === 'questionnaire') {
              setQuestionnaireFaqDetails(localFormValues?.questionnaireFaqDetails ?? '')

            } else if (key === 'ai_summary') {
              setAiSummaryDetails(localFormValues?.ai_summary ?? '')

            } else if (key === 'tempDescription') {
              if (isNonEmptyArray(writePageFormDetails?.ai_summary)) {
                setTempEditorDescription(writePageFormDetails?.description ?? '')
              } else {
                setTempEditorDescription(localFormValues?.tempDescription ?? '')
              }

            } else if (key === 'recommended_story' || key === 'interlinks_story' || key === 'also_read_story') {
              setPickedStories({
                recommended: {
                  selected: localFormValues?.recommended_story ?? [],
                  unselected: []
                },
                interlink: {
                  selected: localFormValues?.interlinks_story ?? [],
                  unselected: []
                },
                also_read_story:{
                  selected: localFormValues?.also_read_story ?? [],
                  unselected: []
                }
              })

            } else if (key === 'must_watch_type') {
              const mustWatchType = localFormValues?.must_watch_type ?? writePageFormDetails?.must_watch_type ?? MUST_WATCH_TYPE.VIDEO_STORY
              setMustWatchVideoType(mustWatchType)
              setValue('must_watch_type', mustWatchType)

            } else if (key === 'must_watch_details' && (writePageFormDetails?.must_watch_type === MUST_WATCH_TYPE.VIDEO_STORY)) {
              setMustWatchVideoDetails(localFormValues?.must_watch_details ?? '' ? [localFormValues?.must_watch_details ?? ''] : [])

            } else if (key === 'must_watch_youtube_embed' && (writePageFormDetails?.must_watch_type === MUST_WATCH_TYPE.YOUTUBE_EMBED)) {
              setValue('must_watch_youtube_embed', localFormValues?.must_watch_youtube_embed ?? '')

            } else if (key === 'extraTags') {
              setExtraTags(localFormValues?.extraTags ?? [])

            } else {
              setValue(key, localFormValues[key])

            }
          })
        } else {
          resetLocallyStoredFormDetails()
        }

      }
    }
  }

  const resetLocallyStoredFormDetails = () => {
    setTimeout(() => {
      localStorage.removeItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, writePageFormDetails))
    }, 2000)

    Object.keys({
      ...defaultValues,
      ...getDescriptionRequestBody(),
      ...{
        recommended_story: writePageFormDetails?.recommended_story_details ?? [],
        interlinks_story: writePageFormDetails?.interlinks_story_details ?? [],
        also_read_story: writePageFormDetails?.also_read_story_details ?? [],
        tempDescription: isNonEmptyArray(writePageFormDetails?.ai_summary) ? getDescriptionRequestBodyForAiSummary() : tempEditorDescription,
        questionnaireFaqDetails: writePageFormDetails?.questionnaire?.faq ?? []
      }
    })?.forEach(key => {
      if (key === 'live_blog_texts') {
        setDescriptionDetails(getLatestDescriptionState())

      } else if (key === 'deep_focus') {
        setDescriptionDetails(getLatestDescriptionState())
        setMediaItems(writePageFormDetails?.deep_focus?.media_items ?? [])

      } else if (key === 'description') {
        setEditorDescription(writePageFormDetails?.description ?? '')
        setValue('description', writePageFormDetails?.description ?? '')

      } else if (key === 'in_shorts') {
        setInshortDetails(writePageFormDetails?.in_shorts ?? [])

      } else if (key === 'questionnaireFaqDetails') {
        setQuestionnaireFaqDetails(writePageFormDetails?.questionnaire?.faq ?? [])

      } else if (key === 'aiSummary') {
        const updatedAiSummary = Array.isArray(writePageFormDetails?.ai_summary)
          ? writePageFormDetails?.ai_summary?.map((eachItem) => ({
            id: uuidKey(),
            point: eachItem?.point ?? ''
          }))
          : [];
        setAiSummaryDetails(updatedAiSummary ?? '')

      } else if (key === 'tempDescription') {
        if (isNonEmptyArray(writePageFormDetails?.ai_summary)) {
          setTempEditorDescription(writePageFormDetails?.description ?? '')
        } else {
          setTempEditorDescription('')
        }

      } else if (key === 'interlinks_story' || key === 'recommended_story' || key === 'also_read_story') {
        setPickedStories(getInitialPickedStories())

      } else if (key === 'extraTags') {
        setExtraTags(writePageFormDetails?.extra_added_tags ?? [])

      } else if (key === 'must_watch_type') {
        const mustWatchType = writePageFormDetails?.must_watch_type ?? MUST_WATCH_TYPE.VIDEO_STORY
        setMustWatchVideoType(mustWatchType)
        setValue('must_watch_type', mustWatchType)

      } else {
        setValue(key, defaultValues[key])

      }
    })
  }

  // ************************************************** AUTO SAVE END **************************************************

  // ************************************************** ACTIONS START **************************************************
  const saveAsDraft = async () => {
    saveWritingStory({
      endpoint: writePageFormDetails?._id
        ? UPSERT_DRAFT_STORY(STORY_ACTION.DRAFT.value, writePageFormDetails?._id)
        : UPSERT_DRAFT_STORY(),
      requestBody: await generateRequestBody(getValues()),
      setLoading: setLoading
    })
  }

  const performAssignStory = async () => {
    const requestBody = await generateRequestBody(getValues())

    saveWritingStory({
      endpoint: writePageFormDetails?._id ? UPSERT_ASSIGN_STORY(writePageFormDetails?._id) : UPSERT_ASSIGN_STORY(),
      requestBody: { ...requestBody, is_picked: false, picked_by: null, picked_at: null, action: assignAction },
      setLoading: setLoading
    })
  }

  const nextPage = formData => {
    updateStoryDetailsAndContinue(formData)
  }

  const quickPublishStoryDetails = async (formData) => {
    async function validateMediaPageFields() {
      let issues = [];

      // Validate media page form
      await mediaPageHandleSubmit(
        (formData) => {
          for (const [key, value] of Object.entries(formData)) {
            if (value === "" && !/^redirectUrl\d+$/.test(key) && key !== "story_assignment_id" && !["imgSrcfile", "imgCaptionfile", "imgAltTextfile", "imgTitlefile", "heading", "source"].includes(key)) {
              issues.push(`${key} is required`);
            }
          }
        },
        (errors) => {
          console.log("Media Page Errors: ", errors);
        }
      )();

      const noBannerImageIssuesWithBasicMediaPageValidation = issues?.length === 0 && mediaPageValidation()

      if (noBannerImageIssuesWithBasicMediaPageValidation) {
        return true;

      } else {

        toast.error('Media Page Validation Failed. Please fill in all required fields.', {
          position: 'top-center'
        });

        return false;
      }
    }

    if (!await validateMediaPageFields() || !validateFields(formData)) {
      return; // Exit if any validation fails
    }
    setLoading(true)
    const requestBody = await generateRequestBody(formData)

    const responseHandler = {
      onResponseSuccess(response) {
        setWritePageFormDetails({ ...response?.data })
        setLoading(false)
        toast.success('Quick published successfully')
        setTimeout(() => {
          removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, response?.data))
        }, 2000)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, writePageFormDetails?._id),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading
    })
  }

  // ************************************************** ACTIONS END **************************************************

  const locked = () => {
    return writePageFormDetails?.is_picked && writePageFormDetails?.picked_by !== userId
  }

  const hasAtleastOneAccess = () => {
    return [
      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.saveAsDraft?.visibility &&
      writingPageConfig?.actions?.saveAsDraft.visibility,
      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.assign?.visibility &&
      writingPageConfig?.actions?.assign?.visibility,
      roleBasedStoryConfig?.actions(writePageFormDetails, userId)?.saveAndContinue?.visibility &&
      writingPageConfig?.actions?.save?.visibility
    ].some(eachItem => eachItem)
  }

  const generateStoryByAI = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setAIGeneratedStoryResponse(response?.data)
        setLoading(false)
      },
      onResponseFailed(error) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    postApiCall(STORY_GENERATE_AI, { description: watch('description') }, responseHandler)
  }

  const handleCloseErrorMsg = () => {
    setErrorMsg(undefined)
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
    getValues
  } = useForm({ defaultValues, mode: 'onChange' })

  useEffect(() => {
    getFieldValuesFromLocalStorage();
  }, [writePageFormDetails]);

  useEffect(() => {
    const galleries = getNormalizedGalleries(writePageFormDetails?.galleries ?? [])
    setStoryGalleries(galleries)
    setPickedGalleryMedia({ images: galleries?.[activeGalleryIndex]?.images ?? galleries?.[0]?.images ?? [] })
  }, [writePageFormDetails?.galleries])

  useEffect(() => {
    saveFieldValuesToLocalStorage();
  }, [writePageFormDetails, pickedStories, editorDescription, descriptionDetails, mediaItems, mustWatchVideoDetails, storyGalleries, inshortDetails, questionnaireFaqDetails, aiSummaryDetails, tempEditorDescription, extraTags, watch()]);

  useEffect(() => {
    if (watch('storyType')) {
      // Setting up content type - Only visible to admins
      setValue(
        'contentType',
        STORY_CONTENT_TYPE[localFormValues?.contentType ?? writePageFormDetails?.content_type]?.value ??
        Object.values(STORY_TYPE)?.find(eachStory => eachStory?.value === watch('storyType'))?.defaultContentType
          ?.value
      )

      // Setting up news type
      setNewsType(
        NEWS_TYPE[localFormValues?.newsType ?? writePageFormDetails?.news_type] ??
        Object.values(STORY_TYPE).find(eachStory => eachStory?.value === watch('storyType'))?.defaultNewsType
      )
      setValue(
        'newsType',
        NEWS_TYPE[localFormValues?.newsType ?? writePageFormDetails?.news_type]?.value ??
        Object.values(STORY_TYPE).find(eachStory => eachStory?.value === watch('storyType'))?.defaultNewsType?.value
      )
      if (
        (watch('storyType') === STORY_TYPE.VIDEO.value ||
          watch('storyType') === STORY_TYPE.SHOW.value ||
          watch('storyType') === STORY_TYPE.DEBATE.value) &&
        !playlistResponse
      ) {
        getPlaylist()
      }
    }
  }, [watch('storyType')])

  useEffect(() => {
    // Set as default if there is only one value in the category drop down
    if (
      levelCategories &&
      levelCategories?.l1?.length === 1 &&
      STORY_TYPE.AGENCY.value !== writePageFormDetails?.story_type
    ) {
      setValue('categoryL1', localFormValues?.categoryL1 ?? writePageFormDetails?.category_id ?? levelCategories?.l1?.[0]?._id)
    }
  }, [levelCategories])

  useEffect(() => {
    if (writingPageConfig?.disclaimer?.visibility && !disclaimers) {
      getDisclamers()
    }
  }, [writingPageConfig])

  // Page Config
  useEffect(() => {
    // Setting up page config on story + news type selection
    const pageConfig = getInitialState().get(selectedStoryType)?.(
      saveMode,
      writePageFormDetails?.status,
      newsType?.value,
      role,
      language[0],
      writePageFormDetails,
      categoryObject
    )?.writingPage

    if (pageConfig) {
      setWritingPageConfig(pageConfig)
    }
  }, [newsType, selectedStoryType, categoryObject])

  useEffect(() => {
    if (selectedDescriptionDetails?.text) {
      setKeywordDensities(
        calculateKeywordDensities(getTextFromHtml(selectedDescriptionDetails?.text), watch('keywords') ?? [])
      )
    }
  }, [selectedDescriptionDetails])

  return {
    loading,
    setLoading,

    control,
    handleSubmit,
    reset,
    errors,
    watch,
    setValue,

    userId,
    roleBasedStoryConfig,

    addStoryType,
    setAddStoryType,

    nextPage,
    saveAsDraft,
    quickPublishStoryDetails,

    generateStoryByAI,

    setCategories,
    setCategoryObject,
    categoryObject,

    setLevelCategories,

    selectedStateAndCity,
    setSelectedStateAndCity,

    pickedStories,
    onAddStoryModalClose,
    pickedStoriesModalHandler,
    removeFromLinkedStories,

    userListResponse,

    editorDescription,
    setEditorDescription,

    errorMsg,
    handleCloseErrorMsg,

    stickers,
    tags,
    prefixes,
    disclaimers,
    polls,
    personalities,

    writingPageConfig,

    setSelectedStoryType,

    // Description modal
    mode,
    setMode,

    descriptionDetails,
    setDescriptionDetails,

    onDescripitionModalOpen,
    onDescripitionModalClose,

    descriptionType,
    setDescriptionType,

    onDescriptionDetailsDelete,
    onDescriptionDetailsEdit,
    onDescriptionDetailUpdate,

    selectedDescriptionDetails,

    mediaItemsModalVisibility,

    mediaItems,
    setMediaItems,
    selectedMediaItem,

    onMediaItemsModalOpen,
    onMediaItemEdit,
    onMediaItemDelete,
    onMediaItemsModalClose,
    imageGalleryModalType,
    setImageGalleryModalType,
    activeGalleryIndex,
    pickedGalleryMedia,
    setPickedGalleryMedia,
    storyGalleries,
    onImageGalleryModalOpen,
    onImageGalleryModalClose,
    onImageGalleryUpload,
    removeFromImageGallery,
    reorderImageGallery,

    assignStoryModalVisibility,
    setAssignStoryModalVisibility,
    selectedAssigneeInfo,
    setSelectedAssigneeInfo,
    performAssignStory,

    assignAction,
    setAssignAction,

    action,
    setAction,

    performAutoSave,

    playlistResponse,

    newsType,
    setNewsType,

    locked,
    hasAtleastOneAccess,

    onDragEnd,
    classes,

    calculateKeywordDensities,

    keywordDensities,
    setKeywordDensities,

    storyWritingTranslation,
    commonEntitiesTranslation,


    aiGeneratedStoryResponse,
    setAIGeneratedStoryResponse,

    checkFormChanges,

    resetLocallyStoredFormDetails,

    localFormValues,

    seoCheckerMode,
    setSeoCheckerMode,
    seoCheckerModeType,
    setSeoCheckerModeType,
    extraTagsModalVisibility,
    onExtraTagsModalOpen,
    onExtraTagsModalClose,
    extraTags,
    setExtraTags,
    selectedExtraTag,
    onExtraTagEdit,
    onExtraTagDelete,
    onExtraTagsDragEnd,

    getRelatedKeywords,

    keywordSuggestions,
    setKeywordSuggestions,

    rows,
    columns,

    keywordLoading,

    statusCodeList,

    inshortModalVisibility,
    setInshortModalVisibility,

    inshortDetails,
    setInshortDetails,

    selectedInshort,
    setSelectedInshort,

    onInshortDetailDelete,
    onInshortDetailEdit,
    onInshortModalClose,
    onDragEndInshortList,

    questionnaireFaqModalVisibility,
    setQuestionnaireFaqModalVisibility,

    questionnaireFaqDetails,
    setQuestionnaireFaqDetails,

    selectedQuestionnaireFaq,

    onQuestionnaireFaqDelete,
    onQuestionnaireFaqEdit,
    onQuestionnaireFaqModalClose,
    onDragEndQuestionnaireFaqList,

    openPinStoryModal,
    setOpenPinStoryModal,

    onMustWatchVideoModalClose,
    onMustWatchVideoModalUpload,

    mustWatchVideoType,
    setMustWatchVideoType,
    mustWatchVideoDetails,
    setMustWatchVideoDetails,

    removeMustWatchVideo,

    domains,

    aiSummaryModalVisibility,
    setAiSummaryModalVisibility,
    aiSummaryDetails,
    setAiSummaryDetails,
    selectedAiSummary,
    setSelectedAiSummary,

    onAiSummaryDetailDelete,
    onAiSummaryDetailEdit,
    onAiSummaryModalClose,
    onDragEndAiSummaryList,

    performGenerateAiSummary,

    tempEditorDescription,
    editorDescription,

    aiSummaryModal,
    setAiSummaryModal,

    updatePublishedOrUpdatedDatetime,
    getValues,

    showBackDate,
    setShowBackDate,
    confirmBackDate,
    setConfirmBackDate

  }
}

export default useWriteStory
