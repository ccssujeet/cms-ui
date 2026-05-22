import { LANGUAGE } from '../utils/Constants'

export const useTranslation = moduleKey => {
  // const userInfo = useAuth()?.user
  const userLanguage = Object.values(LANGUAGE).find(eachLang => eachLang.value === LANGUAGE.ENGLISH.value)

  if (moduleKey) {
    // return Object.values(LANGUAGE).find(eachLang => eachLang.value === userInfo?.domain?.[0])?.translations?.[moduleKey]

    return userLanguage?.translations?.[moduleKey]
  }

  // return Object.values(LANGUAGE).find(eachLang => eachLang.value === userInfo?.domain?.[0])?.translations

  return userLanguage?.translations
}
