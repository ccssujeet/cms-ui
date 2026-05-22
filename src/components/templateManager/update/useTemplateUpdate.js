import { useEffect, useState } from 'react'
import { useAuth } from 'src/hooks/useAuth'
import { APPLY_TEMPLATE, DELETE_PAGE_SECTION, GET_TEMPLATE_DETAILS, UPDATE_PAGE, UPDATE_TEMPLATE } from 'src/services/http/EndPoints'
import { deleteApiCall, getApiCall, putApiCall } from 'src/services/http/HttpClient'
import { SAVE_MODE, WIDGET_TYPE } from 'src/utils/Constants'
import { useConfirm } from 'material-ui-confirm'
import { useRouter } from 'next/router'

import { Grid, Typography } from '@mui/material'

// ** Third Party Components
import toast from 'react-hot-toast'
import { getContent } from 'src/components/pageManager/utils'
import { swap } from 'react-grid-dnd'
import lodash from 'lodash'

const useTemplateUpdate = (props) => {
  const router = useRouter()
  const { templateId } = router?.query
  const { role } = useAuth()?.user
  const confirm = useConfirm()

  const [saveMode, setSaveMode] = useState()
  const [selectedDetails, setSelectedDetails] = useState()

  const [templateDetails, setTemplateDetails] = useState()
  const [templateSections, setTemplateSections] = useState()

  const [selectedWidgetForCreation, setSelectedWidgetForCreation] = useState('')
  const [loading, setLoading] = useState()

  const [mode, setMode] = useState()
  const [copySectionMode, setCopySectionMode] = useState()

  const handleModalClose = () => {
    setMode(undefined)
  }

  useEffect(() => {
    getTemplateDetails()
  }, [templateId])

  useEffect(() => {
    if (templateDetails) {
      setTemplateSections(getSections())
    }
  }, [templateDetails])

  // ** Methods

  const getTemplateDetails = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setTemplateDetails(response?.data)
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    getApiCall(GET_TEMPLATE_DETAILS(templateId), responseHandler)
  }

  const handleWidgetModalOpen = (widgetDetails, mode = SAVE_MODE.UPDATE) => {
    setSaveMode(mode)
    setSelectedDetails(widgetDetails)
  }

  const handleWidgetModalClose = () => {
    setSaveMode(undefined)
    setSelectedDetails(undefined)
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

  const selectSectionHandler = event => {
    const selectedSection = Object.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === event.target.value)
    setSelectedWidgetForCreation(selectedSection)
  }

  const performSectionDelete = sectionDetails => {
    const generateEndpoint = () => {
      if (sectionDetails?.parentWidgetId) {
        return {
          pageUuid: templateDetails?._id,
          sectionId: sectionDetails?.parentWidgetId, //This is an actual section ID
          groupId: sectionDetails?._id,
          isGroupPin: true
        }
      } else {
        return {
          pageUuid: templateDetails?._id,
          sectionId: sectionDetails?._id,
          isGroupPin: false
        }
      }
    }

    const responseHandler = {
      onResponseSuccess(response) {
        getTemplateDetails()
      }
    }
    deleteApiCall(DELETE_PAGE_SECTION(generateEndpoint(), 'template'), responseHandler)
  }

  const applyLatestTemplateAllPages = () => {

    const responseHandler = {
      onResponseSuccess(response) {
        getTemplateDetails()

        // Show success toast
        toast.success('Successfully Updated ' + response?.data?.modifiedCount + ' Page')
      }
    }


    putApiCall(APPLY_TEMPLATE(templateDetails?._id), {}, responseHandler)

  }

  function changePosition(sectionDetails) {
    const responseHandler = {
      onResponseSuccess(_) {
        getTemplateDetails();
      }
    }

    let formData = sectionDetails?.map((section) => {
      let sectionDate = section.sectionDetails
      sectionDate.widgetType = sectionDate.widgetType.type

      return sectionDate

    })

    putApiCall(UPDATE_TEMPLATE(templateDetails?._id), { section: formData }, responseHandler)

  }

  function shiftWidgetPosition(parentDetails, index, action) {

    let sectionDetails = lodash.cloneDeep(parentDetails);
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
        getTemplateDetails()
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
      UPDATE_PAGE(templateDetails?._id, null, 'template'),
      reqiestBody,
      responseHandler
    )
  }

  const getSections = () => {
    return templateDetails?.section?.map(eachSection => {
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
        actionAdd: (sectionInfo) => {

          const widgetType = Object?.values(WIDGET_TYPE).find(eachWidget => eachWidget.type === sectionInfo?.selectedWidgetType)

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
        toggleStatus: (checked, sectionInfo) => { },
        onChangeSelectedWidgetType: (value) => {
          setTemplateSections(prevValue => {
            const updateSections = prevValue?.map((eachSection) => {
              if (prevValue?.sectionDetails?._id === modifiedSection?.sectionDetails?._id) {
                return { ...eachSection, selectedWidgetType: value }
              }

              return eachSection
            })

            return updateSections
          })
        },
        content: <Grid container flexWrap={"wrap"} rowGap={5}>
          {getContent(modifiedSection, handleWidgetModalOpen, confirmDeleteActionHandler, null, shiftWidgetPosition)}
        </Grid>,
        sectionDetails: modifiedSection
      }
    })
  }

  const createSectionHandler = () => {
    setSaveMode(SAVE_MODE.CREATE)
    setSelectedDetails(prevValue => ({ ...prevValue, widgetType: selectedWidgetForCreation }))
  }

  function shiftSection(sourceIndex, targetIndex) {
    if (templateSections && (sourceIndex && targetIndex) !== undefined) {
      const result = swap(templateSections, sourceIndex, targetIndex)
      changePosition(lodash.cloneDeep(result))
      setTemplateSections(result)
    }
  }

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
    saveMode,
    setSaveMode,
    setMode,
    mode,

    templateDetails,
    setTemplateDetails,

    templateSections,
    setTemplateSections,

    selectedWidgetForCreation,
    setSelectedWidgetForCreation,

    selectedDetails,
    setSelectedDetails,

    //method
    selectSectionHandler,
    createSectionHandler,
    handleWidgetModalClose,
    handleWidgetModalOpen,
    getTemplateDetails,
    handleModalClose,
    applyLatestTemplateAllPages,

    loading,
    shiftSection,
    copySection,

    copySectionMode,
    setCopySectionMode,
  }
}

export default useTemplateUpdate
