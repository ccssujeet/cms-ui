import lodash from 'lodash'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { swap } from 'react-grid-dnd'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { upload } from 'src/services/api/media'
import { UPSERT_DRAFT_STORY } from 'src/services/http/EndPoints'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { base64ToFile, fileToBase64, getFullImageUrl, getTextFromHtml, getWordAndCharaterCount, IMAGE_SIZE_LIMIT, isNonEmptyArray, isNonEmptyObject, removeLocalStorageItem, renameBlob, sanitizeFileName, SIZE_TYPE, urlToObjectFile } from 'src/utils'
import { IMAGE_ASPECT_RATIO, LANGUAGE, NEWS_TYPE, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import { v4 as uuid } from 'uuid'
import { centerCropImage } from '../../ImageBankManager/CropImageTool/DefaultCenterCrop'
import { getUniqueStoryId, STORY_ACTION } from '../utils'
import { STORY_WRITING_PAGE } from '../utils/Constants'
import { getInitialState } from '../utils/writingStoryInitialStates'
import { MediaModalModeType } from './mediaModal'
import { useDropzone } from 'react-dropzone'

export const useMedia = props => {
  // ** props
  const { saveMode, writePageFormDetails, setWritePageFormDetails, setPage, saveWritingStory } = props

  // ** Custom hooks
  const { domain: language, role, id: userId } = useAuth()?.user
  const storyWritingTranslation = useTranslation(MODULE.storyWriting)
  const router = useRouter()

  const mediaPageConfig = getInitialState().get(writePageFormDetails?.story_type)?.(
    saveMode,
    writePageFormDetails?.status,
    writePageFormDetails?.news_type || undefined,
    role,
    language[0]
  )?.mediaPage

  const mediaConfig = USER_ROLE?.[role]?.moduleConfig?.story?.create?.media

  // Don't move initialPickedMedia down
  const initialPickedMedia = {
    image: null,
    images: [],
    video: writePageFormDetails?.video ?? null,
    videos: []
  }

  const initLocalFormValues = JSON.parse(localStorage.getItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, writePageFormDetails)))
  let localFormValues = initLocalFormValues ?? {}

  // ** States
  const [loading, setLoading] = useState(false)
  const [mediaModalType, setMediaModalType] = useState(false)
  const [pickedMedia, setPickedMedia] = useState(localFormValues?.pickedMedia ?? initialPickedMedia)
  const [bannerImageVersions, setBannerImageVersions] = useState(getBannerImageVersions())
  const [mediaList, setMediaList] = useState(getMediaList())
  const [replacementMediaList, setReplacementMediaList] = useState({})
  const [replacementImageRatio, setReplacementImageRatio] = useState({})
  const [cropImageFile, setCropImageFile] = useState()
  const [imageID, setImageID] = useState()
  const [isCopyMediaDetails, setIsCopyMediaDetails] = useState(true)
  const [imageCaptionValues, setImageCaptionValues] = useState(getDefaultBannerImagesFields())
  const [files, setFiles] = useState([])
  const [validateOnBulkUpload, setValidateOnBulkUpload] = useState()

  const [error, setError] = useState({
    visibility: false,
    message: ''
  })

  // ** Variables
  const defaultValues = isNonEmptyObject(bannerImageVersions) ? Object?.values(bannerImageVersions)?.reduce((prevValue, currentValue) => {
    prevValue[`imgTitle${currentValue?.aspectRatio}`] = currentValue?.title ?? ''
    prevValue[`imgAltText${currentValue?.aspectRatio}`] = currentValue?.alt ?? ''
    prevValue[`imgSrc${currentValue?.aspectRatio}`] = currentValue?.source ?? ''
    prevValue[`imgCaption${currentValue?.aspectRatio}`] = currentValue?.caption ?? ''

    return prevValue
  }, {}) : Object?.values(IMAGE_ASPECT_RATIO)?.reduce((prevValue, currentValue) => {
    prevValue[`imgTitle${currentValue?.key}`] = ''
    prevValue[`imgAltText${currentValue?.key}`] = ''
    prevValue[`imgSrc${currentValue?.key}`] = ''
    prevValue[`imgCaption${currentValue?.key}`] = ''

    return prevValue
  }, {})

  // ** Methods
  function getDefaultBannerImagesFields() {
    const defaultBannerImage = getBannerImageVersions()

    if (isNonEmptyObject(defaultBannerImage)) {
      return Object.keys(IMAGE_ASPECT_RATIO).reduce((acc, ratio) => {
        acc[ratio] = {
          imgTitle: defaultBannerImage?.[ratio]?.title ?? '',
          imgSrc: defaultBannerImage?.[ratio]?.source ?? '',
          imgCaption: defaultBannerImage?.[ratio]?.caption ?? '',
          imgAltText: defaultBannerImage?.[ratio]?.alt ?? '',
        };

        return acc;
      }, {})

    }

    return {}

  }

  const handleMediaModalClose = () => {
    setMediaModalType(false)
  }

  const closeError = () => {
    setError({ visibility: false, message: '' })
  }

  function validateImageDimensions(image) {
    if (!image || !image.filePath) {

      return Promise.resolve(false);
    }

    const img = new Image();
    img.src = getFullImageUrl(image.filePath);

    return new Promise((resolve) => {
      img.onload = () => {
        const minWidth = 1200;
        const minHeight = 675;
        const requiredAspectRatio = 16 / 9;

        if (img.width < minWidth || img.height < minHeight) {
          setError({ visibility: true, message: "Image dimensions should be at least 1200x675" })
          resolve(false);
        }

        const actualAspectRatio = img.width / img.height;
        if (Math.abs(actualAspectRatio - requiredAspectRatio) > 0.01) {
          setError({ visibility: true, message: "Image must maintain a 16:9 aspect ratio" })
          resolve(false);
        }

        resolve(true);
      };
      img.onerror = () => {
        console.error("Failed to load image");
        resolve(false);
      };
    });
  }

  const performSingleImageUpload = (pickedMedia) => {
    if (isNonEmptyObject(replacementImageRatio)) {
      // set replacement into the state
      setBannerImageVersions(prev => {
        return {
          ...prev,
          [replacementImageRatio?.ratio?.key]: pickedMedia?.image?.versions[replacementImageRatio?.ratio?.key],
          [`${replacementImageRatio?.ratio?.key}_og`]: pickedMedia?.image?.versions?.file
        }
      })

      setValue(`imgTitle${replacementImageRatio?.ratio?.key}`, pickedMedia?.image?.title ?? '')
      setValue(`imgAltText${replacementImageRatio?.ratio?.key}`, pickedMedia?.image?.alt ?? '')
      setValue(`imgSrc${replacementImageRatio?.ratio?.key}`, pickedMedia?.image?.source ?? '')
      setValue(`imgCaption${replacementImageRatio?.ratio?.key}`, pickedMedia?.image?.caption ?? '')

    } else {
      // Setting all default values.
      pickedMedia?.image?.versions &&
        Object.values(pickedMedia?.image?.versions)?.forEach((eachMedia) => {
          setValue(`imgTitle${eachMedia?.aspectRatio}`, pickedMedia?.image?.title ?? '')
          setValue(`imgAltText${eachMedia?.aspectRatio}`, pickedMedia?.image?.alt ?? '')
          setValue(`imgSrc${eachMedia?.aspectRatio}`, pickedMedia?.image?.source ?? '')
          setValue(`imgCaption${eachMedia?.aspectRatio}`, pickedMedia?.image?.caption ?? '')
        }, {})

      const inputValuesForForm = Object.keys(IMAGE_ASPECT_RATIO).reduce((acc, ratio) => {
        acc[ratio] = {
          imgTitle: pickedMedia?.image?.title ?? '',
          imgSrc: pickedMedia?.image?.source ?? '',
          imgCaption: pickedMedia?.image?.caption ?? '',
          imgAltText: pickedMedia?.image?.alt ?? '',
        };

        return acc;
      }, {})
      setImageCaptionValues(inputValuesForForm)
      setBannerImageVersions(pickedMedia?.image?.versions)

    }
  }

  const handleMediaUpload = (mode, pickedMedia) => {
    // For Single Image ( Gallery )
    if (mode === MediaModalModeType.IMAGE) {

      // 1200 x 675 Validation applied 
      if (writePageFormDetails?.story_type !== STORY_TYPE.WEB_STORY.value || writePageFormDetails?.story_type !== STORY_TYPE.VISUAL_STORY.value) {

        const image16_9 = pickedMedia?.image?.versions?.["16_9"];
        validateImageDimensions(image16_9)?.then(isValid => {
          if (!isValid) {
            setMediaModalType(false)

            return
          }
          performSingleImageUpload(pickedMedia)
        })

      } else {
        performSingleImageUpload(pickedMedia)
      }

    }

    // For Multiple Images ( Web Stories | Gallery )
    else if (mode === MediaModalModeType.IMAGES) {
      if (isNonEmptyArray(mediaList)) {
        const ids = mediaList?.map(eachItem => eachItem.mediaId)

        const updatedMediaList = pickedMedia?.images
          ?.filter(eachItem => (eachItem._id ?? eachItem.id) && !ids.includes(eachItem._id ?? eachItem._id))
          ?.map(eachItem => {
            return { ...eachItem, type: MediaModalModeType.IMAGE.type, uuid: uuid() }
          })
        setMediaList(prevValues => [...prevValues, ...updatedMediaList])
      } else {
        const updatedMediaList = pickedMedia?.images?.map(eachItem => {
          return { ...eachItem, type: MediaModalModeType.IMAGE.type, uuid: uuid() }
        })
        setMediaList(updatedMediaList)
      }
      setPickedMedia(initialPickedMedia)
    }

    // For Multiple Videos ( Web Stories )
    else if (mode === MediaModalModeType.VIDEOS) {
      if (isNonEmptyArray(mediaList)) {
        const ids = mediaList?.map(eachItem => eachItem.id)

        const updatedMediaList = pickedMedia?.videos
          ?.filter(eachItem => !ids.includes(eachItem.id))
          ?.map(eachItem => {
            return { ...eachItem, type: MediaModalModeType.VIDEO.type, thumbnail: eachItem?.image, uuid: uuid() }
          })
        setMediaList(prevValues => [...prevValues, ...updatedMediaList])
      } else {
        const updatedMediaList = pickedMedia?.videos?.map(eachItem => {
          return { ...eachItem, type: MediaModalModeType.VIDEO.type, thumbnail: eachItem?.image, uuid: uuid() }
        })
        setMediaList(updatedMediaList)
      }

      // TODO fix this picked media issue, seperate the shared state with media Modal
      setPickedMedia(initialPickedMedia)
    }
    setMediaModalType(false)
  }

  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif', '.webp']
    },
    maxFiles: 1,
    maxSize: IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB).value,
    onDrop: async acceptedFiles => {
      setLoading(true)

      const filesAcceptedAfterCheck = await Promise.all(
        acceptedFiles.map(async file => {
          try {
            const fileName = sanitizeFileName(file?.name)
            const modifiedFile = new File([file], fileName, { type: file?.type ?? 'image/webp' })

            return {
              id: uuid(),
              file: modifiedFile,
              title: '',
              source: '',
              keyword: '',
              caption: '',
              alt: ''
            }
          } catch (error) {
            setError({ visibility: true, message: `Something went wrong, Please try again` })

            return undefined
          }
        })
      )

      setFiles(filesAcceptedAfterCheck.filter(file => file !== undefined))
      setLoading(false)
    },
    onDropRejected: (fileRejections) => {
      setError({ visibility: true, message: fileRejections[0]?.errors[0]?.message || `Something went wrong, Please try again` })
      setLoading(false)
    }
  })

  const handleBannerImageFromSystem = async () => {

    try {
      setReplacementImageRatio(undefined)
      setLoading(true)

      const uploadPromises = files.map(fileDetails => {
        const formData = new FormData()
        fileDetails.files.map(file => {
          const fileType = file?.file?.name?.split('.').pop() || 'webp'
          file.file = renameBlob(file.file, fileDetails?.alt || fileDetails?.title, fileType)
          if (!file?.file?.type) {
            file.file.type = 'image/webp'
          }
          formData.append([file?.aspectRatio.key], file.file)
        })
        formData.append('file', fileDetails?.file)
        formData.append('title', fileDetails?.title)
        formData.append('source', fileDetails?.source)
        formData.append('caption', fileDetails?.caption)
        formData.append('keyword', fileDetails?.keyword)
        formData.append('alt', fileDetails?.alt || fileDetails?.title)
        formData.append('imageType', 'VERSION')
        formData.append('hidden', 1)

        return upload(formData)

      })

      // Execute all upload promises concurrently
      const responses = await Promise.all(uploadPromises)
      const uploadedFile = responses[0]?.data

      setBannerImageVersions(uploadedFile?.versions)

      const captionValue = Object.keys(IMAGE_ASPECT_RATIO).reduce((acc, ratio) => {
        acc[ratio] = {
          imgTitle: uploadedFile?.title ?? '',
          imgSrc: uploadedFile?.source ?? '',
          imgCaption: uploadedFile?.caption ?? '',
          imgAltText: uploadedFile?.alt ?? '',
        };

        setValue(`imgTitle${ratio}`, uploadedFile?.title ?? '')
        setValue(`imgSrc${ratio}`, uploadedFile?.source ?? '')
        setValue(`imgCaption${ratio}`, uploadedFile?.caption ?? '')
        setValue(`imgAltText${ratio}`, uploadedFile?.alt ?? '')

        return acc;
      }, {})

      setImageCaptionValues(captionValue)

      if (responses) {
        toast.success('Image Uploaded', { position: 'top-center' })
        setFiles([])
      }
    } catch (error) {
      toast.error('Upload failed', { position: 'top-center' })
    } finally {
      setLoading(false)
    }
  }

  const checkImageDimensions = (file) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = URL.createObjectURL(file);
      img.onload = () => {
        if (img.width === 816 && img.height === 816) {
          resolve(true);
        } else {
          setError({ visibility: true, message: 'Image must be 816px width and 816px height' });
          resolve(false);
        }
        URL.revokeObjectURL(img.src); // Clean up the URL object
      };
      img.onerror = () => {
        setError({ visibility: true, message: 'Failed to load image for dimension validation.' });
        resolve(false);
        URL.revokeObjectURL(img.src);
      };
    });
  };


  const handleMediaUploadFromSystem = async (file) => {
    setLoading(true)
    const { files } = file.target

    if (!files || files.length === 0) {
      setLoading(false)

      return
    }

    const newMediaList = []
    const newReplacementMedia = {}

    for (const singleFile of files) {
      // Validate image dimensions
      const isValidDimensions = await checkImageDimensions(singleFile);
      if (!isValidDimensions) {
        setLoading(false);
        toast.error('Image must be 816px width and 816px height');

        return;
      }

      if (singleFile.size > IMAGE_SIZE_LIMIT(1, SIZE_TYPE.MB)?.value) {
        setError({ visibility: true, message: 'Image size should be less than 1 MB' })
        continue
      }

      const uniqueID = uuid()

      const croppedFile = await centerCropImage(singleFile, IMAGE_ASPECT_RATIO['16_9'].value)
      const originalImage = new File([singleFile], '', { type: 'image/webp' })

      newMediaList.push({ file: croppedFile, id: uniqueID })
      newReplacementMedia[uniqueID] = { file: originalImage }
    }

    setMediaList(prev => [...(prev ?? []), ...newMediaList])
    setReplacementMediaList(prev => ({ ...(prev ?? {}), ...newReplacementMedia }))

    setLoading(false)
  }

  const handleMediaRemove = mediaId => {
    const updatedMediaList = mediaList.filter(
      eachMedia => (eachMedia?.uuid ?? eachMedia?.id ?? eachMedia?._id) !== mediaId
    )
    setMediaList(updatedMediaList)
  }

  function getBannerImageVersions() {
    if (isNonEmptyObject(writePageFormDetails?.images?.versions)) {
      return writePageFormDetails?.images?.versions

    } else if (writePageFormDetails?.news_type === NEWS_TYPE.BREAKING?.value) {
      return Object.values(LANGUAGE)?.find(eachLang => eachLang?.value === language[0])?.storyWriting?.breakingBannerImage?.versions

    }

    return {}

  }

  // Remove picked video
  const removePickedVideo = () => {
    setPickedMedia(prevState => ({ ...prevState, video: null }))
  }

  const validateFormFields = () => {
    if (!isNonEmptyObject(bannerImageVersions)) {
      setError({ visibility: true, message: 'PLEASE SELECT IMAGE' })

      return false
    }
    if (mediaPageConfig?.video?.visibility && mediaPageConfig?.video?.rules?.required && !pickedMedia.video) {
      setError({ visibility: true, message: 'VIDEO IS REQUIRED' })

      return false
    }
    if (mediaPageConfig?.multipleMediaSection?.visibility) {
      if (
        mediaPageConfig?.multipleMediaSection?.limit &&
        mediaList?.length < mediaPageConfig?.multipleMediaSection?.limit?.min?.value
      ) {

        setError({ visibility: true, message: mediaPageConfig?.multipleMediaSection?.limit?.min?.message || "Please try again" })

        return false
      }
    }

    return true
  }

  const generateRequestBody = async formData => {
    let wordCount = writePageFormDetails?.word_count ?? 0

    const getDetailedCroppedImgs = async () => {
      if (bannerImageVersions) {
        const detailedCroppedImages = {}
        const VALID_RATIOS = Object.keys(IMAGE_ASPECT_RATIO)

        for (const aspectRatio of Object.keys(bannerImageVersions)) {
          if (VALID_RATIOS.includes(aspectRatio) || aspectRatio === 'file') {
            const imageInfo = bannerImageVersions[aspectRatio]

            if (imageInfo?.croppedFile instanceof File || imageInfo?.croppedFile instanceof Blob) {
              const formDataPayload = new FormData()
              formDataPayload.append('file', imageInfo?.croppedFile)
              formDataPayload.append('name', imageInfo?.croppedFile?.name)
              formDataPayload.append('hidden', 1)

              const res = await upload(formDataPayload)

              if (isNonEmptyObject(res?.data)) {
                imageInfo.fileName = res?.data?.fileName || ''
                imageInfo.filePath = res?.data?.filePath || ''

                imageInfo.title = formData[`imgTitle${imageInfo?.aspectRatio}`] ?? ''
                imageInfo.alt = formData[`imgAltText${imageInfo?.aspectRatio}`] ?? ''
                imageInfo.source = formData[`imgSrc${imageInfo?.aspectRatio}`] ?? ''
                imageInfo.caption = formData[`imgCaption${imageInfo?.aspectRatio}`] ?? ''
              }
            } else {
              imageInfo.title = formData[`imgTitle${imageInfo?.aspectRatio}`] ?? ''
              imageInfo.alt = formData[`imgAltText${imageInfo?.aspectRatio}`] ?? ''
              imageInfo.source = formData[`imgSrc${imageInfo?.aspectRatio}`] ?? ''
              imageInfo.caption = formData[`imgCaption${imageInfo?.aspectRatio}`] ?? ''
            }

            detailedCroppedImages[aspectRatio] = { ...bannerImageVersions[aspectRatio] }
          }
        }

        return detailedCroppedImages
      }

      return null
    }

    const getGalleryPicturesRequestBody = async () => {
      if (!isNonEmptyArray(mediaList) || writePageFormDetails?.story_type !== STORY_TYPE.GALLERY.value) {
        return []
      }

      const uploadTasks = mediaList.map(async (eachImage, index) => {
        const { file } = eachImage
        const caption = formData[`caption${index}`] || ''
        const altText = formData[`altText${index}`] || ''
        const source = formData[`src${index}`] || ''
        const keyword = altText // TODO: confirm actual keyword source

        // Count words once per iteration
        wordCount += getWordAndCharaterCount(caption).word

        let filePath = ''
        if (file instanceof File || file instanceof Blob) {
          const formDataPayload = new FormData()
          formDataPayload.append('file', file)
          formDataPayload.append('name', file.name)
          formDataPayload.append('hidden', 1)

          const res = await upload(formDataPayload)
          filePath = res?.data?.filePath || ''
        } else {
          filePath =
            eachImage?.versions?.['file']?.filePath ??
            eachImage?.filePath ??
            ''
        }

        return {
          id: uuid(),
          filePath,
          title: caption,
          alt: altText,
          caption,
          source,
          keyword
        }
      })

      // Wait for all async uploads to complete
      return Promise.all(uploadTasks)
    }


    const getWebStoryMediaRequestBody = async () => {
      if (isNonEmptyArray(mediaList) && (writePageFormDetails?.story_type === STORY_TYPE.WEB_STORY.value || writePageFormDetails?.story_type === STORY_TYPE.VISUAL_STORY.value)) {
        const mediaPromises = mediaList.map(async (eachItem, index) => {
          wordCount += getWordAndCharaterCount(formData[`caption${index}`]).word

          if (eachItem?.file instanceof Blob || eachItem?.file instanceof File) {
            const formDataRequest = new FormData()
            formDataRequest.append('file', eachItem?.file)
            formDataRequest.append('name', eachItem?.file.fileName)
            formDataRequest.append('hidden', 1)

            const res = await upload(formDataRequest)
            if (res?.data) {
              const { filePath } = res?.data

              return {
                uuid: eachItem._id ?? eachItem.id ?? eachItem.uuid,
                type:
                  eachItem.type === MediaModalModeType.VIDEO.type
                    ? MediaModalModeType.VIDEO.type
                    : MediaModalModeType.IMAGE.type,
                media: filePath,
                heading: formData[`heading${index}`],
                alt: formData[`altText${index}`],
                caption: formData[`caption${index}`],
                source: formData[`src${index}`],
                redirectUrl: formData[`redirectUrl${index}`],
                alignment: formData[`alignment${index}`]
              }
            }
          }

          return {
            uuid: eachItem._id ?? eachItem.id ?? eachItem.uuid,
            type:
              eachItem.type === MediaModalModeType.VIDEO.type
                ? MediaModalModeType.VIDEO.type
                : MediaModalModeType.IMAGE.type,
            media:
              eachItem.type === MediaModalModeType.VIDEO.type
                ? eachItem.media ?? eachItem?.id
                : eachItem?.media ?? eachItem?.versions?.[IMAGE_ASPECT_RATIO['9_16'].key]?.filePath ?? eachItem?.filePath,
            thumbnail: eachItem?.thumbnail ?? eachItem?.image,
            heading: formData[`heading${index}`],
            alt: formData[`altText${index}`],
            caption: formData[`caption${index}`],
            source: formData[`src${index}`],
            redirectUrl: formData[`redirectUrl${index}`],
            alignment: formData[`alignment${index}`]
          }
        })

        return Promise.all(mediaPromises)
      }

      return null
    }
    const webStoryMedia = await getWebStoryMediaRequestBody()

    let request = {
      ...writePageFormDetails,
      ...{
        images: {
          versions: await getDetailedCroppedImgs(),
          banner: bannerImageVersions?.file
        },

        // For gallery story type
        gallery_pictures: await getGalleryPicturesRequestBody(),
        video: pickedMedia?.video,

        // For web story type
        web_stories_media: webStoryMedia,
        word_count: wordCount
      }
    }

    // Delete unwanted properties
    delete request.publish_at;

    return request
  }

  const cropImageHandler = async (file, id, ratioObject) => {
    if (id) {
      setCropImageFile({
        ratio: ratioObject ?? IMAGE_ASPECT_RATIO['9_16'],
        file: replacementMediaList?.[id]?.file
      })
      setImageID(id)
    } else {
      const cropImageURL = getFullImageUrl(
        bannerImageVersions[`${file?.aspectRatio}_og`]?.filePath ?? bannerImageVersions?.file?.filePath
      )

      const fileName =
        bannerImageVersions[`${file?.aspectRatio?.key}_og`]?.fileName ?? bannerImageVersions?.file?.fileName

      setCropImageFile({
        ratio: ratioObject ?? IMAGE_ASPECT_RATIO['9_16'],
        file: await urlToObjectFile(cropImageURL, fileName)
      })
    }
  }


  const cropModalCloseHandler = () => {
    setCropImageFile(undefined)
  }

  const handleCroppedImageSuccess = (croppedFile, aspectRatio) => {
    if (imageID) {
      setMediaList(prev => {
        return prev.map(eachMediaItem => {
          if (eachMediaItem?.id === imageID) {
            return { ...eachMediaItem, file: croppedFile, id: imageID }
          } else {
            return eachMediaItem
          }
        })
      })
      setImageID(undefined)
    } else {
      setBannerImageVersions(prev => {
        return {
          ...prev,
          [aspectRatio?.key]: { ...prev[aspectRatio?.key], croppedFile: croppedFile }
        }
      })
    }
    cropModalCloseHandler()
  }

  const dragAndDropHandler = (_, sourceIndex, targetIndex) => {
    if (mediaList) {
      const result = swap(mediaList, sourceIndex, targetIndex)

      setMediaList(result)
    }
  }

  // Actions
  const goToPreviousPage = async () => {
    setLoading(true)
    const requestBody = await generateRequestBody(getValues())

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setWritePageFormDetails({ ...response?.data })
        setPage(STORY_WRITING_PAGE.FIRST.index)
        removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, response?.data))

        router.push(
          {
            pathname: router.pathname,
            query: { ...router.query, step: STORY_WRITING_PAGE.FIRST.index + 1 },
          },
          undefined,
          { shallow: true }
        );
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    saveWritingStory({
      endpoint: writePageFormDetails?._id
        ? UPSERT_DRAFT_STORY(STORY_ACTION.NEXT.value, writePageFormDetails?._id)
        : UPSERT_DRAFT_STORY(),
      requestBody: requestBody,
      setLoading: setLoading,
      customResponseHandler: responseHandler
    })
  }

  const saveAsDraft = async () => {
    saveWritingStory({
      endpoint: writePageFormDetails?._id
        ? UPSERT_DRAFT_STORY(STORY_ACTION.DRAFT.value, writePageFormDetails?._id)
        : UPSERT_DRAFT_STORY(),
      requestBody: await generateRequestBody(getValues()),
      setLoading: setLoading
    })
  }

  const quickPublishStoryDetails = async (formData) => {
    if (!validateFormFields()) {
      return
    }
    setLoading(true)
    const requestBody = await generateRequestBody(formData)

    const responseHandler = {
      onResponseSuccess(response) {
        setWritePageFormDetails({ ...response?.data })
        toast.success('Quick published successfully')
        setTimeout(() => {
          removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, response?.data))
          setLoading(false)
        }, 2000)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, writePageFormDetails?._id),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading
    })
  }

  const nextPage = async formData => {
    if (!validateFormFields()) {
      return
    }
    setLoading(true)
    const requestBody = await generateRequestBody(formData)

    const responseHandler = {
      onResponseSuccess(response) {
        setWritePageFormDetails({ ...response?.data })
        removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, response?.data))
        setLoading(false)
        setPage(STORY_WRITING_PAGE.THRID.index)

        router.push(
          {
            pathname: router.pathname,
            query: { ...router.query, step: STORY_WRITING_PAGE.THRID.index + 1 },
          },
          undefined,
          { shallow: true }
        );
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    saveWritingStory({
      endpoint: writePageFormDetails?._id
        ? UPSERT_DRAFT_STORY(STORY_ACTION.NEXT.value, writePageFormDetails?._id)
        : UPSERT_DRAFT_STORY(),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading
    })
  }

  const onPickedImagesMediaChange = (key, value, updatedIndex) => {
    const getUpdatedMedia = () => {
      if (mediaList?.[updatedIndex]?.hasOwnProperty(key)) {
        return {
          ...mediaList[updatedIndex],
          [key]: value
        }
      } else {
        return {
          ...mediaList[updatedIndex],
          ...{ [key]: value }
        }
      }
    }
    const updatedImages = mediaList?.map((eachItem, index) => (index === updatedIndex ? getUpdatedMedia() : eachItem))

    setMediaList(updatedImages)
  }

  const getInitialMediaList = () => {
    if (isNonEmptyArray(getMediaList())) {

      return getMediaList()?.reduce((result, item, index) => {
        result[`heading${index}`] = item?.heading || ''
        result[`src${index}`] = item?.source || ''
        result[`altText${index}`] = item?.alt || ''
        result[`caption${index}`] = item?.caption || ''
        result[`redirectUrl${index}`] = item?.redirectUrl || ''
        result[`alignment${index}`] = item?.alignment || 'LOWER'

        return result
      }, {})
    }
  }

  const setInitialValues = () => {
    if (isNonEmptyArray(mediaList)) {

      mediaList?.forEach((eachItem, index) => {
        setValue(`heading${index}`, eachItem?.heading || '')
        setValue(`src${index}`, eachItem?.source || '')
        setValue(`altText${index}`, eachItem?.alt || '')
        setValue(`caption${index}`, eachItem?.caption || '')
        setValue(`redirectUrl${index}`, eachItem?.redirectUrl || '')
        setValue(`alignment${index}`, eachItem?.alignment || 'LOWER')
      })
    }
  }

  function getMediaList() {
    if (writePageFormDetails?.story_type === STORY_TYPE.WEB_STORY.value || writePageFormDetails?.story_type === STORY_TYPE.VISUAL_STORY.value) {
      return writePageFormDetails?.web_stories_media
    }
    if (writePageFormDetails?.story_type === STORY_TYPE.GALLERY.value) {
      return writePageFormDetails?.gallery_pictures
    }

    return []
  }

  const handleInputChange = (_, field, value, ratio) => {
    setImageCaptionValues((prevValues) => {
      const newValues = { ...prevValues };
      newValues[ratio][field] = value;

      return newValues;
    });

    if (isCopyMediaDetails && isNonEmptyObject(imageCaptionValues)) {
      const newValues = { ...imageCaptionValues };

      Object.keys(newValues).forEach((key) => {
        newValues[key][field] = value;
        setValue(`${field}${key}`, value);
      });
      setImageCaptionValues(newValues);

      setIsCopyMediaDetails(true); // Disable fields from index 1 onwards
    } else {
      setIsCopyMediaDetails(false); // Enable fields if not copying
    }
  };

  const getStoryFormFieldsObject = () => {
    const bannerImageVers = isNonEmptyObject(bannerImageVersions) ? bannerImageVersions : getBannerImageVersions();
    const imageCaptionVals = isNonEmptyObject(imageCaptionValues) ? imageCaptionValues : getDefaultBannerImagesFields();

    const imageFormValues = Object.keys(imageCaptionVals).reduce((acc, key) => {
      acc[`imgTitle${key}`] = imageCaptionVals[key]?.imgTitle ?? '';
      acc[`imgAltText${key}`] = imageCaptionVals[key]?.imgAltText ?? '';
      acc[`imgSrc${key}`] = imageCaptionVals[key]?.imgSrc ?? '';
      acc[`imgCaption${key}`] = imageCaptionVals[key]?.imgCaption ?? '';

      return acc;
    }, {});

    return {
      _id: writePageFormDetails?._id || '',
      story_type: writePageFormDetails?.story_type || '',
      story_assignment_id: writePageFormDetails?.story_assignment_id || '',
      bannerImageVersions: bannerImageVers,
      imageCaptionValues: imageCaptionVals,
      isCopyMediaDetails: isCopyMediaDetails ?? true,
      pickedMedia: isNonEmptyObject(pickedMedia) ? pickedMedia : initialPickedMedia,
      mediaList: isNonEmptyArray(mediaList) ? mediaList : getMediaList(),
      ...getValues(),
      ...imageFormValues
    }
  }

  const checkFormChanges = () => {
    if (isNonEmptyObject(writePageFormDetails)) {
      const formValues = getStoryFormFieldsObject()
      const formKeys = Object.keys(formValues);

      const fieldMap = {};

      const normalizeValue = (value) => {
        if ((value === null || value === undefined || value === false)) {
          return '';
        } else if (typeof value === 'object' && !Array.isArray(value)) {
          return JSON.stringify(value);
        }

        return value;

      };

      for (let i = 0; i < formKeys.length; i++) {
        const key = formKeys[i];
        const mappedKey = fieldMap[key] || key;

        let updatedValue = formValues[key];
        let initialValue = writePageFormDetails[mappedKey];
        if (key === 'bannerImageVersions') {
          updatedValue = bannerImageVersions
          initialValue = getBannerImageVersions()

        } else if (key === 'imageCaptionValues') {

          updatedValue = imageCaptionValues
          initialValue = getDefaultBannerImagesFields()

        } else if (key === 'isCopyMediaDetails') {
          updatedValue = isCopyMediaDetails
          initialValue = true

        } else if (key === 'pickedMedia') {
          updatedValue = pickedMedia
          initialValue = initialPickedMedia

        } else if (key === 'mediaList') {
          updatedValue = JSON.stringify(mediaList?.map((eachItem) => {
            const updatedMediaList = { ...eachItem, caption: getTextFromHtml(eachItem?.caption) }
            delete updatedMediaList?.id
            delete updatedMediaList?._id
            delete updatedMediaList?.title
            delete updatedMediaList?.heading
            delete updatedMediaList?.alignment

            return updatedMediaList

          }))
          initialValue = JSON.stringify(getMediaList()?.map((eachItem) => {
            const updatedMediaList = { ...eachItem, caption: getTextFromHtml(eachItem?.caption) }
            delete updatedMediaList?.id
            delete updatedMediaList?._id
            delete updatedMediaList?.title
            delete updatedMediaList?.heading
            delete updatedMediaList?.alignment

            return updatedMediaList

          }))

        } else if (key === 'pickedMedia') {
          updatedValue = pickedMedia
          initialValue = initialPickedMedia

        } else if (Object.keys(defaultValues)?.includes(key)) {
          updatedValue = normalizeValue(updatedValue);
          initialValue = defaultValues[key]

        } else if (["imgTitlefile", "imgCaptionfile", "imgSrcfile", "imgAltTextfile"].includes(key)) {
          updatedValue = ''
          initialValue = ''

        } else if (isNonEmptyArray(getMediaList())) {
          const initialMediaList = getInitialMediaList()

          if (Object.keys(initialMediaList)?.includes(key)) {
            updatedValue = normalizeValue(updatedValue);
            initialValue = initialMediaList[key] || ''
          }
          if (key?.includes("alignment")) {
            initialValue = initialValue || 'LOWER'
          }
          if (key?.includes("caption")) {
            updatedValue = getTextFromHtml(updatedValue)
            initialValue = getTextFromHtml(initialMediaList[key])
          }
        }

        if (!lodash.isEqual(normalizeValue(updatedValue), normalizeValue(initialValue))) {

          return true; // Form has been changed
        }
      }

      return false; // Form has not been changed
    }
  }

  const getStoryFormFieldsObjectForLocalStorage = async () => {
    const storyFormObject = getStoryFormFieldsObject();

    if (isNonEmptyArray(storyFormObject.mediaList)) {
      const mediaListWithBase64 = await Promise.all(
        storyFormObject.mediaList.map(async (media) => {
          if (media.file instanceof File) {
            return {
              id: media.id,
              file: await fileToBase64(media.file),
              caption: media.caption,
              alt: media.alt,
              source: media.source,
              heading: media?.heading,
              redirectUrl: media.redirectUrl,
              alignment: media?.alignment
            };
          }

          return media;
        })
      );

      return { ...storyFormObject, mediaList: mediaListWithBase64 };
    }

    return storyFormObject;
  };

  const saveFieldValuesToLocalStorage = async () => {
    if (isNonEmptyObject(writePageFormDetails)) {
      const storyData = await getStoryFormFieldsObjectForLocalStorage();
      const storyID = getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, writePageFormDetails)
      localStorage.setItem(
        storyID,
        JSON.stringify(storyData)
      );
    }
  }

  const getFieldValuesFromLocalStorage = (formValues) => {
    if (writePageFormDetails) {

      const updatedLocalFormValues = isNonEmptyObject(formValues) ? formValues : localFormValues

      if (updatedLocalFormValues) {

        const formDataAvailableInLocal = getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, updatedLocalFormValues) === getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, writePageFormDetails)

        if (formDataAvailableInLocal) {
          isNonEmptyObject(updatedLocalFormValues) && Object.keys(updatedLocalFormValues).forEach(key => {
            if (key === 'bannerImageVersions') {
              setBannerImageVersions(updatedLocalFormValues?.bannerImageVersions)

            } else if (key === 'imageCaptionValues') {
              setImageCaptionValues(updatedLocalFormValues?.imageCaptionValues)

            } else if (key === 'isCopyMediaDetails') {
              setIsCopyMediaDetails(updatedLocalFormValues?.isCopyMediaDetails)

            } else if (key === 'pickedMedia') {
              setPickedMedia(updatedLocalFormValues?.pickedMedia)

            } else if (key === "mediaList") {
              const processedMediaList = updatedLocalFormValues?.mediaList?.map((media) => {
                if (typeof media.file === "string" && media.file.startsWith("data:")) {

                  return { ...media, id: media.id, file: base64ToFile(media.file, media.id) };

                }

                return media;
              });

              setMediaList(processedMediaList);

            } else {
              setValue(key, updatedLocalFormValues[key] || '')

            }
          })
        } else {
          resetLocallyStoredFormDetails()
        }

      }
    }
  }

  const resetLocallyStoredFormDetails = () => {
    setTimeout(() => {
      localStorage.removeItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, writePageFormDetails))
    }, 2000)

    const formFields = {
      ...defaultValues,
      ...getInitialMediaList()
    }
    Object.keys({
      ...formFields,
      ...{
        bannerImageVersions: getBannerImageVersions(),
        imageCaptionValues: getDefaultBannerImagesFields(),
        isCopyMediaDetails: true,
        pickedMedia: initialPickedMedia,
        mediaList: getMediaList()
      },
    })?.forEach(key => {
      if (key === 'bannerImageVersions') {
        setBannerImageVersions(getBannerImageVersions())

      } else if (key === 'imageCaptionValues') {
        setImageCaptionValues(getDefaultBannerImagesFields())

      } else if (key === 'isCopyMediaDetails') {
        setIsCopyMediaDetails(true)

      } else if (key === 'pickedMedia') {
        setPickedMedia(initialPickedMedia)

      } else if (key === 'mediaList') {
        setMediaList(getMediaList())

      } else {
        setValue(key, formFields[key] || '')

      }
    })
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
    getValues,
    watch
  } = useForm({ defaultValues })

  useEffect(() => {
    saveFieldValuesToLocalStorage();
  }, [writePageFormDetails, mediaList, bannerImageVersions, pickedMedia, imageCaptionValues, replacementMediaList, isCopyMediaDetails, watch()])

  useEffect(() => {
    setInitialValues()
  }, [mediaList])

  useEffect(() => {
    if (writePageFormDetails?.story_type === STORY_TYPE.WEB_STORY.value || writePageFormDetails?.story_type === STORY_TYPE.VISUAL_STORY.value) {
      setMediaList(writePageFormDetails?.web_stories_media)
    }
    if (writePageFormDetails?.story_type === STORY_TYPE.GALLERY.value) {
      setMediaList(writePageFormDetails?.gallery_pictures)
    }

    getFieldValuesFromLocalStorage();
  }, [writePageFormDetails])

  useEffect(() => {
    setLoading(true)

    setTimeout(() => {
      const formValues = JSON.parse(localStorage.getItem(getUniqueStoryId(STORY_WRITING_PAGE.SECOND.key, writePageFormDetails)))
      getFieldValuesFromLocalStorage(formValues)
      setLoading(false)
    }, 2000)
  }, [])

  return {
    loading,
    mediaConfig,
    userId,

    control,
    handleSubmit,
    errors,
    watch,

    nextPage,
    saveAsDraft,
    quickPublishStoryDetails,

    mediaModalType,
    setMediaModalType,

    handleMediaModalClose,
    handleMediaUpload,
    handleMediaRemove,

    pickedMedia,
    setPickedMedia,

    replacementImageRatio,
    setReplacementImageRatio,

    croppedImages: bannerImageVersions,

    cropImageFile,
    setCropImageFile,
    cropImageHandler,

    cropModalCloseHandler,
    handleCroppedImageSuccess,

    goToPreviousPage,

    error,
    closeError,

    mediaPageConfig,

    onPickedImagesMediaChange,

    mediaList,
    handleMediaUploadFromSystem,

    handleBannerImageFromSystem,

    removePickedVideo,
    dragAndDropHandler,

    storyWritingTranslation,

    setIsCopyMediaDetails,
    isCopyMediaDetails,

    handleInputChange,

    getDefaultBannerImagesFields,
    imageCaptionValues,

    validateFormFields,

    checkFormChanges,

    resetLocallyStoredFormDetails,

    localFormValues,

    getRootProps,
    getInputProps,

    files,
    setFiles,

    validateOnBulkUpload,
    setValidateOnBulkUpload
  }
}
