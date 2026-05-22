import { Grid, Typography } from '@mui/material'
import { useEffect, useState } from 'react'
import {
  CATEGORY_LEVEL,
  SAVE_MODE,
  TRENDING_BAR_SOURCE,
  WIDGET_TYPE
} from 'src/utils/Constants'

import { deleteApiCall, putApiCall } from 'src/services/http/HttpClient'
import { DELETE_PAGE_SECTION, PUBLISH_PAGE, RESET_PAGE, UPDATE_FULL_PAGE, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { useConfirm } from 'material-ui-confirm'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import TrendingBar from '../layouts/trendingBar'
import StoryTrendingBar from '../layouts/storyTrendingBar'
import { getContent } from '../utils'
import { swap } from 'react-grid-dnd'
import lodash from 'lodash'
import SeoFooter, { SEO_FOOTER_TYPES } from '../layouts/SeoFooter'

const useCategoryManagerPage = props => {
  // ** Props
  const { pageDetails, getPageDetails } = props

  // ** States
  const [pageSectionListResponse, setPageSectionListResponse] = useState()
  const [categoryPageSections, setCategoryPageSection] = useState()

  const [saveMode, setSaveMode] = useState()
  const [selectedDetails, setSelectedDetails] = useState()
  const [trendingBarSource, setOpenTrendingbarSource] = useState()
  const [selectedWidgetForCreation, setSelectedWidgetForCreation] = useState('')
  const [resetModalVisibility, setResetModalVisibility] = useState()
  const [loading, setLoading] = useState()
  const [mode, setMode] = useState()

  const [copySectionMode, setCopySectionMode] = useState()

  // Custom hooks
  const confirm = useConfirm()
  const { role } = useAuth()?.user
  const categoryPageManagerTranslation = useTranslation(MODULE.pageManager)

  // ** Methods
  const performSectionDelete = sectionDetails => {
    const generateEndpoint = () => {
      if (sectionDetails?.parentWidgetId) {
        return {
          pageUuid: pageDetails?._id,
          sectionId: sectionDetails?.parentWidgetId, //This is an actual section ID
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
      onResponseSuccess(response) {
        getPageDetails()
      }
    }
    deleteApiCall(DELETE_PAGE_SECTION(generateEndpoint()), responseHandler)
  }

  const confirmDeleteActionHandler = sectionDetails => {
    confirm({
      description: (
        <Typography variant='subtitle1'>
          {`This action will delete ${sectionDetails?.title} section permanently.`}{' '}
        </Typography>
      )
    })
      .then(() => {
        performSectionDelete(sectionDetails)
      })
      .catch(() => { })
  }

  const getSections = () => {
    return pageSectionListResponse?.section?.map(eachSection => {
      const modifiedSection = {
        ...eachSection,
        widgetType: Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === eachSection?.widgetType)
      }

      return {
        gridSize: {
          xs: 0
        },
        title: `${(modifiedSection?.title || 'No title')} ${modifiedSection?.name ? `- ${modifiedSection?.name}` : ''}`,
        visibiltiy: true,
        actionAdd: sectionInfo => {
          const widgetType = Object?.values(WIDGET_TYPE).find(
            eachWidget => eachWidget.type === sectionInfo?.selectedWidgetType
          )

          handleWidgetModalOpen(
            {
              _id: sectionInfo?.sectionDetails?._id,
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
          confirmDeleteActionHandler(modifiedSection)
        },
        toggleStatus: (checked, sectionInfo) => {
          performUpdateSectionStatus(checked, sectionInfo)
        },
        onChangeSelectedWidgetType: value => {
          setCategoryPageSection(prevValue => {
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
    })
  }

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
        setCategoryPageSection(eachItem => {
          const sections = [...eachItem]
          selectedSection['sectionDetails']['status'] = checked

          return sections?.filter(eachSection =>
            eachSection?.sectionDetails?._id === selectedSection?._id ? selectedSection : eachSection
          )
        })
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

  const handleWidgetModalOpen = (widgetDetails, mode = SAVE_MODE.UPDATE) => {
    setSaveMode(mode)
    setSelectedDetails(widgetDetails)
  }

  const handleWidgetModalClose = () => {
    setSaveMode(undefined)
    setSelectedDetails(undefined)
  }

  const handleModalClose = () => {
    setMode(undefined)
  }

  // Variables
  const categorySections = [
    {
      gridSize: {
        xs: 12
      },
      title: 'Trending Bar',
      visibiltiy: pageSectionListResponse?.level == CATEGORY_LEVEL.l1,
      actionUpdate: () => {
        handleTrendingBarModalOpen(pageSectionListResponse?.trendingBar, SAVE_MODE.CREATE, TRENDING_BAR_SOURCE.CATEGORY)
      },
      content: (
        <TrendingBar
          list={pageSectionListResponse?.trendingBar?.filter(
            eachItem => eachItem.type === TRENDING_BAR_SOURCE.CATEGORY.value
          )}
          onClick={trendingBar => {
            if (handleTrendingBarModalOpen) {
              handleTrendingBarModalOpen(trendingBar, SAVE_MODE.UPDATE, TRENDING_BAR_SOURCE.CATEGORY)
            }
          }}
        />
      )
    },
    {
      gridSize: {
        xs: 12
      },
      title: 'SEO Footer',
      visibiltiy: true,
      content: (
        <Grid>
          <SeoFooter sourceId={pageDetails?._id} type={SEO_FOOTER_TYPES.CATEGORY} completeSlug={pageDetails?.slug} />
        </Grid>
      )
    },
    {
      gridSize: {
        xs: 12
      },
      title: 'Story detail trending bar',
      visibiltiy: pageSectionListResponse?.level == CATEGORY_LEVEL.l1,
      actionUpdate: () => {
        handleTrendingBarModalOpen(pageSectionListResponse?.trendingBar, SAVE_MODE.CREATE, TRENDING_BAR_SOURCE.STORY)
      },
      content: (
        <StoryTrendingBar
          list={pageSectionListResponse?.trendingBar?.filter(
            eachItem => eachItem.type === TRENDING_BAR_SOURCE.STORY.value
          )}
          onClick={trendingBar => {
            if (handleTrendingBarModalOpen) {
              handleTrendingBarModalOpen(trendingBar, SAVE_MODE.UPDATE, TRENDING_BAR_SOURCE.STORY)
            }
          }}
        />
      )
    }
  ].concat(getSections())

  //   ** Methods
  const handleTrendingBarModalOpen = (trendingBarInfo, mode, trendingBarSource) => {
    setOpenTrendingbarSource(trendingBarSource)
    setSaveMode(mode)
    setSelectedDetails(trendingBarInfo)
  }

  const handleTrendingBarModalClose = () => {
    setOpenTrendingbarSource(undefined)
    setSaveMode(undefined)
    setSelectedDetails(undefined)
  }

  const selectSectionHandler = event => {
    const selectedSection = Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === event.target.value)
    setSelectedWidgetForCreation(selectedSection)
  }

  const createSectionHandler = () => {
    setSaveMode(SAVE_MODE.CREATE)
    setSelectedDetails(prevValue => ({ ...prevValue, widgetType: selectedWidgetForCreation }))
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


  function shiftSection(sourceIndex, targetIndex) {
    if (categoryPageSections && (sourceIndex && targetIndex) !== undefined) {
      const result = swap(categoryPageSections, sourceIndex, targetIndex)
      changePosition(lodash.cloneDeep(result))
      setCategoryPageSection(result)
    }
  }

  // ** Hooks
  useEffect(() => {
    setPageSectionListResponse(pageDetails)
  }, [])

  useEffect(() => {
    if (pageSectionListResponse) {
      setCategoryPageSection(categorySections)
    }
  }, [pageSectionListResponse])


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

    pageSectionListResponse,
    setPageSectionListResponse,

    categoryPageSections,

    saveMode,
    selectedDetails,

    mode,
    setMode,
    handleModalClose,

    handleWidgetModalClose,

    handleTrendingBarModalClose,
    trendingBarSource,

    selectedWidgetForCreation,
    selectSectionHandler,

    createSectionHandler,

    performPublishPage,
    performResetPage,
    performUpdateSection,

    resetModalVisibility,
    setResetModalVisibility,

    categoryPageManagerTranslation,

    shiftSection,

    copySection,
    copySectionMode,
    setCopySectionMode,

    pageDetails,
  }
}

export default useCategoryManagerPage
