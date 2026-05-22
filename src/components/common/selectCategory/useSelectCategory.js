import { useEffect, useState } from 'react'
import { CATEGORY_TYPE } from 'src/components/categoryManager/list/Constants'
import { GET_CATEGORIES } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { CATEGORY_LEVEL } from 'src/utils/Constants'

const useSelectCategory = props => {
  // ** Props
  const {
    setLoading,
    setLatestCategories,
    setLevelCategories,
    setCategoriesResponse = () => { },
    watch = () => { },
    setValue = () => { },
    setCategoryObject = () => { },
    endpointFilter,
    categoryFieldConfig = {}
  } = props

  // ** States
  const [categories, setCategories] = useState({
    l1: null,
    l2: null,
    l3: null,
    l4: null
  })

  const [categoryL1, setCategoryL1] = useState()
  const [categoryL2, setCategoryL2] = useState()
  const [categoryL3, setCategoryL3] = useState()
  const [categoryL4, setCategoryL4] = useState()

  const [selectAllCategories, setSelectAllCategories] = useState({
    l1: false,
    l2: false,
    l3: false,
    l4: false
  })

  // ** Custom hooks
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  // ** Methods
  const handleToggleSelectAll = (categoryLevel, categoryName, allOptions, onChange) => {
    setSelectAllCategories(prevValue => {
      if (!prevValue[categoryLevel]) {
        setCategories(prevValue => ({ ...prevValue, [categoryLevel]: [...allOptions] }))
        if (setValue) {
          setValue(categoryName, [...allOptions])
        }
        if (onChange && categoryLevel === CATEGORY_TYPE?.l1.level) {
          onChange([...allOptions])
        }
      } else {
        setCategories(prevValue => ({ ...prevValue, [categoryLevel]: [] }))
        if (setValue) {
          setValue(categoryName, [])
        }
        if (onChange && categoryLevel === CATEGORY_TYPE?.l1.level) {
          onChange([])
        }
      }

      return { ...prevValue, [categoryLevel]: !prevValue[categoryLevel] }
    })
  }

  const getCategories = (level, categorySetter, categoryId) => {
    if (setLoading) {
      setLoading(true)
    }

    const responseHandler = {
      onResponseSuccess(response) {
        if (setLoading) {
          setLoading(false)
        }
        categorySetter(response?.data)

        if (setLatestCategories) {
          setLatestCategories(response?.data)
        }
      },
      onResponseFailed() {
        if (setLoading) {
          setLoading(false)
        }
      },
      onResponseError() {
        if (setLoading) {
          setLoading(false)
        }
      }
    }
    getApiCall(
      GET_CATEGORIES({
        level,
        parentId: categoryId
      }),
      responseHandler
    )
  }

  const getCategoryL1 = () => {
    if (setLoading) {
      setLoading(true)
    }

    const responseHandler = {
      onResponseSuccess(response) {
        if (setLoading) {
          setLoading(false)
        }
        setCategoryL1(response?.data)
        setCategoryL2()
        setCategoryL3()
        setCategoryL4()
        if (setLatestCategories) {
          setLatestCategories(response?.data)
        }
        if (setLevelCategories) {
          setLevelCategories({
            l1: response?.data
          })
        }
      },
      onResponseFailed() {
        if (setLoading) {
          setLoading(true)
        }
      },
      onResponseError() {
        if (setLoading) {
          setLoading(true)
        }
      }
    }

    getApiCall(
      GET_CATEGORIES({
        level: CATEGORY_LEVEL.l1,
        storyType: endpointFilter?.l1?.type
      }),
      responseHandler
    )
  }

  // ** Hooks
  useEffect(() => {
    getCategoryL1()
  }, [endpointFilter?.l1?.type])

  useEffect(() => {
    if (
      categoryL1 &&
      categoryL2 &&
      categoryL3 &&
      categories?.l1 &&
      categories?.l2 &&
      categories?.l3 &&
      !categoryL4 &&
      categoryFieldConfig?.categoryL4?.visibility
    ) {
      getCategories(CATEGORY_LEVEL.l4, setCategoryL4, categories?.l3)
    } else if (
      categoryL1 &&
      categoryL2 &&
      categories?.l1 &&
      categories?.l2 &&
      !categoryL3 &&
      categoryFieldConfig?.categoryL3?.visibility
    ) {
      getCategories(CATEGORY_LEVEL.l3, setCategoryL3, categories?.l2)
    } else if (categoryL1 && categories?.l1 && !categoryL2 && categoryFieldConfig?.categoryL2?.visibility) {
      getCategories(CATEGORY_LEVEL.l2, setCategoryL2, categories?.l1)
    }
  }, [categories])

  useEffect(() => {
    if (watch('categoryL1')) {
      setCategories(prevValue => ({ ...prevValue, l1: watch('categoryL1') }))
    }
  }, [watch('categoryL1'), categoryL1])

  useEffect(() => {
    if (watch('categoryL2') && categoryL2) {
      setCategories(prevValue => ({ ...prevValue, l2: watch('categoryL2') }))
    }
  }, [watch('categoryL2'), categoryL2])

  useEffect(() => {
    if (watch('categoryL3') && watch('categoryL2') && categoryL3 && categoryL2) {
      setCategories(prevValue => ({ ...prevValue, l3: watch('categoryL3') }))
    }
  }, [watch('categoryL3'), categoryL3])

  useEffect(() => {
    if (setCategoriesResponse) {
      setCategoriesResponse(prevValue => ({ ...prevValue, l1: categoryL1 }))
      setCategoryObject(prevValue => ({
        ...prevValue,
        l1: categoryL1?.find(eachCategory => eachCategory?._id === watch('categoryL1'))
      }))
    }
  }, [categoryL1])

  return {
    // Category state & setter
    categories,
    setCategories,

    // Category List
    categoryL1,
    categoryL2,
    categoryL3,
    categoryL4,

    setCategoryL2,
    setCategoryL3,
    setCategoryL4,

    handleToggleSelectAll,

    selectAllCategories,
    setSelectAllCategories,

    commonEntitiesTranslation
  }
}

export default useSelectCategory
