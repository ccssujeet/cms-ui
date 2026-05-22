import { useForm } from 'react-hook-form'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { generatePinBannerJson, getFormFields } from './Constants'
import { useEffect, useState } from 'react'
import { commonFieldConfigRequestGenerator, commonFieldSetValues } from 'src/components/templateManager/Constants'
import { SAVE_MODE } from 'src/utils/Constants'
import { CREATE_PAGE_SECTION, UPDATE_PAGE } from 'src/services/http/EndPoints'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { isNonEmptyArray } from 'src/utils'
import { useRef } from 'react'
import { MediaModalModeType } from 'src/components/writingStory/media/mediaModal'

const usePinBannerWidgetModal = props => {

    // ** Props
    const { type, mode, open, widgetDetails, handleClose, pageDetails, getPageDetails } = props

    // ** Custom Hooks
    const pinBannerTranslation = useTranslation(MODULE.commonEntities)?.pinBanner

    // ** States
    const [scrollToEnd, setScrollToEnd] = useState(false)
    const [formFields, setFormFields] = useState(getFormFields(mode, pinBannerTranslation))
    const [pickedMedia, setPickedMedia] = useState({ image: {}, video: {} })
    const [selectedVideoField, setSelectedVideoField] = useState({ name: '', index: '' })
    const [mediaModalType, setMediaModalType] = useState()
    const ref = useRef(null)

    // ** Default Values
    const defaultValues = { title: '' }

    // ** Hooks
    const { control, handleSubmit, formState: { errors }, reset, watch, setValue } = useForm({ defaultValues })

    // ** Methods
    const resetFormFieldsCloseModal = () => {
        reset()
        handleClose()
    }

    const setInitialValues = details => {

        if (isNonEmptyArray(details?.bannerInfo)) {
            const bannerInfo = details?.bannerInfo.map((eachItem, index) => {
                return generatePinBannerJson({
                    image: eachItem?.image,
                    buttonUrl: eachItem?.buttonUrl,
                    buttonText: eachItem?.buttonText,
                    activeImage: eachItem?.activeImage,
                    videoSourceUrl: eachItem?.video?.source_url,
                    videoId: eachItem?.video?.id,
                    videoImage: eachItem?.video?.image
                })
            })
            bannerInfo?.forEach((eachinfo, index) => {
                eachinfo?.fields?.forEach(eachFieldInfo => {
                    setValue(`${eachFieldInfo.name}${index}`, details?.bannerInfo?.[index]?.[eachFieldInfo.key])
                })
            }, {})

            setFormFields(getFormFields(mode, pinBannerTranslation, bannerInfo))

        } else {
            const bannerInfo = Array.from(Array(1)).map((eachItem, index) => {
                return generatePinBannerJson({
                    image: null,
                    buttonUrl: null,
                    buttonText: null,
                    activeImage: null,
                    videoSourceUrl: null,
                    videoId: null,
                    videoImage: null
                })
            })

            setFormFields(getFormFields(mode, pinBannerTranslation, bannerInfo))
        }

        if (widgetDetails) {
            commonFieldSetValues(formFields, widgetDetails, setValue)
            setValue(formFields?.widgetType?.name, widgetDetails?.widgetType?.type)
        }
    }

    const onSubmit = formData => {
        if (mode === SAVE_MODE.UPDATE) {
            performUpdate(formData)
        } else if (mode === SAVE_MODE.CREATE) {
            performCreate(formData)
        }
    }

    const performUpdate = formData => {
        const responseHandler = {
            onResponseSuccess(response) {
                resetFormFieldsCloseModal()
                getPageDetails()
            }
        }
        if (type === 'PAGE') {
            putApiCall(UPDATE_PAGE(pageDetails?._id, widgetDetails?.parentWidgetType?.endpointKey), generateRequestBody(formData), responseHandler)
        } else {
            putApiCall(UPDATE_PAGE(pageDetails?._id, widgetDetails?.parentWidgetType?.endpointKey, 'template'), generateRequestBody(formData), responseHandler)
        }
    }

    const performCreate = formData => {
        const responseHandler = {
            onResponseSuccess(response) {
                resetFormFieldsCloseModal()
                getPageDetails()
            }
        }
        if (type === 'PAGE') {
            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, widgetDetails?.updatePinGroup), generateRequestBody(formData), responseHandler)

        } else {
            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, widgetDetails?.updatePinGroup, 'template'), generateRequestBody(formData), responseHandler)
        }
    }

    const generateRequestBody = formData => {

        const generatePinEmbedInfoRequest = () => {
            return formFields.bannerInfo.reduce((finalValue, currentValue, index) => {
                finalValue.push({
                    image: formData[currentValue.name + index]?.value ?? currentValue?.value,
                    ...currentValue.fields.reduce((finalFieldValue, currentFieldvalue) => {
                        finalFieldValue[currentFieldvalue.name] = currentFieldvalue.value

                        return finalFieldValue
                    }, {})
                })

                return finalValue
            }, [])
        }

        const getId = () => {
            if (widgetDetails?.parentWidgetId) {
                //Parent widget id is the main section id
                return { sectionId: widgetDetails?.parentWidgetId, groupId: widgetDetails?._id ?? widgetDetails?.id }
            } else {
                return { sectionId: widgetDetails?._id ?? widgetDetails?.id }
            }
        }

        return {
            ...getId(),

            [formFields?.title?.name]: formData[formFields?.title?.name],
            [formFields?.widgetType?.name]: widgetDetails?.widgetType?.type,
            bannerInfo: generatePinEmbedInfoRequest(),

            // Common fields
            ...commonFieldConfigRequestGenerator(formFields, formData)
        }
    }


    const addBannerHandler = () => {

        if (!formFields?.bannerInfo) {
            return
        }
        const bannerInfo = [...formFields?.bannerInfo]
        bannerInfo.push(generatePinBannerJson({
            image: '',
            buttonUrl: '',
            buttonText: '',
            activeImage: '',
            videoSourceUrl: '',
            videoId: '',
            videoImage: ''

        }))
        setFormFields({ ...formFields, bannerInfo: bannerInfo })

        setScrollToEnd(!scrollToEnd)

    }


    const removeBannerHandler = removedBannerInfo => {
        setFormFields({
            ...formFields,
            bannerInfo: formFields?.bannerInfo?.filter(eachItem => eachItem.id !== removedBannerInfo.id)
        })
    }


    const updateBannerFormFields = (value, bannerInfoIndex, fieldIndex) => {
        if (fieldIndex === undefined) {
            // Update image
            formFields.bannerInfo[bannerInfoIndex].newValue = value
            formFields.bannerInfo[bannerInfoIndex] = {
                ...formFields.bannerInfo[bannerInfoIndex],
                value: value
            }
            setFormFields({ ...formFields })
        } else {
            // Update Fields
            const fieldIndexKey = formFields.bannerInfo[bannerInfoIndex].fields.findIndex(field => field.name == fieldIndex);
            if (fieldIndexKey > -1) {
                formFields.bannerInfo[bannerInfoIndex].fields[fieldIndexKey].newValue = value
                formFields.bannerInfo[bannerInfoIndex].fields[fieldIndexKey].value = value
            }
            formFields.bannerInfo[bannerInfoIndex].fields[fieldIndex] = {
                ...formFields.bannerInfo[bannerInfoIndex],
                value: value
            }
            setFormFields({ ...formFields })
        }

    }


    const scrollToBottom = () => {
        ref.current?.scrollIntoView({ behavior: 'smooth' })
    }

    const imageUploadHandler = () => {
        if (mediaModalType == MediaModalModeType.VIDEO) {
            setMediaModalType(false)
            setValue(selectedVideoField.name, pickedMedia?.video)
            updateBannerFormFields(pickedMedia?.video, selectedVideoField.index, selectedVideoField.name.slice(0, -1))
        }

        if (mediaModalType == MediaModalModeType.IMAGE) {
            setMediaModalType(false)
            setValue(selectedVideoField.name, pickedMedia?.image?.url)
            updateBannerFormFields(pickedMedia?.image?.url, selectedVideoField.index, selectedVideoField.name.slice(0, -1))
        }
    }


    useEffect(() => {
        if (open && widgetDetails) {
            setInitialValues(widgetDetails)
        }
    }, [open])

    useEffect(() => {
        scrollToBottom()
    }, [scrollToEnd])

    return {
        formFields,
        ref,
        control,
        handleSubmit,
        errors,
        reset,
        watch,
        setValue,

        onSubmit,

        addBannerHandler,
        removeBannerHandler,
        updateBannerFormFields,
        scrollToBottom,

        pinBannerTranslation,
        resetFormFieldsCloseModal,

        pickedMedia,
        setPickedMedia,
        selectedVideoField,
        setSelectedVideoField,
        mediaModalType,
        setMediaModalType,
        imageUploadHandler
    }
}

export default usePinBannerWidgetModal