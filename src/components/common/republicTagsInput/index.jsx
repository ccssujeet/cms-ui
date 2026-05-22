import { TagsInput } from 'react-tag-input-component'
import { TAG_SEPARATORS } from 'src/components/writingStory/utils/Constants'
import { useAuth } from 'src/hooks/useAuth'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { REGEX_HELPER, removeSpecialChars } from 'src/utils'
import { LANGUAGE } from 'src/utils/Constants'

const RepublicTagsInput = props => {
  // ** Custom Hooks
  const commonFieldsTranslation = useTranslation(MODULE?.commonEntities)
  const { domain: language } = useAuth()?.user

  // ** Props
  const { value = [], onChange = () => { }, placeHolder = commonFieldsTranslation?.keywords, ...restProps } = props

  // ** Variables
  const MAX_KEYWORD_LIMIT = 10

  // ** Methods
  const handleBeforeAddValidate = (enterKeyword, keywords) => {
    const filteredKeyword = enterKeyword?.toLowerCase()?.trim()
    const allowedDomainForValidation = [LANGUAGE.ENGLISH.value, LANGUAGE.RBUSINESS.value]

    if (allowedDomainForValidation?.includes(language[0]) ? REGEX_HELPER?.allowedTextAndNumber?.test(filteredKeyword) : true) {
      return (
        keywords.length < MAX_KEYWORD_LIMIT &&
        keywords?.every(eachItem => eachItem?.toLowerCase()?.trim() !== filteredKeyword)
      )
    }

    return false
  }

  const handleOnChange = keywords => {
    if (onChange) {
      let latestAddedKeyword = keywords[keywords?.length - 1]
      let finalKeywords = []
      if (latestAddedKeyword && latestAddedKeyword?.indexOf(',') > -1) {
        let splitPastedKeywords = []

        keywords?.pop() // Removed the last element
        splitPastedKeywords = latestAddedKeyword?.replace(/,\s*$/, '')?.split(',')

        const updatedKeywords = [...keywords, ...splitPastedKeywords]

        const filteredKeywords = updatedKeywords
          ?.filter((_, index) => index < MAX_KEYWORD_LIMIT)
          ?.map(eachKeyword => removeSpecialChars(eachKeyword))

        finalKeywords = [...new Set(filteredKeywords)]
      } else {
        const filteredKeywords = keywords?.map(eachKeyword => removeSpecialChars(eachKeyword))
        finalKeywords = [...new Set(filteredKeywords)]
      }
      onChange(finalKeywords)
    }
  }

  return (
    <TagsInput
      {...restProps}
      value={value}
      classNames={'rti--container'}
      isEditOnRemove
      separators={TAG_SEPARATORS}
      beforeAddValidate={handleBeforeAddValidate}
      onChange={handleOnChange}
      placeHolder={placeHolder}
    />
  )
}

export default RepublicTagsInput
