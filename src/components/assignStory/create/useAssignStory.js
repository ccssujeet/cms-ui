import { useEffect, useState } from 'react'
import useUserList from 'src/hooks/users/useUserList'
import { useForm } from 'react-hook-form'
import useWritingStoryPage from 'src/pages/writing-story/useWritingStoryPage'
import { UPSERT_ASSIGN_STORY } from 'src/services/http/EndPoints'
import { NEWS_TYPE, STORY_TYPE } from 'src/utils/Constants'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'

const useAssignStory = () => {
  // ** States
  const [_, setCategories] = useState()
  const [loading, setLoading] = useState(false)
  const [__, setCategoryObject] = useState()
  const [secondaryTextFound, setSecondaryTextFound] = useState(false)
  const [levelCategories, setLevelCategories] = useState()

  // ** Custom hook
  const { userListResponse } = useUserList()
  const { saveWritingStory } = useWritingStoryPage()
  const storyWritingTranslation = useTranslation(MODULE?.storyWriting)
  const commonFieldsTranslation = useTranslation(MODULE?.commonEntities)

  // ** Variables
  const defaultValues = {
    storyLine: '',
    primaryKeyword: [],
    secondaryKeyword: [],
    writer: '',
    publishedDateTime: '',
    categoryL1: null,
    categoryL2: null,
    categoryL3: null,
    categoryL4: null,
    storyType: STORY_TYPE.REGULAR.value,
    newsType: NEWS_TYPE.BREAKING.value,
    notes: '',
    slug: ''
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue
  } = useForm({ defaultValues })

  const onSubmit = formData => {
    const requestBody = {
      publish_at: formData.publishedDateTime,

      story_type: formData.storyType,
      news_type: formData.newsType,
      assigned_to: formData.writer,

      author: formData.author,

      category_id: formData.categoryL1,
      subcategory_id: formData.categoryL2,
      l3_category_id: formData.categoryL3,
      l4_category_id: formData.categoryL4,

      story_line: formData.storyLine,

      keywords: [...formData.primaryKeyword, ...formData.secondaryKeyword].join(','),
      slug: formData.slug,
      assigned_comment: formData.notes
    }

    saveWritingStory({
      endpoint: UPSERT_ASSIGN_STORY(),
      requestBody: requestBody,
      setLoading: setLoading
    })
  }

  useEffect(() => {
    // Set as default if there is only one value in the category drop down
    if (levelCategories && levelCategories?.l1?.length === 1) {
      setValue('categoryL1', levelCategories?.l1?.[0]?._id)
    }
  }, [levelCategories])

  return {
    loading,
    setLoading,

    control,
    errors,
    handleSubmit,
    onSubmit,
    reset,
    setValue,
    watch,

    setLevelCategories,

    // Categories Setters
    setCategories,
    setCategoryObject,

    // User list response
    userListResponse,

    secondaryTextFound,
    setSecondaryTextFound,

    storyWritingTranslation,
    commonFieldsTranslation
  }
}

export default useAssignStory
