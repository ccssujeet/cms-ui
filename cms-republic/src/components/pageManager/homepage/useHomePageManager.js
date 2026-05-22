import { Grid, Stack, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import {
  CARD_TEMPLATE_TYPE,
  LANGUAGE,
  PAGE_TYPE,
  SAVE_MODE,
  TRENDING_BAR_SOURCE,
  USER_ROLE,
  WIDGET_TYPE
} from 'src/utils/Constants'

import PinStoryTemplate from 'src/components/common/republicLayouts/pinStoryTemplate'
import Poll from 'src/components/common/republicLayouts/poll'
import LiveTv from 'src/components/common/republicLayouts/liveTv'
import { PAGE_SECTIONS, PAGE_LIST } from './Constants'
import { isNonEmptyArray, isNonEmptyObject } from 'src/utils'
import { DELETE_PAGE_SECTION, PUBLISH_PAGE, RESET_PAGE, UPDATE_FULL_PAGE, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { useConfirm } from 'material-ui-confirm'
import { deleteApiCall, putApiCall } from 'src/services/http/HttpClient'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import SEO from '../layouts/seo'
import TrendingBar from '../layouts/trendingBar'
import TopNavigationBar from '../layouts/topNavigationBar'
import useTopNavigationBar from '../layouts/topNavigationBar/useTopNavigationBar'
import { v4 as uuid } from 'uuid'
import BigBreakingNews from '../layouts/bigBreakingNews'
import { getContent } from '../utils'
import { swap } from 'react-grid-dnd'
import lodash from 'lodash'
import SeoFooter, { SEO_FOOTER_TYPES } from '../layouts/SeoFooter'

const useHomePageManager = props => {
  // ** Props
  const { pageDetails, getPageDetails, loading: pageLoading } = props

  // ** Custom hooks
  const {
    role,
    domain: [language]
  } = useAuth()?.user

  // ** States
  const [saveMode, setSaveMode] = useState()
  const [loading, setLoading] = useState(pageLoading)
  const [selectedDetails, setSelectedDetails] = useState()
  const [trendingBarSource, setOpenTrendingbarSource] = useState()
  const [resetModalVisibility, setResetModalVisibility] = useState()
  const [selectedWidgetForCreation, setSelectedWidgetForCreation] = useState('')
  const [homepageWidgetListResponse, setHomepageWidgetListResponse] = useState()
  const [homePageSections, setHomePageSections] = useState()
  const [mode, setMode] = useState()
  const [copySectionMode, setCopySectionMode] = useState()


  const [topNavBarList, setTopNavBarList] = useState(
    pageDetails?.topNavigation.map(eachItem => {
      eachItem['key'] = uuid()

      return eachItem
    }) ?? []
  )

  // ** Variables
  const pageSectionList = PAGE_SECTIONS?.[language]?.[homepageWidgetListResponse?.slug]

  // Trending Bar
  const trendingBars = homepageWidgetListResponse?.trendingBar

  // SEO Section Content
  const seoContent = homepageWidgetListResponse?.seoContent

  // Pin Live TV
  const liveTv = getSectionInfo(pageSectionList?.liveTv)

  // Big Breaking News
  const bigBreakingNews = getSectionInfo(pageSectionList?.bigBreaking)

  // Pin story
  const bigStories = getSectionInfo(pageSectionList?.bigStory)
  const latestNews = getSectionInfo(pageSectionList?.latestNews)
  const poll = getSectionInfo(pageSectionList?.poll)
  const liveBlog = getSectionInfo(pageSectionList?.liveBlog)

  // Hindi default sections
  const aajKaAgenda = getSectionInfo(pageSectionList?.aajKaAgenda)

  // Custom hooks
  const confirm = useConfirm()
  const pageManagerTranslation = useTranslation(MODULE.pageManager)
  const categoryTranslation = useTranslation(MODULE.categoryManagement)

  const { addNavigation } = useTopNavigationBar({
    setTopNavBarList,
    topNavBarList,
    pageDetails,
    getPageDetails,
    setHomePageLoading: setLoading,
    handleClose: handleWidgetModalClose
  })

  // ** Methods
  const performSectionDelete = sectionDetails => {
    const generateEndpoint = () => {
      if (sectionDetails?.parentWidgetId) {
        return {
          pageUuid: pageDetails?._id,
          sectionId: sectionDetails?.parentWidgetId,
          groupId: sectionDetails?._id,
          isGroupPin: true
        }
      } else {
        return {
          pageUuid: pageDetails?._id,
          sectionId: sectionDetails?._id,
          isGroupPin: false
        }
      }
    }

    const responseHandler = {
      onResponseSuccess(_) {
        getPageDetails()
      }
    }
    deleteApiCall(DELETE_PAGE_SECTION(generateEndpoint()), responseHandler)
  }

  const confirmDeleteActionHandler = sectionDetails => {
    confirm({
      description: (
        <Typography variant='subtitle1'>
          {`This action will delete ${sectionDetails?.title} section permanently.`}
        </Typography>
      )
    })
      .then(() => {
        performSectionDelete(sectionDetails)
      })
      .catch(() => { })
  }

  const commonSections = [
    {
      allowedUsers: [USER_ROLE.ADMIN.key, USER_ROLE.SEO.key, USER_ROLE.EDITOR.key],

      // allowedPages: [PAGE_LIST.HOME_PAGE.slug, PAGE_LIST.LIVE_TV.slug],
      gridSize: {
        xs: 12
      },
      title: 'Seo Page Configuration',
      actionUpdate: () => {
        handleWidgetModalOpen({ ...seoContent, widgetType: WIDGET_TYPE.SEO })
      },
      content: <SEO metaInfo={seoContent} />,
      visibility: true
    },
    {
      visibility: true,
      gridSize: {
        xs: 12
      },
      title: 'SEO Footer',
      content: (
        <Grid>
          <SeoFooter sourceId={pageDetails?._id} type={SEO_FOOTER_TYPES.PAGE} completeSlug={pageDetails?.slug} />
        </Grid>
      )
    },
    {
      allowedUsers: [USER_ROLE.ADMIN.key, USER_ROLE.EDITOR.key],
      allowedPages: [PAGE_LIST.HOME_PAGE.slug, PAGE_LIST.LIVE_TV.slug],
      gridSize: {
        xs: 12
      },
      title: 'Top navigation',
      actionUpdate: () => {
        handleWidgetModalOpen({ widgetType: WIDGET_TYPE.TOP_NAVIGATION }, SAVE_MODE.CREATE)
      },
      content: (
        <TopNavigationBar
          setLoading={setLoading}
          pageDetails={pageDetails}
          getPageDetails={getPageDetails}
          topNavBarList={topNavBarList}
          setTopNavBarList={setTopNavBarList}
          categoryTranslation={categoryTranslation}
        />
      ),
      visibility: true
    },
    {
      allowedPages: [PAGE_LIST.HOME_PAGE.slug, PAGE_LIST.LIVE_TV.slug],
      gridSize: {
        xs: 12
      },
      title: 'Trending Bar',
      actionUpdate: () => {
        handleTrendingBarModalOpen(trendingBars, SAVE_MODE.CREATE)
      },
      content: (
        <TrendingBar
          list={trendingBars?.filter(eachItem => eachItem.type === TRENDING_BAR_SOURCE.PAGE.value)}
          onClick={trendingBar => {
            handleTrendingBarModalOpen(trendingBar, SAVE_MODE.UPDATE)
          }}
        />
      ),
      visibility: true
    },
    {
      allowedUsers: [USER_ROLE.ADMIN.key, USER_ROLE.EDITOR.key, USER_ROLE.WRITER.key],
      allowedPages: [PAGE_LIST.HOME_PAGE.slug],
      gridSize: {
        xs: 12
      },
      style: { backgroundColor: '#BC0012', color: 'white' },
      title: bigBreakingNews?.title,
      actionUpdate: () => {
        handleWidgetModalOpen(bigBreakingNews)
      },
      toggleStatus: (checked, sectionInfo) => {
        performUpdateSectionStatus(checked, sectionInfo)
      },
      content: (
        <Stack justifyContent={'center'}>
          <BigBreakingNews
            sectionInfo={bigBreakingNews}
            handleWidgetModalOpen={handleWidgetModalOpen}
            pageManagerTranslation={pageManagerTranslation}
            confirmDeleteActionHandler={confirmDeleteActionHandler}
          />
        </Stack>
      ),
      sectionDetails: bigBreakingNews,
      visibility: false
    }
  ]

  // Statically placed data
  const staticallyPlacedSections = {
    [LANGUAGE.ENGLISH.value]: [
      ...commonSections,
      {
        allowedPages: [PAGE_LIST.HOME_PAGE.slug],
        gridSize: {
          xs: 4
        },
        title: liveTv?.title,
        actionUpdate: () => {
          handleWidgetModalOpen(liveTv)
        },
        content: (
          <Stack justifyContent={'center'}>
            <LiveTv liveTvData={liveTv} />
          </Stack>
        ),
        sectionDetails: liveTv,
        addOnSections: [
          {
            gridSize: {
              xs: 4
            },
            title: latestNews?.title,
            actionUpdate: () => {
              handleWidgetModalOpen(latestNews)
            },
            content: (
              <Stack justifyContent={'center'} flexWrap={'wrap'}>
                <PinStoryTemplate
                  pageType={PAGE_TYPE.PAGE.key}
                  sectionInfo={latestNews}
                  cardType={CARD_TEMPLATE_TYPE.smallCard}
                  style={{ border: 0, boxShadow: 0, display: 'flex', justifyContent: 'start', width: '100%' }}
                />
              </Stack>
            ),
            sectionDetails: latestNews,
            visibility: false
          },
          {
            gridSize: {
              xs: 4
            },
            title: 'Poll',
            actionUpdate: () => {
              handleWidgetModalOpen(poll)
            },
            content: (
              <Poll
                hashtag={poll?.pinPoll?.hashtag}
                question={poll?.pinPoll?.question}
                options={poll?.pinPoll?.options}
                title={poll?.title}
              />
            ),
            sectionDetails: poll,
            visibility: false
          }
        ],
        visibility: false
      },
      {
        allowedPages: [PAGE_LIST.HOME_PAGE.slug],
        gridSize: {
          xs: 8
        },
        title: bigStories?.title,
        actionUpdate: () => {
          handleWidgetModalOpen(bigStories)
        },
        content: (
          <Stack direction={'row'} justifyContent={'start'} flexWrap={'wrap'}>
            <PinStoryTemplate
              pageType={PAGE_TYPE.PAGE.key}
              sectionInfo={bigStories}
              cardType={CARD_TEMPLATE_TYPE.cardWithImage}
              style={{ width: '50%' }}
            />
          </Stack>
        ),
        sectionDetails: bigStories,
        addOnSections: [
          {
            gridSize: {
              xs: 8
            },
            title: liveBlog?.title,
            actionUpdate: () => {
              handleWidgetModalOpen(liveBlog)
            },
            content: (
              <Stack direction={'row'} justifyContent={'start'} flexWrap={'wrap'}>
                <PinStoryTemplate
                  pageType={PAGE_TYPE.PAGE.key}
                  sectionInfo={liveBlog}
                  cardType={CARD_TEMPLATE_TYPE.cardWithImage}
                  style={{ width: '50%' }}
                />
              </Stack>
            ),
            sectionDetails: liveBlog,
            visibility: false
          }
        ],
        visibility: false
      }
    ],
    [LANGUAGE.HINDI.value]: [
      ...commonSections,
      {
        allowedPages: [PAGE_LIST.HOME_PAGE.slug],
        gridSize: {
          xs: 4
        },
        title: aajKaAgenda?.title,
        actionUpdate: () => {
          handleWidgetModalOpen(aajKaAgenda)
        },
        content: (
          <Stack justifyContent={'center'} flexWrap={'wrap'}>
            <PinStoryTemplate
              pageType={PAGE_TYPE.PAGE.key}
              sectionInfo={aajKaAgenda}
              cardType={CARD_TEMPLATE_TYPE.cardWithImage}
              style={{ border: 0, boxShadow: 0, display: 'flex', justifyContent: 'start', width: '100%' }}
            />
          </Stack>
        ),
        sectionDetails: aajKaAgenda,
        visibility: false
      },
      {
        allowedPages: [PAGE_LIST.HOME_PAGE.slug],
        gridSize: {
          xs: 4
        },
        title: liveTv?.title,
        actionUpdate: () => {
          handleWidgetModalOpen(liveTv)
        },
        content: (
          <Stack justifyContent={'center'}>
            <LiveTv liveTvData={liveTv} />
          </Stack>
        ),
        sectionDetails: liveTv,
        visibility: false
      }
    ]
  }

  // Dynamically placed data
  const getFilteredSections = (excludeSections = []) => {
    return (
      homepageWidgetListResponse?.section
        ?.filter(eachSection => !excludeSections?.includes(eachSection?.name))
        ?.map(eachSection => {
          const modifiedSection = {
            ...eachSection,
            widgetType: Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === eachSection?.widgetType)
          }

          return {
            gridSize: {
              xs: 0
            },
            title: `${(modifiedSection?.title || 'No title')} ${modifiedSection?.name ? `- ${modifiedSection?.name}` : ''}`,
            actionAdd: (sectionInfo) => {
              const widgetType = Object?.values(WIDGET_TYPE).find(
                eachWidget => eachWidget.type === sectionInfo?.selectedWidgetType
              )
              handleWidgetModalOpen(
                {
                  _id: modifiedSection._id,
                  widgetType: widgetType,
                  updatePinGroup: true
                },
                SAVE_MODE.CREATE
              )
            },
            actionUpdate: () => {
              handleWidgetModalOpen(modifiedSection)
            },
            actionDelete: () => {
              //Outer/main section
              confirmDeleteActionHandler(modifiedSection)
            },
            toggleStatus: (checked, sectionInfo) => {
              performUpdateSectionStatus(checked, sectionInfo)
            },
            onChangeSelectedWidgetType: value => {
              setHomePageSections(prevValue => {
                const updateSections = prevValue?.map(eachSection => {
                  if (prevValue?.sectionDetails?._id === modifiedSection?.sectionDetails?._id) {
                    return { ...eachSection, selectedWidgetType: value }
                  }

                  return eachSection
                })

                return updateSections
              })
            },
            isSEOExtratags: WIDGET_TYPE.SEO_FOOTER.type === modifiedSection?.widgetType?.type,
            content: <Grid container flexWrap={"wrap"} rowGap={5}>
              {getContent(modifiedSection, handleWidgetModalOpen, confirmDeleteActionHandler, null, shiftWidgetPosition, performUpdateSectionStatus)}
            </Grid>,

            sectionDetails: modifiedSection
          }
        }) ?? []
    )
  }

  const getPageSections = () => {
    if (language) {

      return staticallyPlacedSections?.['E']?.filter(eachSection =>
        eachSection?.visibility && (isNonEmptyArray(eachSection?.allowedPages) ? eachSection?.allowedPages?.includes(pageDetails?.slug) : true))
        ?.filter(eachSection =>
          isNonEmptyArray(eachSection?.allowedUsers) ? eachSection?.allowedUsers?.includes(role) || role === USER_ROLE.SUPER.key : true
        )
        ?.concat(getFilteredSections(isNonEmptyObject(pageSectionList) ? Object.values(pageSectionList) : []))
    }
  }

  const handleTrendingBarModalOpen = (trendingBarInfo, mode) => {
    setOpenTrendingbarSource(TRENDING_BAR_SOURCE.PAGE)
    setSaveMode(mode)
    setSelectedDetails(trendingBarInfo)
  }

  const handleTrendingBarClose = () => {
    setSelectedDetails(undefined)
    setOpenTrendingbarSource(undefined)
    setSaveMode(undefined)
  }

  // Handle section status toggle
  const performUpdateSectionStatus = (checked, selectedSection) => {
    setLoading(true)

    const getId = () => {
      if (selectedSection?.parentWidgetId) {
        //Parent widget id is the main section id
        return { sectionId: selectedSection?.parentWidgetId, groupId: selectedSection?._id ?? selectedSection?.id }
      } else {
        return { sectionId: selectedSection?.sectionDetails?._id }
      }
    }

    const responseHandler = {
      onResponseSuccess() {
        getPageDetails()
        setLoading(false)
        toast.dismiss()
        toast.success(`Section ${checked ? 'Enabled' : 'Disabled'} Successfully`, { position: 'top-center' })
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    putApiCall(
      UPDATE_PAGE(pageDetails?._id, selectedSection?.parentWidgetType?.endpointKey),
      { ...getId(), status: checked },
      responseHandler
    )
  }

  // Pin Stories
  function handleWidgetModalOpen(widgetDetails, mode = SAVE_MODE.UPDATE) {
    setSaveMode(mode)
    setSelectedDetails(widgetDetails)
  }

  function handleWidgetModalClose() {
    setSaveMode(undefined)
    setSelectedDetails(undefined)
  }

  function getSectionInfo(section) {
    const selectedSection = homepageWidgetListResponse?.section?.find(eachSection => eachSection.name === section)

    if (selectedSection) {
      return {
        ...selectedSection,
        widgetType: Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === selectedSection?.widgetType)
      }
    }

    return {}
  }

  const selectSectionHandler = event => {
    const selectedSection = Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === event.target.value)
    setSelectedWidgetForCreation(selectedSection)
  }

  const createSectionHandler = () => {
    setSaveMode(SAVE_MODE.CREATE)
    setSelectedDetails(prevValue => ({ ...prevValue, widgetType: selectedWidgetForCreation }))
  }

  const handleModalClose = () => {
    setMode(undefined)
  }

  // API CALLS
  const performPublishPage = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.dismiss()
        toast.success('Successfully Updated', {
          position: 'top-center',
          duration: 4000 //4 secs
        })
        setLoading(false)
        getPageDetails()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(PUBLISH_PAGE(pageDetails?._id), {}, responseHandler)
  }

  const performResetPage = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.dismiss()
        toast.success('The page has been reset.', {
          position: 'top-center',
          duration: 4000 //4 secs
        })
        setLoading(false)
        setResetModalVisibility(false)
        getPageDetails()
      },
      onResponseFailed() {
        setLoading(false)
        setResetModalVisibility(false)
      },
      onResponseError() {
        setLoading(false)
        setResetModalVisibility(false)
      }
    }

    putApiCall(RESET_PAGE(pageDetails?._id), {}, responseHandler)
  }


  function changePosition(sectionDetails) {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(_) {
        setLoading(false)

        // getPageDetails() // Too Much fluctuation

      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    let formData = sectionDetails?.map((section) => {

      if (section?.sectionDetails) {
        let sectionDate = section.sectionDetails
        sectionDate.widgetType = sectionDate.widgetType.type

        if (sectionDate.widgetType == WIDGET_TYPE.PIN_STORIES.type) {
          sectionDate.pinStories = section?.pinStories.map((eachStory) => {
            return eachStory.id
          });
        }
        if (sectionDate?.groupPin?.length > 0) {
          sectionDate.groupPin = sectionDate?.groupPin?.map((eachGroup) => {
            if (eachGroup.widgetType == WIDGET_TYPE.PIN_STORIES.type) {
              eachGroup.pinStories = eachGroup?.pinStories.map((eachStory) => {
                return eachStory.id
              });

              return eachGroup

            } else {

              return eachGroup

            }
          });
        }

        return sectionDate

      } else {

        return null;
      }
    }).filter(sectionDate => sectionDate !== null);


    putApiCall(UPDATE_FULL_PAGE(pageDetails?._id), { section: formData }, responseHandler)

  }


  function shiftWidgetPosition(parentDetails, index, action) {

    let sectionDetails = lodash.cloneDeep(parentDetails);
    sectionDetails.groupPin = sectionDetails?.groupPin?.map((eachGroup) => {
      if (eachGroup.widgetType == WIDGET_TYPE.PIN_STORIES.type) {
        eachGroup.pinStories = eachGroup?.pinStories.map((eachStory) => {
          return eachStory.id
        });

        return eachGroup
      } else {
        return eachGroup
      }
    })
    let groupPin = sectionDetails?.groupPin;
    if (action === 'UP' && index > 0) {
      // Swap the elements at positions index and index-1
      [groupPin[index - 1], groupPin[index]] = [groupPin[index], groupPin[index - 1]];
    } else if (action === 'DOWN' && index < groupPin.length - 1) {
      // Swap the elements at positions index and index+1
      [groupPin[index + 1], groupPin[index]] = [groupPin[index], groupPin[index + 1]];
    }
    sectionDetails.groupPin = groupPin;

    let reqiestBody = {
      ...sectionDetails,
      widgetType: parentDetails.widgetType.type,
      sectionId: parentDetails?._id,
    }

    setLoading(true)

    const responseHandler = {

      onResponseSuccess(response) {
        getPageDetails()
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }

    }
    putApiCall(
      UPDATE_PAGE(pageDetails?._id),
      reqiestBody,
      responseHandler
    )
  }

  const performUpdateSection = (modifiedSection) => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess() {
        setLoading(false)
        toast.dismiss()
        toast.success(`Section updated Successfully`, { position: 'top-center' })
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    putApiCall(
      UPDATE_PAGE(pageDetails?._id),
      { sectionId: modifiedSection?._id, ...modifiedSection, widgetType: modifiedSection?.widgetType?.type },
      responseHandler
    )
  }


  function shiftSection(sourceIndex, targetIndex) {
    if (homePageSections && (sourceIndex && targetIndex) !== undefined) {
      const result = swap(homePageSections, sourceIndex, targetIndex)
      changePosition(lodash.cloneDeep(result))
      setHomePageSections(result)
    }
  }

  // ** Hooks
  useEffect(() => {
    setHomepageWidgetListResponse(pageDetails)
  }, [pageDetails])

  useEffect(() => {
    if (homepageWidgetListResponse) {
      // Combining static and dynamic sections into homePageSections and updating state
      const allSections = getPageSections()
      setHomePageSections(allSections)
    }
  }, [homepageWidgetListResponse])


  function copySection(sectionDetails) {
    let data = sectionDetails;
    navigator.clipboard.writeText(JSON.stringify(data))
      .then(() => {
        toast.success('The code has been copied to your clipboard.', {
          duration: 2000
        })
      })
      .catch((err) => {
        toast.error('Error Try again.', {
          duration: 2000
        })
      });
  }



  return {
    role,

    loading,

    homePageSections,

    homepageWidgetListResponse,

    saveMode,

    mode,
    setMode,
    handleModalClose,

    handleWidgetModalClose,

    selectedDetails,

    handleTrendingBarClose,
    trendingBarSource,

    selectedWidgetForCreation,
    selectSectionHandler,

    createSectionHandler,
    performUpdateSection,

    performPublishPage,
    performResetPage,

    resetModalVisibility,
    setResetModalVisibility,

    pageManagerTranslation,
    categoryTranslation,

    addNavigation,

    shiftSection,

    copySection,
    copySectionMode,
    setCopySectionMode,

    getPageDetails,

  }
}

export default useHomePageManager
