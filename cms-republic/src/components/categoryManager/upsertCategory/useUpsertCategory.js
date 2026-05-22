import { useForm } from 'react-hook-form'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { useEffect, useState } from 'react'
import { TEMPLATE, UPSERT_CATEGORY, VENDER_CATEGORY } from '../../../services/http/EndPoints'
import { useTheme } from '@mui/material/styles'
import { successMsgWithRedirect } from '../../../helper/alert-message'
import { useRouter } from 'next/router'
import { CATEGORY_LEVEL, HTTP_STATUS_CODE, SAVE_MODE } from 'src/utils/Constants'
import { defaultColor, defaultFontColor, formField, TYPE_LIST } from './Constants'
import { useAuth } from 'src/hooks/useAuth'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { swap } from 'react-grid-dnd'
import { v4 as uuid } from 'uuid'
import { NAVIGATION_BAR_TYPE } from './layouts/navigation/upsertModal/constants'
import { isNonEmptyObject } from 'src/utils'

export const useUpsertCategory = props => {
  // ** Props
  const { setMode, mode, upsertCategoryType, categoryDetails, getCategoriesListResponse } = props

  // ** Custom hooks
  const theme = useTheme()
  const router = useRouter()
  const { role } = useAuth()?.user
  const categoryTranslation = useTranslation(MODULE.categoryManagement)

  // ** States
  const [_, setCategories] = useState()
  const [loading, setLoading] = useState(false)
  const [mediaModalType, setMediaModalType] = useState()
  const [color, setColor] = useState(defaultColor)
  const [fontColor, setFontColor] = useState(defaultFontColor)
  const [selectedCategoryInfo, setSelectedCategoryInfo] = useState()

  const [templateList, setTemplateList] = useState([])
  const [vendorCategries, setVendorCategries] = useState([])
  const [activeimage, setActiveImage] = useState('')

  const [pickedMedia, setPickedMedia] = useState({
    image: {}
  })

  // ** Variables
  const defaultValues = {
    [formField.name.name]: '',
    [formField.frontend_name.name]: '',
    [formField.slug.name]: '',

    [formField.meta_title.name]: '',
    [formField.meta_description.name]: '',
    [formField.meta_keywords.name]: [],

    [formField.publish.name]: '1',
    [formField.enable.name]: '1',
    [formField.visible.name]: '1',

    [formField.color_code.name]: defaultColor,
    [formField.font_color.name]: defaultFontColor,

    categoryL1: '',
    categoryL2: '',
    categoryL3: '',
    categoryL4: '',

    [formField.image.name]: '',
    [formField.bannerImage.name]: '',

    [formField.titleImage.name]: '',
    [formField.mobileBannerImage.name]: '',
    [formField.appBannerImage.name]: '',

    [formField.bannerRedirectUrl.name]: '',

    [formField.menu_title.name]: '',
    [formField.showInHamburger.name]: false,
    [formField.showInTopNav.name]: false,

    [formField.position.name]: '',
    [formField.description.name]: '',
    [formField.isPinable.name]: false,
    [formField.type.name]: [],
    [formField.template.name]: '',
    [formField.alternatCategoryName.name]: [],

    [formField.redirect_url.name]: '',
    [formField.status_code.name]: '',

  }

  const statusCodeList = Object.keys(HTTP_STATUS_CODE)?.filter(key => HTTP_STATUS_CODE?.[key]?.visibleInCategory).map((key) => ({
    label: `${HTTP_STATUS_CODE[key].value} - ${HTTP_STATUS_CODE[key].display}`,
    value: HTTP_STATUS_CODE[key].value?.toString(),
  }))

  // ** Methods
  const categoryModalCloseHandler = () => {
    resetForm()
    setMode(undefined)
    setLoading(false)
    setSelectedCategoryInfo()
  }

  const handleMediaModalClose = () => {
    setMediaModalType(undefined)
  }

  const handleMediaUpload = (_, selectedMedia) => {
    setMediaModalType(undefined)
    if (isNonEmptyObject(selectedMedia?.image)) {
      setValue(activeimage, selectedMedia?.image)
      clearErrors(activeimage)
    }
  }

  const resetForm = () => {
    reset(defaultValues)
    setPickedMedia({ image: {} })
  }

  const generatePayload = formData => {
    const getStoryTypes = () => {
      if (formData?.[formField.type.name]?.length) {
        const storyTypes = formData?.[formField.type.name]
        const articleIndex = storyTypes.indexOf(TYPE_LIST.ARTICLE.value)
        if (articleIndex !== -1) {
          const filteredTypes = storyTypes.filter(storyType => storyType !== TYPE_LIST.ARTICLE.value)

          return { [formField.type.name]: [...filteredTypes, ...TYPE_LIST.ARTICLE.clubbedValues] }
        }

        return { [formField.type.name]: storyTypes.filter(type => !TYPE_LIST.ARTICLE.clubbedValues.includes(type)) }
      }
    }

    const getCategoryLevelAndParentId = () => {
      if (upsertCategoryType?.level === 'l1') {
        return { level: CATEGORY_LEVEL[upsertCategoryType?.level] }
      }
      if (upsertCategoryType?.level === 'l2') {
        return { parentId: formData?.categoryL1, level: CATEGORY_LEVEL[upsertCategoryType?.level] }
      }
      if (upsertCategoryType?.level === 'l3') {
        return { parentId: formData?.categoryL2, level: CATEGORY_LEVEL[upsertCategoryType?.level] }
      }
      if (upsertCategoryType?.level === 'l4') {
        return {
          parentId: formData?.categoryL3,
          level: CATEGORY_LEVEL[upsertCategoryType?.level]
        }
      }
    }

    return {
      ...formData,
      [formField.menu_title.name]: formData?.[formField.menu_title.name] ?? formData?.[formField.frontend_name.name],
      [formField.meta_keywords.name]: [...formData?.[formField.meta_keywords.name]].join(','),
      [formField.publish.name]: formData?.[formField.enable?.name],

      image: getValues(formField.image.name),
      bannerImage: getValues(formField.bannerImage.name),

      titleImage: getValues(formField.titleImage.name),
      mobBannerImage: getValues(formField.mobileBannerImage.name),
      appBannerImage: getValues(formField.appBannerImage.name),

      ...getStoryTypes(),
      ...getCategoryLevelAndParentId(),

      [NAVIGATION_BAR_TYPE.SUB.key]: selectedCategoryInfo?.[NAVIGATION_BAR_TYPE.SUB.key]?.map(eachItem => {
        delete eachItem['key']

        return eachItem
      })
    }
  }

  const performCreateCategory = requestBody => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(_) {
        categoryModalCloseHandler()
        getCategoriesListResponse()
        successMsgWithRedirect(`${upsertCategoryType?.display} created.`, router)
      },
      onResponseFailed(errors) {
        setLoading(false)
        if (errors) {
          Object.keys(errors)?.forEach(fieldName => {
            setError(fieldName, {
              type: 'manual',
              message: errors[fieldName]
            })
          })
        }
      },
      onResponseError() {
        setLoading(false)
      }
    }

    postApiCall(UPSERT_CATEGORY(), requestBody, responseHandler)
  }

  const performUpdateCategory = requestBody => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(_) {
        categoryModalCloseHandler()
        getCategoriesListResponse()
        successMsgWithRedirect(`${upsertCategoryType?.display} updated.`, router)
      },
      onResponseFailed(errors) {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    putApiCall(UPSERT_CATEGORY(categoryDetails?._id), requestBody, responseHandler)
  }

  const onSubmit = formData => {
    if (mode?.type === SAVE_MODE.CREATE.type) {
      performCreateCategory(generatePayload(formData))
    } else if (mode?.type === SAVE_MODE.UPDATE.type) {
      performUpdateCategory(generatePayload(formData))
    }
  }

  const initializeFormFields = () => {
    const getStoryTypeArray = () => {
      if (categoryDetails?.type?.length) {
        const filteredValues = categoryDetails?.type?.filter(storyType =>
          TYPE_LIST.ARTICLE.clubbedValues.includes(storyType)
        )

        if (filteredValues.length) {
          const filteredTypes = categoryDetails?.type.filter(type => !TYPE_LIST.ARTICLE.clubbedValues.includes(type))
          if (filteredTypes.length) {
            return [...filteredTypes, TYPE_LIST.ARTICLE.value]
          } else {
            return [TYPE_LIST.ARTICLE.value]
          }
        } else {
          return categoryDetails.type
        }
      }
    }

    const sabNavigationList = categoryDetails?.[NAVIGATION_BAR_TYPE.SUB.key]?.map(eachItem => {
      eachItem['key'] = uuid()

      return eachItem
    })

    const topNavigationList = categoryDetails?.[NAVIGATION_BAR_TYPE.TOP.key]?.map(eachItem => {
      eachItem['key'] = uuid()

      return eachItem
    })

    setSelectedCategoryInfo({
      ...categoryDetails,
      [NAVIGATION_BAR_TYPE.SUB.key]: sabNavigationList ?? [],
      [NAVIGATION_BAR_TYPE.TOP.key]: topNavigationList ?? []
    })

    setValue(formField.meta_description.name, categoryDetails?.meta_description)
    setValue(formField.meta_title.name, categoryDetails?.meta_title)
    setValue(formField.meta_keywords.name, categoryDetails?.meta_keywords?.split(','))
    setValue(formField.slug.name, categoryDetails.slug)
    setValue(formField.frontend_name.name, categoryDetails?.frontend_name)
    setValue(formField.color_code.name, categoryDetails?.color_code ?? defaultColor)
    setValue(formField.font_color.name, categoryDetails?.font_color ?? defaultFontColor)

    setValue(formField.image.name, categoryDetails?.image)
    setValue(formField.bannerImage.name, categoryDetails?.bannerImage)

    setValue(formField.titleImage.name, categoryDetails?.titleImage)
    setValue(formField.mobileBannerImage.name, categoryDetails?.mobBannerImage)
    setValue(formField.appBannerImage.name, categoryDetails?.appBannerImage)

    setValue(formField.bannerRedirectUrl.name, categoryDetails?.[formField.bannerRedirectUrl.name] || '')

    setValue(formField.name.name, categoryDetails?.name)
    categoryDetails?.categoryId && setValue('categoryL1', categoryDetails.categoryId)
    categoryDetails?.sub_categoryId && setValue('categoryL2', categoryDetails?.sub_categoryId)
    categoryDetails?.l3_categoryId && setValue('categoryL3', categoryDetails?.l3_categoryId)
    categoryDetails?.l4_categoryId && setValue('categoryL4', categoryDetails?.l4_categoryId)

    setValue(formField.enable.name, categoryDetails.enable ? 1 : 0)
    setValue(formField.publish.name, categoryDetails.publish ? 1 : 0)
    setValue(formField.visible.name, categoryDetails.visible ? 1 : 0)

    setValue(formField.menu_title.name, categoryDetails?.menu_name || '')
    setValue(formField.showInTopNav.name, categoryDetails?.showInTopNav)
    setValue(formField.showInHamburger.name, categoryDetails?.showInHamburger)

    setValue(formField.position.name, categoryDetails?.position || '')
    setValue(formField.description.name, categoryDetails?.description || '')

    setValue(formField.type.name, getStoryTypeArray() || [])
    setValue(formField.template.name, categoryDetails?.template || '')
    setValue(formField.alternatCategoryName.name, categoryDetails?.alternatCategoryName || '')
    setValue(formField.isPinable.name, categoryDetails?.isPinable || false)

    setValue(formField.redirect_url.name, categoryDetails?.redirect_url || '')
    setValue(formField.status_code.name, categoryDetails?.status_code || '')

  }

  const dragAndDropHandler = (sourceId, sourceIndex, targetIndex) => {
    if ((sourceId && sourceIndex && targetIndex) !== undefined) {
      const result = swap(selectedCategoryInfo?.[sourceId], sourceIndex, targetIndex)

      setSelectedCategoryInfo(prevValue => ({ ...prevValue, [sourceId]: result }))
    }
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
    getValues,
    setError,
    clearErrors
  } = useForm({ defaultValues })

  // GET API CALL
  const getLemplateList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTemplateList(response?.data)
      }
    }
    getApiCall(TEMPLATE({}), responseHandler)
  }

  const getVendorCategories = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setVendorCategries(response?.data)
      }
    }
    getApiCall(VENDER_CATEGORY, responseHandler)
  }

  useEffect(() => {
    getVendorCategories()
    getLemplateList()
  }, [])
  useEffect(() => {
    if (mode === SAVE_MODE.UPDATE && categoryDetails) {
      initializeFormFields()
    }
  }, [categoryDetails, mode])

  useEffect(() => {
    if (watch(formField.type.name)) {
      setValue(formField.template.name, TYPE_LIST?.[watch(formField.type.name)]?.template?.value)
      setValue(formField.isPinable.name, TYPE_LIST?.[watch(formField.type.name)]?.pinable?.value)
    }
  }, [watch(formField.type.name)])

  return {
    loading,

    control,
    handleSubmit,
    errors,
    watch,
    getValues,
    reset,
    setValue,

    pickedMedia,
    setPickedMedia,
    mediaModalType,
    setMediaModalType,

    categoryModalCloseHandler,
    setCategories,

    handleMediaModalClose,
    handleMediaUpload,
    onSubmit,

    theme,
    color,
    setColor,
    fontColor,
    setFontColor,

    resetForm,

    role,

    categoryTranslation,

    dragAndDropHandler,
    selectedCategoryInfo,
    setSelectedCategoryInfo,
    templateList,
    vendorCategries,

    setLoading,

    activeimage,
    setActiveImage,

    statusCodeList
  }
}
