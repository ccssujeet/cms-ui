import { usePathname } from 'next/navigation'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import Media from 'src/components/writingStory/media'
import Publish from 'src/components/writingStory/publish'
import { getDefaultSelectedAuthor, getUniqueStoryId, STORY_STAGE, STORY_STATUS } from 'src/components/writingStory/utils'
import { STORY_WRITING_PAGE } from 'src/components/writingStory/utils/Constants'
import StoryWrite from 'src/components/writingStory/write'
import { useAuth } from 'src/hooks/useAuth'
import useUserList from 'src/hooks/users/useUserList'
import { PATH } from 'src/router/Path'
import { GET_STORY } from 'src/services/http/EndPoints'
import { deleteApiCall, getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { store } from 'src/store'
import { updateConnection } from 'src/store/apps/socket/slice'
import { MODULE } from 'src/translations/constants'
import { useTranslation } from 'src/translations/useTranslate'
import { generateSlug, getTextFromHtml, removeLocalStorageItem } from 'src/utils'
import { NEWS_TYPE, SAVE_MODE, STORY_CONTENT_TYPE, STORY_TYPE, USER_ROLE, WEBSOCKET_EVENT } from 'src/utils/Constants'
import useEffectiveSocket from './useEffectiveSocket'

const useWritingStoryPage = () => {
  // ** Custom Hooks
  const router = useRouter()

  const pathname = usePathname();
  const { domain: language, role, id: userId } = useAuth()?.user
  const storyWritingTranslation = useTranslation(MODULE.storyWriting)
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)
  const { userListResponse } = useUserList()
  const { socket } = useEffectiveSocket()

  // Variables
  const storyId = router?.query?.storyId
  const storyType = router?.query?.type
  const agencyStoryId = router?.query?.uuid
  const step = router?.query?.step

  const userModuleConfig = USER_ROLE?.[role]?.moduleConfig

  // **  States
  const [page, setPage] = useState(Object.values(STORY_WRITING_PAGE)?.map(eachItem => (eachItem?.index + 1)?.toString())?.includes(step) ? parseInt(step) - 1 : STORY_WRITING_PAGE.FIRST.index)
  const [writePageFormDetails, setWritePageFormDetails] = useState('')
  const [selectedTab, setSelectedTab] = useState(userModuleConfig?.story?.defaultSelectedTab?.value)
  const [showStatusToggle, setShowStatusToggle] = useState(false)

  const [storyLockConfirmationVisibility, setStoryLockConfirmationVisibility] = useState(false)
  const [fetchStoryDetails, setFetchStoryDetails] = useState(false)

  const [isLocked, setIsLocked] = useState(false);
  const [userData, setUserData] = useState(null);

  const [responseInfo, setResponseInfo] = useState({
    completed: false,
    message: '',
    status: 'success'
  })

  const hasListenersAttached = useRef(false);

  // ** Methods
  const getSaveMode = () => {
    // return storyId && storyType !== STORY_TYPE.AGENCY.value ? SAVE_MODE.UPDATE : SAVE_MODE.CREATE
    return storyId ? SAVE_MODE.UPDATE : SAVE_MODE.CREATE
  }

  const Page = () => {
    const WRITING_STORY_PAGE = [StoryWrite, Media, Publish]

    const Page = WRITING_STORY_PAGE[page]

    return (
      <Page
        saveWritingStory={saveWritingStory}
        writePageFormDetails={writePageFormDetails}
        setWritePageFormDetails={setWritePageFormDetails}
        page={page}
        setPage={setPage}
        saveMode={getSaveMode()}
      />
    )
  }

  const resetFieldsAndRedirectToDashboard = ({ customRedirectPath }) => {
    setWritePageFormDetails(null)

    // Navigate to dashboard based upon his/her role
    router.replace(customRedirectPath ?? USER_ROLE?.[role]?.dashboardPath ?? '/')
  }

  const saveWritingStory = ({
    endpoint,
    requestBody,
    customResponseHandler,
    setLoading,
    customSaveMode,
    customRedirectPath,
    shouldRedirect = true
  }) => {
    const saveMode = customSaveMode ?? (requestBody?._id ? SAVE_MODE.UPDATE : SAVE_MODE.CREATE)

    if (setLoading) {
      setLoading(true)
    }

    const responesHandler = {
      onResponseSuccess(response) {
        setWritePageFormDetails({ ...response?.data })
        if (shouldRedirect) {
          resetFieldsAndRedirectToDashboard({ customRedirectPath: customRedirectPath })
        }
        removeLocalStorageItem(getUniqueStoryId(STORY_WRITING_PAGE.FIRST.key, response?.data))

        if (setLoading) {
          setLoading(false)
        }
        setResponseInfo({
          completed: true,
          message: response?.message ?? 'Process Completed Successfully',
          status: 'success'
        })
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

    if (saveMode === SAVE_MODE.CREATE) {
      postApiCall(endpoint, requestBody, customResponseHandler ?? responesHandler)
    } else if (saveMode === SAVE_MODE.UPDATE) {
      putApiCall(endpoint, requestBody, customResponseHandler ?? responesHandler)
    } else if (saveMode === SAVE_MODE.DELETE) {
      deleteApiCall(endpoint, customResponseHandler ?? responesHandler)
    }
  }

  const pendingToPublishStory = storyDetails => {
    if (role === USER_ROLE.ADMIN.key || storyDetails?.is_picked) {
      return true
    }

    return storyDetails?.stage === STORY_STAGE.INREVIEW && storyDetails?.status === STORY_STATUS.PENDING
  }

  const isPickable = storyDetails => {
    if (storyDetails?.is_picked) {
      return userModuleConfig?.story?.unlockAccess(storyDetails, userId)
    } else {
      return userModuleConfig?.story?.lockAccess
    }
  }

  const setInitialValues = storyDetails => {
    if (storyType === STORY_TYPE.AGENCY.value) {
      const storyInfo = {
        ...storyDetails,
        _id: storyId,
        id: storyId,
        story_assignment_id: storyDetails?.id,
        news_type: NEWS_TYPE.GENERAL.value,
        story_type: STORY_TYPE.AGENCY.value,
        author: getDefaultSelectedAuthor(storyType, storyDetails?.sync_source, language[0], null, userListResponse),
        long_heading: storyDetails?.title,
        mid_heading: storyDetails?.title,
        meta_title: storyDetails?.title,
        small_heading: storyDetails?.title,

        tags: [],
        socialHashtags: [],
        playlist: [],
        participant: [],
        content_type: STORY_CONTENT_TYPE.ARTICLE.value,
        
        recommended_story: [],
        interlinks_story: [],
        also_read_story: [],

        agencyImageUrl: storyDetails?.image_url,

        source: storyDetails?.sync_source,
        keywords: storyDetails?.keywords?.map(eachItem => eachItem?.term ?? eachItem).join(','),

        word_count: storyDetails?.word_count,

        summary: getTextFromHtml(storyDetails?.summary),
        meta_description: getTextFromHtml(storyDetails?.summary),

        // Body copy
        description: storyDetails?.body,

        slug: generateSlug(storyDetails?.title)
      }

      setWritePageFormDetails(storyInfo)
      setFetchStoryDetails(false)
    } else {
      setWritePageFormDetails(storyDetails)

      if (userModuleConfig?.story?.lockAccess && pendingToPublishStory(storyDetails)) {
        setStoryLockConfirmationVisibility(!storyDetails?.is_picked)
      }

      if (storyId) {
        setShowStatusToggle(isPickable(storyDetails) && pendingToPublishStory(storyDetails))
      }
      setFetchStoryDetails(false)
    }
  }

  // Perform lock and unlock story
  const performToggleStoryLock = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        const storyDetails = response?.data

        setWritePageFormDetails({ ...storyDetails })
        setStoryLockConfirmationVisibility(false)
        if (storyId) {
          setShowStatusToggle(isPickable(storyDetails) && pendingToPublishStory(storyDetails))
        }
      }
    }
    saveWritingStory({
      endpoint: UPSERT_DRAFT_STORY(
        !userModuleConfig?.story?.create?.allowForceUpdate
          ? writePageFormDetails?.is_picked
            ? STORY_ACTION.UNLOCK.value
            : STORY_ACTION.LOCK.value
          : '',
        writePageFormDetails?._id,
        userModuleConfig?.story?.create?.allowForceUpdate
      ),
      requestBody: userModuleConfig?.story?.create?.allowForceUpdate ? { is_picked: false } : writePageFormDetails,
      customResponseHandler: responseHandler,
      customSaveMode: SAVE_MODE.UPDATE
    })
  }

  const getRequestHeader = () => {
    if (STORY_TYPE?.[storyType]?.headers) {
      return STORY_TYPE?.[storyType]?.headers
    }
  }

  // GET API CALL
  const getStoryDetails = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setInitialValues(response?.data)
      },
      onResponseFailed() {
        setFetchStoryDetails(false)
      },
      onResponseError() {
        setFetchStoryDetails(false)
      }
    }
    getApiCall(STORY_TYPE?.[storyType]?.endpoint(agencyStoryId) ?? GET_STORY(storyId), responseHandler, getRequestHeader())
  }

  const handleRouteChange = (url) => {
    const nextPath = url.split('?')[0];
    const currentPath = pathname;

    if (nextPath !== currentPath) {
      console.log('STOP EDITING STORY (route change)');
      socket.emit(WEBSOCKET_EVENT.STORY_EDIT_STOP, {
        storyID: storyId,
        userID: userId,
      });
    }
  };

  const handleBeforeUnload = () => {
    const isRefresh = performance.getEntriesByType('navigation')[0]?.type === 'reload';

    if (!isRefresh) {
      console.log('STOP EDITING STORY');
      socket.emit(WEBSOCKET_EVENT.STORY_EDIT_STOP, {
        storyID: storyId,
        userID: userId,
      });
    } else {
      console.log('CONTINUE EDITING STORY');
    }
  };

  // Hooks
  useEffect(() => {
    if (fetchStoryDetails) {
      getStoryDetails()
    }

  }, [fetchStoryDetails])

  useEffect(() => {
    if (storyId && userListResponse) {
      setWritePageFormDetails(null)
      setFetchStoryDetails(true)
    }

  }, [storyId, userListResponse])

  useEffect(() => {
    const currentPagePath = router.pathname?.split('/')?.filter(eachItem => eachItem)?.[0]

    if (PATH.UPDATE_STORY.includes(currentPagePath) && !Object.values(STORY_WRITING_PAGE)?.map(eachItem => (eachItem?.index + 1)?.toString())?.includes(step)) {
      setPage(STORY_WRITING_PAGE.FIRST.index)
      router.push(
        {
          pathname: router.pathname,
          query: { ...router.query, step: STORY_WRITING_PAGE.FIRST.index + 1 },
        },
        undefined,
        { shallow: true }
      );
    } else {
      setPage(parseInt(step?.toString()) - 1)
    }
  }, [step])


  useEffect(() => {
    if (socket && storyId && userId) {
      console.log('JOIN ROOM');
      socket.emit(WEBSOCKET_EVENT.OPEN_STORY, { storyID: storyId, userID: userId });

      if (hasListenersAttached.current) return;
      hasListenersAttached.current = true;

      window.addEventListener('beforeunload', handleBeforeUnload);
      router.events.on('routeChangeStart', handleRouteChange);

      socket.on(WEBSOCKET_EVENT.STORY_MODE, () => {
        console.log('START EDITING STORY');
        socket.emit(WEBSOCKET_EVENT.STORY_EDIT_START, {
          storyID: storyId,
          userID: userId,
        });
        setIsLocked(false);
      });

      socket.on(WEBSOCKET_EVENT.ERROR_EDITING, (data) => {
        const { activeEditor, message, storyID } = data;
        console.log(`Edit error for story ${storyID}: ${message}`);
        setUserData(activeEditor);
        setIsLocked(true);
      });

      return () => {
        window.removeEventListener('beforeunload', handleBeforeUnload);
        router.events.off('routeChangeStart', handleRouteChange);
        socket.off(WEBSOCKET_EVENT.STORY_MODE);
        socket.off(WEBSOCKET_EVENT.ERROR_EDITING);
      };
    }
  }, [socket, userId, storyId, pathname]);

  useEffect(() => {
    document.body.style.overflow = isLocked ? 'hidden' : 'auto';

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isLocked]);

  useEffect(() => {
    if (store && socket) {
      store.dispatch(updateConnection(socket))
    }
  }, [socket])

  return {
    userId,

    writePageFormDetails,

    userModuleConfig,

    saveWritingStory,

    // State
    page,

    // Components
    Page,

    responseInfo,
    setResponseInfo,

    selectedTab,
    setSelectedTab,

    performToggleStoryLock,

    showStatusToggle,

    storyLockConfirmationVisibility,
    setStoryLockConfirmationVisibility,

    storyWritingTranslation,
    commonEntitiesTranslation,

    isLocked,

    userData,

    role
  }
}

export default useWritingStoryPage
