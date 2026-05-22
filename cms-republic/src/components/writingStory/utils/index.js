import { Slide } from '@mui/material'
import { makeStyles } from '@mui/styles'
import { forwardRef } from 'react'
import { generateSlug, processAllCenterCrop, urlToObjectFile } from '../../../utils'
import { upload } from '../../../services/api/media'
import { AGENCY_STORY_SOURCE, NEWS_TYPE, STORY_TYPE, USER_ROLE } from 'src/utils/Constants'
import { getApiCall } from 'src/services/http/HttpClient'
import { DOMAIN } from 'src/services/http/EndPoints'

export const ADD_STORY_TYPE = {
  RECOMMENDED: {
    key: 'recommended',
    value: 'RECOMMENDED',
    display: 'Recommended'
  },
  INTERLINK: {
    key: 'interlink',
    value: 'INTERLINK',
    display: 'Interlink'
  },
  ALSO_READ: {
    key: 'also_read_story',
    value: 'ALSO_READ',
    display: 'Also Read'
  }
}

export const STORY_ACTION = {
  TODO: {
    // value: dashboard => dashboard === DASHBOARD.EDITOR ? 'pendingToPublish' : 'todo',
    value: 'todo',
    display: translation => translation,
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation?.createdBy,
            value: 'createdBy'
          },
          submitedBy: role => {
            return {
              display: translation =>
                role === USER_ROLE.WRITER.key ? translation?.assignedBy : translation?.submitedBy,
              value: 'assigned_by'
            }
          },
          submitedTo: role => {
            return {
              display: translation =>
                role === USER_ROLE.WRITER.key ? translation?.assignedTo : translation?.submitedTo,
              value: 'assigned_to'
            }
          },
          updatedBy: {
            display: translation => translation?.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation?.createdAt,
            value: 'createdAt'
          },
          submitedAt: {
            display: translation => translation?.submitedAt,
            value: 'assigned_at'
          },
          updatedAt: {
            display: translation => translation?.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },
  LIVE_STORIES: {
    value: 'live-stories',
    secoundaryValue: 'pin-stories',
    display: translation => translation,
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation?.createdBy,
            value: 'createdBy'
          },
          publishedBy: {
            display: translation => translation?.publishedBy,
            value: 'publish_by'
          },
          updatedBy: {
            display: translation => translation?.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation?.createdAt,
            value: 'createdAt'
          },
          publishedAt: {
            display: translation => translation?.publishedAt,
            value: 'publish_at'
          },
          updatedAt: {
            display: translation => translation?.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },
  DRAFT: {
    value: 'draft',
    display: translation => translation,
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation?.createdBy,
            value: 'createdBy'
          },
          updatedBy: {
            display: translation => translation?.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation?.createdAt,
            value: 'createdAt'
          },
          updatedAt: {
            display: translation => translation?.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },
  NEXT: {
    value: 'next',
    display: 'Next'
  },
  ASSIGN: {
    value: 'assign',
    display: 'Assign'
  },
  PUBLISH: {
    value: 'publish',
    display: 'Publish'
  },
  UNPUBLISH: {
    value: 'unpublish',
    display: 'Unpublish',
    dialogMessage: 'This action will unpublish the story.',
    icon: 'material-symbols:unpublished-outline'
  },
  REDIRECTION: {
    value: 'unpublish',
    display: 'Add Redirection',
    dialogMessage: 'Are you sure you want to add a redirection to this story?',
    icon: 'arcticons:mastodon-redirect'
  },
  TOGGLE_COMMENT_STATUS: {
    value: 'comment-status',
    display: 'Comment Status'
  },
  SCHEDULE: {
    value: 'schedule',
    display: translation => translation,
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation?.createdBy,
            value: 'createdBy'
          },
          scheduleBy: {
            display: translation => translation?.scheduleBy,
            value: 'publish_by'
          },
          updatedBy: {
            display: translation => translation?.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation?.createdAt,
            value: 'createdAt'
          },
          scheduleAt: {
            display: translation => translation?.scheduleAt,
            value: 'publish_at'
          },
          updatedAt: {
            display: translation => translation?.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },
  LOCK: {
    value: 'lock',
    display: 'Lock'
  },
  UNLOCK: {
    value: 'unlock',
    display: 'Unlock'
  },
  AUTOSAVE: {
    value: 'autosave',
    display: 'Auto Save'
  },

  // Deleted option for assigned stories
  DELETE: {
    value: 'delete',
    display: 'Delete',
    icon: 'openmoji:delete'
  },
  MOVE_TO_DRAFT: {
    value: 'moveToDraft',
    display: 'Move to draft',
    dialogMessage: 'This action will move the story into draft.',
    icon: 'entypo:forward'
  },

  SEND_NOTIFICATION: {
    value: 'sendNotification',
    display: 'Send notification',
    icon: 'emojione-v1:ringing-bell'
  },

  // List of Stories Assigned by editor.
  ASSIGNED: {
    value: 'assigned',
    display: translation => translation,
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation?.createdBy,
            value: 'createdBy'
          },
          assignedBy: {
            display: translation => translation?.assignedBy,
            value: 'assigned_by'
          },
          assignedTo: {
            display: translation => translation?.assignedTo,
            value: 'assigned_to'
          },
          updatedBy: {
            display: translation => translation?.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation?.createdAt,
            value: 'createdAt'
          },
          assignedAt: {
            display: translation => translation?.assignedAt,
            value: 'assigned_at'
          },
          updatedAt: {
            display: translation => translation?.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },

  // Exception: This is a Tab not an action.
  DEBATES: {
    storyListing: {
      userInfo: {
        fields: {
          createdBy: {
            display: translation => translation.createdBy,
            value: 'createdBy'
          },
          publishedBy: {
            display: translation => translation.publishedBy,
            value: 'publish_by'
          },
          updatedBy: {
            display: translation => translation.updatedBy,
            value: 'updatedBy'
          }
        }
      },
      dates: {
        fields: {
          createdAt: {
            display: translation => translation.createdAt,
            value: 'createdAt'
          },
          publishedAt: {
            display: translation => translation.publishedAt,
            value: 'publish_at'
          },
          updatedAt: {
            display: translation => translation.updatedAt,
            value: 'updatedAt'
          }
        }
      }
    }
  },

  SOCIAL_SHARE_PREVIEW: {
    value: 'share-story',
    display: 'Social Share Preview',
    icon: 'famicons:share-social-sharp'
  }
}

export const STORY_STATUS = {
  PENDING: 'PENDING',
  SCHEDULE: 'SCHEDULE',
  PUBLISH: 'PUBLISH',
  UNPUBLISH: 'UNPUBLISH',
  REDIRECT: 'REDIRECT'
}

export const STORY_STAGE = {
  DRAFT: 'DRAFT',
  INREVIEW: 'INREVIEW',
  ARCHIVE: 'ARCHIVE'
}

export const STORY_STATUS_DISPLAY = {
  [STORY_STATUS.SCHEDULE]: {
    viewStoryAction: false,
    display: 'Schedule',
    color: 'info'
  },
  [STORY_STATUS.PENDING]: {
    viewStoryAction: false,
    display: 'Pending',
    color: 'secondary'
  },
  [STORY_STATUS.PUBLISH]: {
    viewStoryAction: true,
    display: 'Published',
    color: 'success'
  },
  [STORY_STATUS.UNPUBLISH]: {
    viewStoryAction: false,
    display: 'Unpublished',
    color: 'error'
  },
  [STORY_STATUS.REDIRECT]: {
    viewStoryAction: false,
    display: 'Redirected',
    color: 'violet'
  }
}

export const storyAssignActions = (storyStatus = '') => {

  const liveStory = storyStatus === STORY_STATUS.PUBLISH

  return {
    WRITING: {
      value: 'WRITING',
      display: 'For Writing',
      disabled: liveStory,
    },
    INREVIEW: {
      value: 'INREVIEW',
      display: 'For Reviewing',
      disabled: liveStory,
    },
    UPDATE: {
      value: 'UPDATE',
      display: 'For Update',
      disabled: !liveStory,
    }
  }
}

export function getStyles(name, personName, theme) {
  return {
    fontWeight: personName.indexOf(name) === -1 ? theme.typography.fontWeightRegular : theme.typography.fontWeightMedium
  }
}

export const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />
})

// Pattern followed -> 16:9, 1:1, 4:3
export const IMAGE_REQUEST_KEY = ['promo_small', 'promo_image_large', 'promo_image_tall']

export const getCroppedImagesReqBody = (croppedImages, content) => {
  if (content === 'PATH') {
    return {
      banner: croppedImages?.length && croppedImages[0]?.filePath, //Get clarity on what exactly we are supposed to pass her, Which image?
      ...croppedImages?.reduce((images, eachImage, index) => {
        images[IMAGE_REQUEST_KEY[index]] = eachImage?.filePath

        return images
      }, {})
    }
  }

  return {
    banner: croppedImages?.length && croppedImages[0], //Get clarity on what exactly we are supposed to pass her, Which image?
    ...croppedImages?.reduce((images, eachImage, index) => {
      images[IMAGE_REQUEST_KEY[index]] = eachImage

      return images
    }, {})
  }
}

export const CardStyle = { borderRadius: '10px' }

export const storyTitleStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 20,
  fontWeight: 600
}

export const storyNotesTextStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontStyle: 'italic',
  fontSize: 18
}

export const popperModifers = [
  {
    name: 'offset',
    options: {
      offset: [5, 10]
    }
  },
  {
    name: 'preventOverflow',
    options: {
      rootBoundary: 'viewport',
      tether: false,
      altAxis: true
    }
  }
]

export const headlinesValidation = (headline = '', keywords = [], matchedKeywordCount = 0) => {
  if (headline) {
    const matchedKeywords = keywords.filter(eachKeyword => headline?.toLowerCase().includes(eachKeyword?.toLowerCase()))

    return matchedKeywords.length < matchedKeywordCount
      ? `Ensure that at least ${matchedKeywordCount} ${matchedKeywordCount === 1 ? 'keyword' : 'keywords'
      } match in the specified field.`
      : true
  }

  return true
}

export const checkMissingRel = (text, domains = [], role) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(text, "text/html");

  // Extract only <a> tags that are inside <p> tags
  const paragraphLinks = [...doc.querySelectorAll("p a")];

  for (const anchor of paragraphLinks) {
    const href = anchor.getAttribute("href");
    const rel = anchor.getAttribute("rel") || "";

    if (!href) {
      return "Invalid link found (missing href).";
    }

    // No validation for Admins
    if (role === USER_ROLE.ADMIN.key) return true

    try {
      const url = new URL(href, window.location.origin);

      // Normalize domains (remove trailing slash)
      const normalizedDomains = domains.map(d =>
        d.endsWith("/") ? d.slice(0, -1) : d
      );

      const isInternal = normalizedDomains.some(domain =>
        url.origin.includes(domain)
      );

      if (isInternal) {
        // Internal link → should NOT have "nofollow" or "sponsored"
        if (rel.includes("nofollow") || rel.includes("sponsored")) {
          return "Internal links must not contain 'nofollow' or 'sponsored'. Only 'dofollow' is allowed.";
        }
      } else {
        // External link → MUST have both "nofollow" and "sponsored"
        if (!(rel.includes("nofollow") && rel.includes("sponsored"))) {
          return "External links must contain both 'nofollow' and 'sponsored'. 'Dofollow' is not allowed.";
        }
      }
    } catch (e) {
      return "Invalid URL detected in one of the links.";
    }
  }

  return true; // all good
};


export const getDomainList = async () => {
  try {
    const response = await getApiCall(DOMAIN({ page: 0, pageSize: 50 }));

    return response?.data?.data?.data?.map(domain => domain?.domainName) || [];
  } catch (error) {
    console.error("Error fetching domains:", error);

    return [];
  }
};

export const validateLinks = async (text, newsType, categoryObject, domains = [], role) => {
  if (newsType === NEWS_TYPE.BREAKING.value) return true; // No link validation for breaking news

  if (["initiatives", "sponsored-content"].includes(categoryObject?.l1?.slug)) {

    const relCheck = checkMissingRel(text, domains, role);
    if (relCheck !== true) return relCheck;
  }

  if (categoryObject?.l1?.slug === "initiatives") return true; // No link validation for initiatives

  const urlRegex = /https?:\/\/[^\s/]+(?:\.[a-z]+)+(\/[^\s]*)?/gi;
  const matches = text?.match(urlRegex) || [];

  const filteredLinks = matches.filter(link => {
    try {
      const url = new URL(link);
      const removeSlashAtEnd = domain => domain?.endsWith("/") ? domain.slice(0, -1) : domain;

      return (
        domains?.some(domain => url?.origin?.includes(removeSlashAtEnd(domain))) &&
        !url?.pathname?.includes("/topics")
      );
    } catch (error) {
      return false;
    }
  });

  if (filteredLinks.length < 1) return "At least one valid link is required.";
  if (filteredLinks.length > 3) return "Maximum 3 links are allowed.";

  return true; // Validation passed
};

export const minWordLength = (value = 0, limit) => {
  if (value < limit) {

    return `Description must have at least ${limit} words`
  }

  return true
}

export const keywordsValidation = (keywords = [], minKeywordsCount = 0) => {
  if (keywords?.length < minKeywordsCount) {
    return `Mimimum ${minKeywordsCount} ${minKeywordsCount === 1 ? 'keyword' : 'keywords'} required`
  }

  return true
}

export const useStyles = makeStyles({
  draggingListItem: {
    background: 'rgb(235,235,235)'
  }
})

export const getStoryDetailPreviewPage = async (lang, completeSlug) => {
  const response = await getApiCall(DOMAIN({ page: 0, pageSize: 50 }))
  let response2 = response?.data?.data?.data || []
  const langObj = response2?.find(eachItem => eachItem?.language === lang)
  const DOMAIN_NAME = langObj?.domainName

  return `${DOMAIN_NAME}${completeSlug}?preview=true`
}

export const handleAgencyNewsMedia = async (imageURL, fileName) => {
  const imageFileObject = await urlToObjectFile(imageURL, generateSlug(fileName))
  let response
  const allVersionsFile = await processAllCenterCrop(imageFileObject, fileName)
  const formData = new FormData()

  allVersionsFile.map(imageFile => {
    formData.append([imageFile?.aspectRatio.key], imageFile.file)
  })
  formData.append('file', imageFileObject)
  formData.append('hidden', 1)

  await upload(formData).then(data => {
    response = data?.data
  })

  return response
}

export const capitalize = (string) => {
  if (!string) return '';

  return string
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

export function getDefaultSelectedAuthor(storyType, source, language, defaultAuthor, userListResponse) {

  if (STORY_TYPE.AGENCY.value === storyType && source) {
    let currentDefaultImage = AGENCY_STORY_SOURCE()?.[language] || AGENCY_STORY_SOURCE()?.['E']

    const authorEmail = Object.values(currentDefaultImage).find(
      eachSource => eachSource.key === source
    )?.email
    const author = userListResponse?.find(eachUser => eachUser.email === authorEmail)

    return author?._id ?? defaultAuthor ?? null
  }

  return defaultAuthor ?? null
}

export function getUniqueStoryId(step, storyInfo) {
  if (step) {

    // if (storyInfo?.story_type === STORY_TYPE.AGENCY.value) {
    //   return `${step}_${storyInfo?.story_assignment_id}`
    // } else {
    // return `${step}_${storyInfo?._id}`
    // }

    return `${step}_${storyInfo?._id}`

  } else {
    return ''
  }
}

export const getUpdatedSlug = (storyDetails) => {
  const slugDate = storyDetails?.publish_at || storyDetails?.createdAt
  if (storyDetails?.slug && slugDate) {
    const currentDate = new Date(slugDate)
    if (!isNaN(currentDate.getTime())) {
      const formattedDate = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(currentDate.getDate()).padStart(2, '0')}`

      let currentSlug = storyDetails.slug.toString().replace(/\/+$/, '')

      const isLiveBlog = storyDetails.story_type === STORY_TYPE.LIVE_BLOG.value
      const hasLiveNews = currentSlug.includes('-live-news')
      const hasDate = new RegExp(`-${formattedDate}`).test(currentSlug)
      const hasSlugId = storyDetails?.slug_id && currentSlug.includes(`-${storyDetails.slug_id}`)

      if (!hasDate || (isLiveBlog && !hasLiveNews) || (storyDetails?.slug_id && !hasSlugId)) {
        // Remove existing slug_id, date, and live-news to rebuild correctly
        const baseSlug = currentSlug
          .replace(/-[a-f0-9]{24}$/, '')
          .replace(/-\d{4}-\d{2}-\d{2}$/, '')
          .replace(/-live-news$/, '')

        return `${baseSlug}${isLiveBlog ? '-live-news' : ''}-${formattedDate}${storyDetails?.slug_id ? `-${storyDetails.slug_id}` : ''
          }`
      }

      return currentSlug
    }
  }

  return storyDetails?.slug || ''
}

export const getUpdatedCompleteSlug = (storyDetails) => {
  const updatedSlug = getUpdatedSlug(storyDetails)
  if (!updatedSlug) return storyDetails?.completeSlug || ''

  let completeSlug = storyDetails?.completeSlug || ''
  completeSlug = completeSlug.replace(/\/+$/, '')

  const slugParts = completeSlug.split('/')
  if (slugParts.length > 0) {
    slugParts[slugParts.length - 1] = updatedSlug

    return slugParts.join('/')
  }

  return updatedSlug
}
