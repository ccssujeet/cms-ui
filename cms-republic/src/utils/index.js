import { getRuntimeEnv } from 'src/utils/runtimeEnv'
import { TextField } from '@mui/material'
import { forwardRef } from 'react'
import { getApiCall } from 'src/services/http/HttpClient'
import { CATEGORY_LEVEL, IMAGE_ASPECT_RATIO, IMAGEKIT_BASE_URL, LANGUAGE, REPUBLIC_LOGO_PATH, STORY_TYPE, USER_ROLE } from './Constants'
import slug from 'slug'
import axios from 'axios'
import { centerCropImage } from '../components/ImageBankManager/CropImageTool/DefaultCenterCrop'

export const CustomInput = forwardRef((props, ref) => {
  return (
    <TextField
      {...props}
      fullWidth
      type='text'
      inputRef={ref}
      label={props.label}
      autoComplete='one-time-code'
      inputProps={{
        autoComplete: 'one-time-code'
      }}
    />
  )
})

export const urlToObject = imageUrl => {
  const responseHandler = {
    onResponseSuccess(response) {
      const blob = response.blob()

      return new File([blob], 'image.jpeg', { type: blob.type })
    }
  }

  return getApiCall(imageUrl, responseHandler, { 'Access-Control-Allow-Origin': '*' })
}

export const urlToObjectFile = async (url, imageName) => {
  const response = await axios.get(url, { headers: { lang: false, authorization: false }, responseType: 'blob' })
  const blobData = response.data

  // Create a File object from the Blob
  return new File([blobData], imageName, { type: 'application/octet-stream' })
}

export const processAllCenterCrop = async (fileObject, fileName) => {
  const aspectRatioFiles = await Promise.all(
    Object.values(IMAGE_ASPECT_RATIO).map(async aspectRatioItem => {
      const copyOfFile = new File([fileObject], fileName)
      try {
        const croppedImage = await centerCropImage(copyOfFile, aspectRatioItem.value)

        return {
          aspectRatio: aspectRatioItem,
          file: Object.assign(new File([croppedImage], fileName, { type: 'image/webp' }), {
            aspectRatio: aspectRatioItem.key
          })
        }
      } catch (error) {
        return null
      }
    })
  )

  return aspectRatioFiles.filter(item => item !== null)
}

export const SIZE_TYPE = { KB: 'kb', MB: 'mb', GB: 'gb', TB: 'tb' }

export const IMAGE_SIZE_LIMIT = (limit, sizeType) => {
  const display = `${limit}${sizeType}`
  let value = limit

  if (sizeType === SIZE_TYPE.KB) {
    value *= 1000 // Convert to bytes
  } else if (sizeType === SIZE_TYPE.MB) {
    value *= 1000000 // Convert to bytes
  } else if (sizeType === SIZE_TYPE.GB) {
    value *= 1000000000 // Convert to bytes
  } else if (sizeType === SIZE_TYPE.TB) {
    value *= 1000000000000 // Convert to bytes
  }

  return {
    display,
    value
  }
}

export const getTextFromHtml = (html = '') => {
  let divContainer = document.createElement('div')
  divContainer.innerHTML = html

  return divContainer.textContent || divContainer.innerText || ''
}

export const getFullImageUrl = (imagePath, isImageKit) => {
  if (isImageKit) {
    return `${IMAGEKIT_BASE_URL}${imagePath}`
  } else {
    return `${getRuntimeEnv('NEXT_PUBLIC_IMAGE_DOMAIN_URL')}${imagePath}`
  }
}

export const generateAspectRatioImageURL = (imageInfo, aspectRatio = IMAGE_ASPECT_RATIO['16_9'].key) => {
  if (imageInfo?.versions !== undefined) {
    if (imageInfo?.versions?.[aspectRatio]?.filePath) {
      return getFullImageUrl(imageInfo?.versions?.[aspectRatio]?.filePath)
    } else if (imageInfo?.versions?.['file']?.filePath) {
      return getFullImageUrl(imageInfo?.versions?.['file']?.filePath)
    } else {
      return REPUBLIC_LOGO_PATH
    }
  } else if (imageInfo?.promo_small) {
    return getFullImageUrl(imageInfo.promo_small)
  } else if (imageInfo?.filePath) {
    return getFullImageUrl(imageInfo.filePath)
  } else if (imageInfo?.media) {
    return getFullImageUrl(imageInfo?.media)
  } else if (imageInfo) {
    return getFullImageUrl(imageInfo) //Direct URL
  } else {
    return REPUBLIC_LOGO_PATH
  }
}

export const getLanguageFullName = lang => {
  switch (lang) {
    case 'E':
      return 'English'

    case 'H':
      return 'Hindi'

    case 'B':
      return 'Bangla'

    default:
      return '_english'
  }
}

export const isNonEmptyArray = value => {
  return Array.isArray(value) && value?.length > 0
}

export const isNonEmptyObject = value => {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && Object.keys(value).length > 0
}

export const getTime = value => {
  if (value) {
    return new Date(value).toLocaleTimeString([], {
      hourCycle: 'h23',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }
}

export const getLatestSelectedCategoryLevelAndId = categories => {
  if (categories) {
    return Object.entries(categories).reduce((finalCategory, currentCategory) => {
      if (currentCategory[1]) {
        finalCategory = {}
        finalCategory = {
          categoryLevel: CATEGORY_LEVEL[currentCategory[0]],
          categoryId: currentCategory[1]
        }
      } else {
        return finalCategory
      }

      return finalCategory
    }, {})
  }
}

export const getLatestSelectedCategoryKeyAndCategoryId = categories => {
  if (categories) {
    return Object.entries(categories).reduce((finalCategory, currentCategory, index) => {
      if (currentCategory[1]) {
        finalCategory = {}
        finalCategory = {
          key: currentCategory[0],
          categoryId: currentCategory[1]
        }
      } else {
        return finalCategory
      }

      return finalCategory
    }, {})
  }
}

export const setTypographyLineLimit = (lineLimit = 3) => {
  return {
    display: '-webkit-box',
    overflow: 'hidden',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: lineLimit
  }
}

export const filterSelectedUnselectedData = (data, pinnedData = []) => {
  //Data - Mixed data (selected and unselected) - TYPE (array) [ {story details} ,{story details}]
  //Pinned data - only pinned data - TYPE (array of string eg. ['storyid1', 'storyid2' ...])

  if (pinnedData?.length === 0) {
    return {
      selected: [],
      unselected: data
    }
  }
  const finalPinnedData = pinnedData?.map(datum => (typeof datum === 'object' ? datum?.id ?? datum?._id : datum))

  return data?.reduce(
    (finalData, eachDatum) => {
      const pinnedIndex = finalPinnedData.indexOf(eachDatum?._id)
      if (pinnedIndex != -1) {
        finalData.selected[pinnedIndex] = eachDatum
      } else {
        finalData?.unselected?.push(eachDatum)
      }

      return finalData
    },
    {
      selected: [],
      unselected: []
    }
  )
}

export const getLatestMaxStoriesCount = (maxStoriesCount, pinnedStoriesCount) => {
  const latestRemainingStoryCount = maxStoriesCount - pinnedStoriesCount
  if (latestRemainingStoryCount < 0 || isNaN(latestRemainingStoryCount)) {
    return 0
  }

  return latestRemainingStoryCount
}

export function createImageFileName(filename, textToAdd) {
  const lastIndex = filename.lastIndexOf('.')
  if (lastIndex !== -1) {
    return filename.slice(0, lastIndex) + '_' + textToAdd + filename.slice(lastIndex)
  }

  return filename + textToAdd
}

export const REGEX_HELPER = {
  email:
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  url: /(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z]{2,}(\.[a-zA-Z]{2,})(\.[a-zA-Z]{2,})?\/[a-zA-Z0-9]{2,}|((https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z]{2,}(\.[a-zA-Z]{2,})(\.[a-zA-Z]{2,})?)|(https:\/\/www\.|http:\/\/www\.|https:\/\/|http:\/\/)?[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}\.[a-zA-Z0-9]{2,}(\.[a-zA-Z0-9]{2,})?/g,
  allowedTextAndNumber: /^[\p{L}\p{M}0-9 _',\-.]+$/u
}

export const removeSpecialChars = str => {
  return str.replace(/^[^a-zA-Z0-9\u0080-\uFFFF\s()]+|[^a-zA-Z0-9\u0080-\uFFFF\s()]+$/g, '');
}

export function checkPermissionForModule(resource, action, userPermissions, role) {
  const permission = userPermissions?.find(perm => perm?.resource === resource)

  if (permission) {
    return role !== USER_ROLE.EDITOR.key
  }

  return false
}

export const getWordAndCharaterCount = value => {
  if (value) {
    return {
      word: getTextFromHtml(value)?.split(/\s+/)?.filter(Boolean)?.length,
      char: getTextFromHtml(value)?.length
    }
  } else {
    return {
      word: 0,
      char: 0
    }
  }
}

export const getOptionalOrMandatoryLabel = (label, isOptional) => {
  if (isOptional) {
    return `${label} (optional)`
  } else {
    return label
  }
}

export const generateSlug = (value, storyType, date, slugId) => {
  let title = ''
  title = value?.replace(/(\s)'/g, '$1-')
  title = value?.replace(/([^'])'/g, '$1-')
  if (storyType === STORY_TYPE.LIVE_BLOG.value) {
    title = title + '-live-news'
  }

  const generatedSlug = slug(title.trim(), { lower: true, remove: /[*+~.()'"!:@]/g })?.replace(/\/$/, '')

  if (date) {
    const currentDate = new Date(date)

    const formattedDate = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(currentDate.getDate()).padStart(2, '0')}`

    return `${generatedSlug}-${formattedDate}${slugId ? `-${slugId}` : ''}`
  }

  return generatedSlug
}

//create a function which will replace spaces with - and remove special characters and lowercase the string
export const generateSlugWithSpecialChars = value => {
  let title = ''
  title = value?.replace(/(\s)'/g, '$1-')
  title = value?.replace(/([^'])'/g, '$1-')

  return slug(title.trim(), { lower: true, remove: /[*+~.()'"!:@]/g })
}

export function renameBlob(blob, newFileName, type) {
  return new File([blob], generateSlugWithSpecialChars(newFileName) + '.' + type, {
    type: 'image/webp',
    lastModified: Date.now()
  });
}

export const reorder = (list, startIndex, endIndex) => {
  const result = Array.from(list)
  const [removed] = result.splice(startIndex, 1)
  result.splice(endIndex, 0, removed)

  return result
}

export const deactivatedLabel = (value = '', status = true) => {
  return `${value} ${status ? '' : ' - Deactivated'}`
}

export const filterDescription = inputString => {
  const regex = /<img[^>]*>|<a[^>]*>.*?<\/a>/g

  return inputString?.replace(regex, '')
}

export const sanitizeFileName = fileName => {
  let sanitizedFileName = fileName.replace(/[^a-zA-Z0-9.-]/g, '');
  sanitizedFileName = sanitizedFileName.toLowerCase();
  sanitizedFileName = sanitizedFileName.replace(/[\[\]:"()]/g, '');

  return sanitizedFileName;
}

export const getValueFromLocal = key => {
  if (typeof window !== 'undefined') {
    if (localStorage.getItem(key) != null) {
      return localStorage.getItem(key)
    }
  }

  return null
}

export const convertDecimalToTime = (seconds) => {
  if (!seconds || isNaN(seconds) || seconds < 0) {
    return "-";
  }

  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  const formattedHours = hours > 0 ? `${String(hours).padStart(2, "0")}:` : "";
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  return `${formattedHours}${formattedMinutes}:${formattedSeconds}`;
};

export const isValidJSON = str => {
  try {
    JSON.parse(str);

    return true;

  } catch (e) {

    return false;

  }
};

export const removeLocalStorageItem = key => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(key);
  }
}

export const getDomainFromUrl = (url = '') => {
  try {
    const hostname = new URL(url).hostname;

    // Remove "www." if present
    return hostname.startsWith("www.") ? hostname.substring(4) : hostname;
  } catch (error) {
    console.error("Invalid URL:", url);

    return '';
  }
};

export const fileToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};

export const base64ToFile = (base64, filename) => {
  const arr = base64.split(",");
  const mime = arr[0].match(/:(.*?);/)?.[1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime || "application/octet-stream" });
};

export const normalizeUrl = (url) => {
  if (url) {
    return url.replace(/([^:]\/)\/+/g, '$1')
  }

  return ''
}

 export const formatForDateTimeLocal = (isoString) => {
  if (!isoString) return "";
  else{
   return isoString.slice(0, 16);
  }
};