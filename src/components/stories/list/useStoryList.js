import { useEffect, useState, useRef } from 'react'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { Chip, Divider, Stack, Tooltip, Typography } from '@mui/material'
import { GET_STORIES, UPDATE_OR_DELETE_STORY, UPDATE_STORY_SOCIAL_SHARE, UPSERT_DRAFT_STORY } from 'src/services/http/EndPoints'
import { useRouter } from 'next/navigation'
import { getApiCall } from 'src/services/http/HttpClient'
import { capitalize, STORY_ACTION, STORY_STAGE, STORY_STATUS, STORY_STATUS_DISPLAY } from 'src/components/writingStory/utils'
import Link from 'next/link'
import { HTTP_STATUS_CODE, NEWS_TYPE, SAVE_MODE, SOCIAL_SHARING_PLATFORM, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import useDebounce from 'src/utils/UseDebounce'
import { useAuth } from 'src/hooks/useAuth'
import ElapsedTimeChip from 'src/components/common/elapsedTimeChip'
import lodash from 'lodash'
import { isNonEmptyArray } from 'src/utils'
import useWritingStoryPage from '../../../pages/writing-story/useWritingStoryPage'
import { useConfirm } from 'material-ui-confirm'
import { compareDateTime, getFormatedDate } from 'src/utils/Date'
import LockIcon from '@mui/icons-material/Lock'
import ActionButton from './actionButton'
import { subDays } from 'date-fns'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'
import CopyToClipboardButton from 'src/components/common/copyButton/CopyToClipboardButton'
import { STORY_WRITING_PAGE } from 'src/components/writingStory/utils/Constants'

const useStoryList = props => {
  // ** Props
  const {
    dashboard,
    storyType,
    action,
    hideColumns,
    setStoryTypeStats,
    filters: {
      searchValue = '',
      dateRange = { startDate: subDays(new Date(), 30), endDate: new Date() },
      searchDateFilter,
      user = '',
      categoryId = null,
      createdBy = ''
    }
  } = props

  // ** Custom Hooks
  const { id: userId, role } = useAuth()?.user
  const confirm = useConfirm()
  const router = useRouter()
  const debouncedSearch = useDebounce(searchValue, 1000)
  const { saveWritingStory } = useWritingStoryPage()
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)
  const debateTranslation = useTranslation(MODULE.debate)
  const dashboardTranslation = useTranslation(MODULE.dashboard)?.tableColumn

  // ** States
  const [loading, setLoading] = useState()
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [storiesReponse, setStoriesReponse] = useState()
  const [saveMode, setSaveMode] = useState()
  const [selectedStory, setSelectedStory] = useState()
  const [groupDebate, setGroupDebate] = useState([])
  const [notificaitonModal, setNotificationModal] = useState(false)
  const rendered = useRef(false)
  const [sortedOrder, setSortedOrder] = useState('');
  const [redirectUrl, setRedirectUrl] = useState('')
  const [redirectUrlErrorMsg, setRedirectUrlErrorMsg] = useState('');
  const [selectedStatusCode, setSelectedStatusCode] = useState()
  const [selectedStoryForUnpublish, setSelectedStoryForUnpublish] = useState()
  const [socialSharePreviewModalVisibility, setSocialSharePreviewModalVisibility] = useState(false)

  const [socialSharingPlatform, setSocialSharingPlatform] = useState(
    SOCIAL_SHARING_PLATFORM({
      facebookChecked: selectedStory?.social_sharing?.facebook?.status
    })
  )

  // ** Variables
  const statusCodeList = Object.keys(HTTP_STATUS_CODE)?.filter(key => HTTP_STATUS_CODE?.[key]?.visibleInStory).map((key) => ({
    label: `${HTTP_STATUS_CODE[key].value} - ${HTTP_STATUS_CODE[key].display}`,
    value: HTTP_STATUS_CODE[key].value?.toString(),
  }))

  const sharingPlatforms = Object.values(socialSharingPlatform)?.filter(eachPlatform => eachPlatform?.visibility)

  const columns = [
    {
      flex: 1,
      minWidth: 200,
      field: 'actions',
      headerName: dashboardTranslation?.actions,
      type: 'actions',
      getActions: ({ row }) => {
        const actionableButton = [
          // {
          //   visibility: !hideColumns?.includes(STORY_ACTION.UNPUBLISH.value),
          //   title: STORY_ACTION.UNPUBLISH.display,
          //   onClick: () => {
          //     setSelectedStoryForUnpublish(row)
          //     setRedirectUrl(row?.redirect_url)
          //     setSelectedStatusCode(row?.status_code)
          //   },
          //   icon: STORY_ACTION.UNPUBLISH.icon,
          //   color: 'red'
          // },
          {
            visibility: !hideColumns?.includes(STORY_ACTION.REDIRECTION.value),
            title: STORY_ACTION.REDIRECTION.display,
            onClick: () => {
              setSelectedStoryForUnpublish(row)
              setRedirectUrl(row?.redirect_url)
              setSelectedStatusCode(row?.status_code)
            },
            icon: STORY_ACTION.REDIRECTION.icon,
            color: 'red'
          },
          {
            visibility: !hideColumns?.includes(STORY_ACTION.MOVE_TO_DRAFT.value),
            title: STORY_ACTION.MOVE_TO_DRAFT.display,
            onClick: () => {
              unPublishHandler(row, STORY_ACTION.MOVE_TO_DRAFT)
            },
            icon: STORY_ACTION.MOVE_TO_DRAFT.icon
          },
          {
            visibility: !hideColumns?.includes(STORY_ACTION.DELETE.value),
            title: STORY_ACTION.DELETE.display,
            onClick: () => {
              deleteStoryHandler(row)
            },
            icon: STORY_ACTION.DELETE.icon,
            color: 'red'
          },
          {
            visibility: true,
            title: 'Edit',
            onClick: () => {
              router.push({
                pathname: `${PATH.UPDATE_STORY}/${row?._id}`,
                query: {
                  step: STORY_WRITING_PAGE.FIRST.index + 1
                }
              })
            },
            icon: 'streamline-emojis:writing-hand-2'
          },
          {
            visibility: !hideColumns?.includes(STORY_ACTION.SEND_NOTIFICATION.value),
            title: STORY_ACTION.SEND_NOTIFICATION.display,
            onClick: () => {
              setSelectedStory(row)
              setNotificationModal(true)
            },
            icon: STORY_ACTION.SEND_NOTIFICATION.icon
          },
          {
            visibility: !hideColumns?.includes(STORY_ACTION.SOCIAL_SHARE_PREVIEW.value),
            title: STORY_ACTION.SOCIAL_SHARE_PREVIEW.display,
            onClick: () => {
              setSelectedStory(row)
              setSocialSharePreviewModalVisibility(true)
            },
            icon: STORY_ACTION.SOCIAL_SHARE_PREVIEW.icon
          }
        ]

        return [
          <Stack key={0} spacing={5} direction={'row'}>
            {actionableButton.map((eachButton, index) => (
              <ActionButton
                key={`${eachButton?.title}${index}`}
                visibility={eachButton?.visibility}
                title={eachButton?.title}
                onClick={eachButton?.onClick}
                icon={eachButton?.icon}
                color={eachButton?.color}
              />
            ))}
          </Stack>
        ]
      }
    },
    {
      flex: 1,
      minWidth: 150,
      field: 'storyId',
      headerName: dashboardTranslation?.story,
      type: 'actions',
      getActions: ({ row }) => {
        return [
          <Stack width={'100%'} key={0} spacing={3} display={'flex'} gap={2} alignItems={'flex-start'}>
            <Typography fontWeight={700}>
              {Object.values(STORY_TYPE).find(eachItem => eachItem.value === row?.story_type)?.display}
            </Typography>

            {!hideColumns?.includes('storyId') &&
              (STORY_STATUS_DISPLAY?.[row?.status]?.viewStoryAction ? (
                <Stack width={'100%'} display={'flex'} direction={'column'} gap={1} alignItems={'flex-start'} sx={{ margin: '0px !important' }}>
                  {row?.story_id && row?.categoryFullUrl && (
                    <Stack width={'100%'} direction={'row'} alignItems={'center'}>
                      <CopyToClipboardButton textToCopy={row?.categoryFullUrl} iconSize={'small'} toolTiptitle={'Copy URL'} />
                      <Link href={row?.categoryFullUrl} target='_blank'>
                        <Typography fontSize={14}>{row?.story_id}</Typography>
                      </Link>
                    </Stack>
                  )}

                  {row?.redirect_url && (
                    <Stack width={'100%'} direction={'row'} alignItems={'center'}>
                      <CopyToClipboardButton textToCopy={row?.redirect_url} iconSize={'small'} toolTiptitle={'Copy Redirect URL'} />
                      <Link href={row?.redirect_url} target='_blank'>
                        <Typography fontSize={14}>Redirected URL</Typography>
                      </Link>
                    </Stack>
                  )}

                </Stack>
              ) : (
                <></>

                // <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
              ))}
          </Stack>
        ]
      }
    },

    {
      flex: 1,
      minWidth: 300,
      field: 'headline',
      headerName: dashboardTranslation?.headline,
      renderCell: ({ row }) => {
        return (
          <Stack spacing={3} alignItems='start' justifyContent={'center'}>
            <Typography sx={{
              display: '-webkit-box',
              overflow: 'hidden',
              whiteSpace: 'normal',
              textOverflow: 'ellipsis',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
            }}>
              {row?.mid_heading || row?.small_heading || row?.long_heading || row?.story_line || 'No headline assigned'}
            </Typography>
            {
              <Stack direction={'row'} gap={2} flexWrap={"wrap"} alignItems={'center'}>
                {row?.redirect_url && (
                  <Chip
                    style={{ padding: 10 }}
                    size='small'
                    label={STORY_STATUS_DISPLAY[STORY_STATUS.REDIRECT].display}
                    color={STORY_STATUS_DISPLAY[STORY_STATUS.REDIRECT].color ?? 'secondary'}
                  />
                )}
                {row?.news_type === NEWS_TYPE.BREAKING.value && (
                  <Chip size='small' label={NEWS_TYPE?.BREAKING?.display(commonEntitiesTranslation)} color='error' />
                )}
                {row?.status && (
                  <Chip
                    style={{ padding: 10 }}
                    size='small'
                    label={STORY_STATUS_DISPLAY?.[row.status]?.display}
                    color={STORY_STATUS_DISPLAY?.[row.status]?.color ?? 'secondary'}
                  />
                )}
                {row?.is_picked && (
                  <Tooltip
                    title={`Picked by ${row?.picked_by?.firstName} ${row?.picked_by?.lastName}`}
                    placement='right'
                  >
                    <LockIcon style={{ color: 'red', cursor: 'help' }} />
                  </Tooltip>
                )}
              </Stack>
            }
            <Stack direction={'row'} spacing={3}>
              {row?.is_picked && (
                <>
                  <Typography variant='subtitle2' style={{ fontWeight: 700, color: 'red' }}>{`Picked by ${row?.picked_by?.firstName ?? ''
                    } ${row?.picked_by?.lastName ?? ''}`}</Typography>
                  <Divider orientation='vertical' flexItem style={{ backgroundColor: 'red' }} />
                  <Typography variant='subtitle2' style={{ fontWeight: 700, color: 'red' }}>{`${getFormatedDate(
                    row?.picked_at
                  )}`}</Typography>
                </>
              )}
            </Stack>
          </Stack>
        )
      }
    },

    {
      flex: 1,
      minWidth: 200,
      field: 'completeSlug',
      headerName: dashboardTranslation?.path,
      renderCell: ({ row }) => {

        const pathArray = row?.completeSlug?.split('/').slice(0, -1)

        return (
          <Stack direction='row' spacing={1}>
            {pathArray?.map((eachItem, index) => (
              <Stack key={index} direction={'row'} alignItems={'center'}>
                <Chip
                  key={index}
                  label={
                    <Typography sx={{ display: 'inline-block', whiteSpace: 'pre-line' }} variant='inherit'>
                      {capitalize(eachItem)}
                    </Typography>
                  }
                  sx={{ height: 'fit-content', padding: '3px' }}
                />
                {index + 1 < pathArray?.length ? <Typography>/</Typography> : ''}
              </Stack>
            ))}
          </Stack>
        )
      }
    },

    {
      flex: 1,
      minWidth: 230,
      field: 'userInfo',
      headerName: dashboardTranslation?.userInfo,
      renderCell: ({ row }) => {
        const getUserFullName = eachField => {
          const action = typeof eachField === 'function' ? eachField(role)?.value : eachField.value // action ex: assigned_by, assigned_to

          if (row?.[action]?.firstName && row?.[action]?.lastName) {
            return `${row?.[action]?.firstName} ${row?.[action]?.lastName}`
          }

          return 'User not found'
        }

        const getActionLabel = eachField => {
          if (typeof eachField === 'function') {
            return eachField(role)?.display(commonEntitiesTranslation)
          }

          return eachField?.display(commonEntitiesTranslation)
        }

        let isUpdated = ''
        if (
          !compareDateTime(row?.createdAt, row?.updatedAt) &&
          !compareDateTime(row?.assigned_at, row?.updatedAt) &&
          !compareDateTime(row?.publish_at, row?.updatedAt)
        ) {
          isUpdated = getFormatedDate(row?.updatedAt)
        }

        return (
          <Stack spacing={1}>
            {action &&
              Object.values(action?.storyListing?.userInfo?.fields)
                .filter(eachField => (eachField.value === 'updatedBy' ? isUpdated : true))
                .map((eachField, index) => {
                  return (
                    <Stack key={index} direction={'row'} alignItems={'center'} spacing={1}>
                      <Typography key={index}>{`${getActionLabel(eachField)}:`}</Typography>
                      <span style={{ fontWeight: 700 }}>{getUserFullName(eachField)}</span>
                    </Stack>
                  )
                })}
          </Stack>
        )
      }
    },

    {
      flex: 1.5,
      minWidth: 300,
      field: 'dateInfo',
      headerName: dashboardTranslation?.dates,
      renderCell: ({ row }) => {
        let isUpdated = ''
        if (
          !compareDateTime(row?.createdAt, row?.updatedAt) &&
          !compareDateTime(row?.assigned_at, row?.updatedAt) &&
          !compareDateTime(row?.publish_at, row?.updatedAt)
        ) {
          isUpdated = getFormatedDate(row?.updatedAt)
        }

        return (
          <Stack spacing={1}>
            {action &&
              Object.values(action?.storyListing?.dates?.fields)
                .filter(eachField => (eachField.value === 'updatedAt' ? isUpdated : true))
                .map((eachField, index) => {
                  return (
                    <Stack key={index} direction={'row'} alignItems={'center'} spacing={1}>
                      <Typography key={index}>{`${eachField?.display(commonEntitiesTranslation)}:`}</Typography>
                      <span style={{ fontWeight: 700 }}>{getFormatedDate(row?.[eachField?.value])}</span>
                    </Stack>
                  )
                })}
          </Stack>
        )
      }
    },
    {
      flex: 0.5,
      minWidth: 100,
      field: 'elapsedTime',
      headerName: dashboardTranslation?.elapsedTime,
      renderCell: ({ row }) => {
        // Todo story tab
        if (action === STORY_ACTION.TODO) {
          if (row.createdBy !== userId && row?.assigned_to === userId) {
            return <ElapsedTimeChip date={row?.assigned_at} />
          } else if (row.stage === STORY_STAGE.INREVIEW) {
            return <ElapsedTimeChip date={row?.assigned_at} />
          }

          return <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
        }

        // Live story tab
        else if (action === STORY_ACTION.LIVE_STORIES) {
          const currentUserEditorCreatedBySelfNotAssignedToSelf =
            role === USER_ROLE.EDITOR.key &&
            row?.createdBy === userId &&
            row?.assigned_to !== undefined &&
            row?.assigned_to !== userId

          const currentUserWriterNotCreatedBySelfAssignedToSelf =
            role === USER_ROLE.WRITER.key && row?.createdBy !== userId && row?.assigned_to

          if (currentUserWriterNotCreatedBySelfAssignedToSelf) {
            return <ElapsedTimeChip date={row?.assigned_at} />
          }
          if (currentUserEditorCreatedBySelfNotAssignedToSelf) {
            return <ElapsedTimeChip date={row?.assigned_at} />
          }

          return <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
        }

        // Schedule story
        else if (action === STORY_ACTION.SCHEDULE) {
          return <ElapsedTimeChip date={row?.updatedAt} />
        }

        return <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
      }
    },
    {
      flex: 1,
      maxWidth: 100,
      field: 'Plagiarism %',
      headerName: 'Plagiarism %',
      renderCell: ({ row }) => {
        if (row?.plagiarismScore !== undefined && row?.plagiarismScore !== null) {
          return row.plagiarismScore + "%"
        } else {
          return <Icon cursor={'pointer'} icon={'octicon:dash-16'} fontSize={25} padding={10} />
        }
      }
    },

    // ,
    // {
    //   width:'fit-content',
    //   minWidth: 200,
    //   field: 'comments',
    //   headerName: dashboardTranslation?.comments,
    //   type: 'actions',
    //   getActions: ({ row }) => {
    //     return [
    //       <Grid key={1} container>
    //         <Grid item xs={6}>
    //           <Tooltip
    //             key={1}
    //             title={row?.comments?.pending > 0 ? `Pending` : `No pending comments`}
    //             placement='top-start'
    //           >
    //             <Badge badgeContent={row?.comments?.pending} color='primary'>
    //               <Icon
    //                 onClick={() => {
    //                   setSelectedStory(row)
    //                   setSaveMode(SAVE_MODE.UPDATE)
    //                 }}
    //                 cursor={'pointer'}
    //                 icon={'mingcute:comment-line'}
    //                 fontSize={25}
    //                 padding={10}
    //               />
    //             </Badge>
    //           </Tooltip>
    //         </Grid>
    //         <Grid item xs={6}>
    //           <SwitchesCustomized
    //             key={2}
    //             checked={row?.allow_comment}
    //             handleOnChange={checked => {
    //               performUpdateAllowCommentsOnStory(checked, row)
    //             }}
    //           />
    //         </Grid>
    //       </Grid>
    //     ]
    //   }
    // }
  ]

  // ** Methods

  function isSelfRedirection(enteredUrl) {
    const removeSlashes = (url) => url.replace(/^\/|\/$/g, '');

    const fieldsToCheck = ['categoryFullUrl', 'completeSlug', 'slug'];
    const cleanedEnteredUrl = removeSlashes(enteredUrl);

    for (const field of fieldsToCheck) {
      if (selectedStoryForUnpublish[field]) {
        const cleanedDynamicUrl = removeSlashes(selectedStoryForUnpublish[field]);

        if (cleanedEnteredUrl === cleanedDynamicUrl) {
          return false;
        }
      }
    }

    return true; // URL is valid
  }

  const validateUrl = (url) => {
    // Allow absolute URLs, relative URLs starting with "/", or simple paths
    const absoluteUrlPattern = /^(https?:\/\/|www\.)[^\s/$.?#].[^\s]*$/i; // Matches absolute URLs
    // const relativeUrlPattern = /^\/[^\s]*$/; // Matches relative URLs starting with "/"
    // const simplePathPattern = /^[^\s/]+[^\s]*$/; // Matches paths without a leading "/"

    const isValidFormat =
      absoluteUrlPattern.test(url) // ||
    // relativeUrlPattern.test(url) ||
    // simplePathPattern.test(url);

    // Check if the URL is valid and not self-redirection
    return isValidFormat;
  };

  const handleRedirectUrlChange = (event) => {
    const value = event.target.value;
    setRedirectUrl(value);

    if (value?.trim() === 'remove') {
      setRedirectUrlErrorMsg('');
      
return;
    }

    // Validate the URL format and self-redirection
    if (!value.trim()) {
      setRedirectUrlErrorMsg('URL cannot be empty');
    } else if (!validateUrl(value)) {
      setRedirectUrlErrorMsg('Invalid URL format');
    } else if (!isSelfRedirection(value)) {
      setRedirectUrlErrorMsg('Cannot use same story URL for redirection');
    } else {
      setRedirectUrlErrorMsg('');
    }
  };

  const commentModalCloseHandler = () => {
    setSaveMode(undefined)
  }

  const groupDebatesByPublishDate = (debates = []) => {
    if (isNonEmptyArray(debates)) {
      setGroupDebate(
        lodash(debates)
          ?.groupBy(eachDebate => new Date(eachDebate?.publish_at)?.toDateString())
          ?.map((value, key) => ({ publishedDate: key, debates: value }))
          ?.value()
      )
    }
  }

  // API CALLS
  const performSocialShareUpdate = (storyDetails) => {
    setLoading(true)
    setSocialSharePreviewModalVisibility(false)

    const requestBody = {
      ['platforms']: sharingPlatforms?.filter(eachItem => eachItem?.checked)?.map((eachPlatform) => eachPlatform?.key) ?? [],
    }

    const responseHandler = {
      onResponseSuccess(response) {
        getStories()
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    saveWritingStory({
      endpoint: UPDATE_STORY_SOCIAL_SHARE(storyDetails?._id),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      customSaveMode: SAVE_MODE.UPDATE
    })
  }

  const performDeleteStory = storyDetails => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        getStories()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    saveWritingStory({
      endpoint: UPDATE_OR_DELETE_STORY(storyDetails?._id),
      customResponseHandler: responseHandler,
      customSaveMode: SAVE_MODE.DELETE
    })
  }

  const deleteStoryHandler = storyDetails => {
    confirm({
      description: <Typography variant='subtitle1'>{'This action will delete the story'} </Typography>
    })
      .then(() => {
        performDeleteStory(storyDetails)
      })
      .catch(() => { })
  }

  const performUpdateAllowCommentsOnStory = (checked, storyDetails) => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        getStories()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.TOGGLE_COMMENT_STATUS.value, storyDetails?._id),
      requestBody: {
        allow_comment: checked
      },
      customResponseHandler: responseHandler,
      customSaveMode: SAVE_MODE.UPDATE
    })
  }

  const unPublishHandler = (storyDetails, action) => {
    confirm({
      description: <Typography variant='subtitle1'>{action?.dialogMessage} </Typography>
    })
      .then(() => {
        performUnpublishStory(storyDetails)
      })
      .catch(() => { })
  }

  const resetUnpublishModalStates = () => {
    setLoading(false)
    setSelectedStoryForUnpublish(null)
    setSelectedStatusCode(null)
    setRedirectUrl('')
    setRedirectUrlErrorMsg('')
  }

  const performUnpublishStory = storyDetails => {
    const responseHandler = {
      onResponseSuccess(response) {
        resetUnpublishModalStates()
        getStories()
      }, onResponseFailed() {
        resetUnpublishModalStates()
        getStories()
      }, onResponseError() {
        resetUnpublishModalStates()
        getStories()
      }
    }
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(STORY_ACTION.PUBLISH.value, storyDetails?._id),
      requestBody: { ...storyDetails, redirect_url: redirectUrl === 'remove' ? '' : redirectUrl, status_code: selectedStatusCode },
      customResponseHandler: responseHandler
    })
  }

  const getActionValue = action => {
    if (typeof action === 'function') {
      return action(dashboard)
    }

    return action
  }

  const getStories = () => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setStoriesReponse(response?.data)
        groupDebatesByPublishDate(response?.data?.data)
        if (setStoryTypeStats) {
          setStoryTypeStats(response?.data?.storyCount)
        }
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }


    getApiCall(
      GET_STORIES({
        page: paginationModel.page,
        size: paginationModel.pageSize,
        storyType: storyType,
        searchValue: searchValue,
        startDate: dateRange?.startDate?.toISOString()?.substring(0, 10),
        endDate: dateRange?.endDate?.toISOString()?.substring(0, 10),
        action: getActionValue(action?.value),
        user: user,
        categoryId: categoryId,
        createdBy: createdBy,
        sortedOrder: sortedOrder
      }),
      responseHandler
    )
  }

  // ** Hooks
  useEffect(() => {
    if (socialSharePreviewModalVisibility) {
      setSocialSharingPlatform(
        SOCIAL_SHARING_PLATFORM({
          facebookChecked: selectedStory?.social_sharing?.facebook?.status
        })
      )
    }
  }, [socialSharePreviewModalVisibility])

  useEffect(() => {
    if (rendered.current) {
      if (paginationModel?.page !== 0) {
        setPaginationModel({ ...paginationModel, page: 0 })
      } else {
        getStories()
      }
    } else {
      rendered.current = true
    }
  }, [storyType, searchDateFilter, user, categoryId, debouncedSearch, createdBy])

  useEffect(() => {
    getStories()
  }, [paginationModel])

  useEffect(() => {
    if (sortedOrder !== '') {
      getStories()
    }
  }, [sortedOrder])

  return {
    loading,
    columns,
    storiesReponse,

    paginationModel,
    setPaginationModel,

    selectedStory,
    saveMode,
    commentModalCloseHandler,

    groupDebate,
    debateTranslation,

    notificaitonModal,
    setNotificationModal,

    setSortedOrder,

    selectedStoryForUnpublish,
    setSelectedStoryForUnpublish,

    redirectUrl,
    setRedirectUrl,

    performUnpublishStory,
    statusCodeList,

    selectedStatusCode,
    setSelectedStatusCode,

    resetUnpublishModalStates,

    redirectUrlErrorMsg,
    handleRedirectUrlChange,

    socialSharePreviewModalVisibility,
    setSocialSharePreviewModalVisibility,

    sharingPlatforms,
    setSocialSharingPlatform,

    performSocialShareUpdate
  }
}

export default useStoryList
