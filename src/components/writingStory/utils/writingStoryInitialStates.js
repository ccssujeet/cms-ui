import { filterDescription, getWordAndCharaterCount } from 'src/utils'
import { IMAGE_ASPECT_RATIO, LANGUAGE, NEWS_TYPE, SAVE_MODE, STORY_TYPE } from 'src/utils/Constants'
import { EOD_DATETIME, MAX_11PM, MIN_9PM, SOD_DATETIME, isFutureDateSelected } from 'src/utils/Date'
import { STORY_ACTION, STORY_STATUS, headlinesValidation, keywordsValidation, minWordLength, validateLinks } from '.'
import { MUST_WATCH_VIDEO, allowedRolesForBackDateSelection, allowedRolesForContentType, allowedRolesForNextStory, allowedRolesForUpdatePublishedDatetime } from './Constants'

export const getInitialState = () => {
  const initialStatesMap = new Map()

  initialStatesMap.set(STORY_TYPE.REGULAR.value, (mode, status = STORY_STATUS.PENDING, newsType, userRole, language, storyInfo, categoryObject) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        comingSoon: {
          visibility: true,
          isComingSoon: {
            rules: {},
            visibility: true,
            name: 'isComingSoon'
          },
          commingSoonDate: {
            rules: (isComingSoon) => {
              return {
                required: isComingSoon ? 'Coming soon date is required' : false
              }
            },
            visibility: true,
            name: 'commingSoonDate'
          }
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: (action, keywords, domains) => {
            return {
              required:
                NEWS_TYPE.BREAKING.value === newsType || action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : 'Description is required',
              validate: {
                validations: value => {
                  const wordCountCheck = minWordLength(
                    getWordAndCharaterCount(value)?.word,
                    newsType === NEWS_TYPE.BREAKING.value ? 0 : 120
                  );

                  const headlineCheck = headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0);
                  const linkCheck = validateLinks(value, newsType, categoryObject, domains, userRole); // New function for link validation

                  if (wordCountCheck === true) {
                    return linkCheck === true ? headlineCheck : linkCheck;
                  } else {
                    return wordCountCheck;
                  }
                }
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 500,
                    message: 'Summary cannot have more than 500 characters'
                  }
            }
          },
          visibility: true
        },
        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: true,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return {
              required: false

              // required: !isCategoryL1Selected ? 'Select L1 category to enable this field' : 'This field is required'
            }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.VIDEO.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story: {
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: (action, keywords) => {
            return {
              required:
                NEWS_TYPE.BREAKING.value === newsType || action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : 'Description is required',
              validate: {
                validations: value => {
                  const checkOne = minWordLength(
                    getWordAndCharaterCount(value)?.word,
                    newsType === NEWS_TYPE.BREAKING.value ? 0 : 10
                  )
                  const checkTwo = headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)

                  if (checkOne === true) {
                    return checkTwo
                  } else {
                    return checkOne
                  }
                }
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },
        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        playlist: {
          display: 'Select Playlist',
          name: 'playlist',
          rules: { required: false },
          visibility: true
        },
        showVideoDetailsPageOnTv: {
          visibility: true,
          rules: { required: false },
          name: "showVideoDetailsPageOnTv",
          label: "Show Video Details Page On Tv"
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: true }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.GALLERY.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 500,
                    message: 'Summary cannot have more than 500 characters'
                  }
            }
          },
          visibility: true
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: false,
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: false,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          validate: {
            validations: value => {
              // return value.length < 2 ? 'Mimimum 2 tags required' : true
              return true
            }
          },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        // Banner Image
        title: translation => translation?.bannerImage?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image caption must be less than 200 characters'
            }
          },
          visibility: true
        },

        // Multiple Media
        multipleMediaSection: {
          cardHeight: 710,
          visibility: true,
          title: translation => translation?.writeContent?.title,
          multipleImages: {
            system: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['16_9'].key },
            imageBank: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['4_3'].key }
          },
          multipleVideos: {
            visibility: false
          },
          limit: {
            min: {
              value: 5,
              message: 'Gallery story must have at least 5 images'
            }
          },
          formFields: {
            imgSource: {
              visibility: true,
              rules: {
                required: 'Source is required',
                maxLength: {
                  value: 50,
                  message: 'Image source must be less than 50 characters'
                }
              }
            },
            imgAlt: {
              visibility: true,
              rules: {
                required: 'Alt text is required'
              }
            },
            imgTextAlignment: {
              visibility: false,
              rules: {
                required: false
              }
            },
            imgCaption: {
              visibility: true,
              rules: {
                required: 'Caption is required',
                validate: {
                  validations: value => {
                    if (getWordAndCharaterCount(filterDescription(value))?.char < 200) {
                      return true
                    } else {
                      return `Caption must be less than 200 characters`
                    }
                  }
                }
              }
            },
            imgRedirectUrl: {
              visibility: false,
              rules: { required: false }
            }
          }
        },

        // 2) Select Video
        video: {
          visibility: false,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.DEEP_FOCUS.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: false,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        descriptionOnModal: {
          rules: {
            required: 'Description body is required'
          },
          visibility: true
        },
        mediaItems: {
          rules: {},
          visibility: true
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 500,
                    message: 'Summary cannot have more than 500 characters'
                  }
            }
          },
          visibility: true
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.LIVE_BLOG.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: false,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        live_blog_headline: {
          rules: () => {
            return {
              required: 'Live blog (Intro) is required',
              validate: {
                validations: value => {
                  return minWordLength(getWordAndCharaterCount(value)?.word, 50)
                }
              }
            }
          },
          visibility: true
        },
        live_blog_conclusion: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {
            required: 'Description body is required'
          },
          visibility: true
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 400,
                    message: 'Summary cannot have more than 400 characters'
                  }
            }
          },
          visibility: true
        },
        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: () => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: () => true
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: () => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: false,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.AGENCY.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 300,
                    message: 'Summary cannot have more than 300 characters'
                  }
            }
          },
          visibility: true
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: () => true
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: action => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: () => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: () => true
              },
              required: false
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: () => {
            return { required: false }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: true,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.OPINION.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },

        opinionQuote: {
          name: 'opinionQuote',
          display: 'Quote',
          rules: {
            required: 'This field is required.',
            maxLength: {
              value: 100,
              message: `Quote must be less than 100 characters`
            }
          },
          visibility: true
        },

        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 500,
                    message: 'Summary cannot have more than 500 characters'
                  }
            }
          },
          visibility: true
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }

            // return { required: !isCategoryL1Selected ? 'Select L1 category' : 'This field is required' }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }

      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.DEBATE.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        poll: {
          name: 'poll',
          display: 'Select Poll',
          rules: { required: 'This field is required' },
          visibility: true
        },
        personality: {
          name: 'personality',
          display: 'Select Personality',
          rules: { required: false },
          visibility: true
        },
        participants: {
          name: 'participants',
          display: 'Select Participants',
          rules: { required: false },
          visibility: false
        },
        type: {
          name: 'debateType',
          requestKey: 'debate_type',
          display: 'Select Debate Type',
          rules: { required: 'This field is required' },
          visibility: true,
          options: {
            DEBATE: {
              value: 'DEBATE',
              display: 'Debate'
            },
            LEADSTORY: {
              value: 'LEAD-STORY',
              display: 'Lead Story'
            },
            NSO: {
              value: 'NATION-SHARPEST-OPINION',
              display: 'Nation Sharpest Opinion'
            },
            SUBCLIP: {
              value: 'SUB-CLIP',
              display: 'Sub Clip'
            }
          }
        },
        hashTag: {
          name: 'hashTag',
          display: 'Hash Tag',
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 35,
              message: 'Hash tag must be less than 35 characters'
            }
          },
          visibility: true
        },
        author: {
          name: 'author',
          display: 'Anchor/Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: false
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: false
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: mode === SAVE_MODE.UPDATE
        },
        showTime: {
          name: 'showTime',
          display: 'Select Show Time',
          rules: { required: 'This field is required' },
          visibility: true,
          minTime: MIN_9PM,
          maxTime: MAX_11PM
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },

        // TODO
        // If Live (Check Box) (Need to have L)

        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: {},
          visibility: false
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: {},
          visibility: false
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }
          },
          visibility: false
        },
        playlist: {
          display: 'Select Playlist',
          name: 'playlist',
          rules: { required: false },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        // 1) Upload Image
        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: true }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }

        // 3) Social Sharing
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.SHOW.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Anchor/Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: false
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: false
        },
        description: {
          rules: (action, keywords) => {
            return {
              required:
                NEWS_TYPE.BREAKING.value === newsType || action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : 'Description is required',
              validate: {
                validations: value => {
                  const checkOne = minWordLength(
                    getWordAndCharaterCount(value)?.word,
                    newsType === NEWS_TYPE.BREAKING.value ? 0 : 10
                  )
                  const checkTwo = headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)

                  if (checkOne === true) {
                    return checkTwo
                  } else {
                    return checkOne
                  }
                }
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },
        poll: {
          name: 'poll',
          display: 'Select Poll',
          rules: { required: 'This field is required' },
          visibility: true
        },
        type: {
          name: 'showType',
          requestKey: 'show_type',
          display: 'Select Shows Type',
          rules: { required: 'This field is required' },
          visibility: true,
          options: {
            EPISODE: {
              value: 'FULL-EPISODE',
              display: 'Full Episode'
            },
            CLIP: {
              value: 'TOTAL-CLIPS',
              display: 'Total Clip'
            }
          }
        },
        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: mode === SAVE_MODE.UPDATE
        },
        showTime: {
          name: 'showTime',
          display: 'Select Show Time',
          rules: { required: false },
          visibility: true,
          minTime: SOD_DATETIME,
          maxTime: EOD_DATETIME
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        playlist: {
          display: 'Select Playlist',
          name: 'playlist',
          rules: { required: false },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: {},
          visibility: false
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: {},
          visibility: false
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }
          },
          visibility: false
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        // 1) Upload Image
        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: true }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }

        // 3) Social Sharing
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.SHORT.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: false,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: false
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: false
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: {},
          visibility: false
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: {},
          visibility: false
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 50,
                message: `Mid headline must be less than 50 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: false,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: {},
          visibility: false
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: {},
          visibility: false
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }
          },
          visibility: false
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        // 1) Upload Image
        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: true }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.WEB_STORY.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: false,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: false
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: false
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: false
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: {},
          visibility: false
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: {},
          visibility: false
        },
        keywords: {
          rules: action => {
            return {
              required: false,

              // required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              // validate: {
              //   minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              // },
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 50,
                message: `Mid headline must be less than 50 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: false
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: false,
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: false,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          rules: { required: false },
          visibility: false
        },
        others: {
          visibility: false
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: {},
          visibility: false
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: {},
          visibility: false
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }
          },
          visibility: false
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: false,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        // 'Banner Image',
        title: translation => translation?.bannerImage?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: true }
        },

        // 1) Upload Image
        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: false,
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: false,
            maxLength: {
              value: 200,
              message: 'Caption must be less than 200 characters'
            }
          },
          visibility: true
        },

        // Multiple Media
        multipleMediaSection: {
          cardHeight: 910,
          visibility: true,
          title: translation => translation?.addMedia?.title,
          multipleImages: {
            // from system and Image bank
            system: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key },
            imageBank: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key }
          },
          multipleVideos: {
            visibility: true,
            aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key
          },
          limit: {
            min: {
              value: 1,
              message: 'Webstories must have at least 1 media'
            }
          },
          formFields: {
            heading: {
              visibility: true,
              rules: {
                required: false,
                maxLength: {
                  value: 75,
                  message: 'Image heading must be less than 75 characters'
                }
              }
            },
            imgSource: {
              visibility: true,
              rules: {
                required: false,
                maxLength: {
                  value: 50,
                  message: 'Image source must be less than 50 characters'
                }
              }
            },
            imgAlt: {
              visibility: true,
              rules: {
                required: 'Alt text is required'
              }
            },
            imgTextAlignment: {
              visibility: true,
              rules: {
                required: 'Text alignment is required'
              }
            },
            imgCaption: {
              visibility: true,
              rules: {
                required: 'Caption is required',

                // validate: {
                //   validations: value => {
                //     if (getWordAndCharaterCount(filterDescription(value))?.char < 150) {
                //       return true
                //     } else {
                //       return `Caption must be less than 150 characters`
                //     }
                //   }
                // }
              }
            },
            imgRedirectUrl: {
              visibility: true,
              rules: { required: false }
            }
          }
        },

        // 2) Select Video
        video: {
          visibility: false,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.VISUAL_STORY.value, (mode, status, newsType, userRole, language, storyInfo) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: false
            }
          }
        },
        newsType: {
          visibility: false,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },

        editor: {
          rules: { required: false },
          visibility: false
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: false
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: false
        },
        description: {
          rules: () => {
            return {
              required: false,
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {}
          },
          visibility: false
        },

        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: {},
          visibility: false
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: {},
          visibility: false
        },
        keywords: {
          rules: action => {
            return {
              required: false,

              // required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              // validate: {
              //   minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              // },
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 50,
                message: `Mid headline must be less than 50 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: false
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: false
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: false,
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: false,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          rules: { required: false },
          visibility: false
        },
        others: {
          visibility: false
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: {},
          visibility: false
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: {},
          visibility: false
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return { required: false }
          },
          visibility: false
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: false,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        // 'Banner Image',
        title: translation => translation?.bannerImage?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: true }
        },

        // 1) Upload Image
        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: false,
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: false,
            maxLength: {
              value: 200,
              message: 'Caption must be less than 200 characters'
            }
          },
          visibility: true
        },

        // Multiple Media
        multipleMediaSection: {
          cardHeight: 910,
          visibility: true,
          title: translation => translation?.addMedia?.title,
          multipleImages: {
            // from system and Image bank
            system: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key },
            imageBank: { visibility: true, aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key }
          },
          multipleVideos: {
            visibility: true,
            aspectRatio: IMAGE_ASPECT_RATIO['9_16'].key
          },
          limit: {
            min: {
              value: 1,
              message: 'Visual stories must have at least 1 media'
            }
          },
          formFields: {
            heading: {
              visibility: true,
              rules: {
                required: false,
                maxLength: {
                  value: 75,
                  message: 'Image heading must be less than 75 characters'
                }
              }
            },
            imgSource: {
              visibility: true,
              rules: {
                required: false,
                maxLength: {
                  value: 50,
                  message: 'Image source must be less than 50 characters'
                }
              }
            },
            imgAlt: {
              visibility: true,
              rules: {
                required: 'Alt text is required'
              }
            },
            imgTextAlignment: {
              visibility: true,
              rules: {
                required: 'Text alignment is required'
              }
            },
            imgCaption: {
              visibility: true,
              rules: {
                required: 'Caption is required',

                // validate: {
                //   validations: value => {
                //     if (getWordAndCharaterCount(filterDescription(value))?.char < 150) {
                //       return true
                //     } else {
                //       return `Caption must be less than 150 characters`
                //     }
                //   }
                // }
              }
            },
            imgRedirectUrl: {
              visibility: true,
              rules: { required: false }
            }
          }
        },

        // 2) Select Video
        video: {
          visibility: false,
          rules: { required: false }
        },

        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  initialStatesMap.set(STORY_TYPE.QUESTIONNAIRE.value, (mode, status = STORY_STATUS.PENDING, newsType, userRole, language, storyInfo, categoryObject) => {
    return {
      writingPage: {
        campaign: {
          visibility: true,
          isExternal: {
            rules: {},
            visibility: true,
            name: 'isExternal'
          },
          externalURL: {
            rules: (isExternal) => {
              return {
                required: isExternal ? 'External campaigns require an external URL' : false
              }
            },
            visibility: true,
            name: 'externalURL'
          },
          expiry: {
            rules: (isExternal) => {
              return {
                validate: {
                  validations: expiryDateTime => {
                    if (!isExternal) return true

                    if (isFutureDateSelected(expiryDateTime)) {
                      return true
                    }

                    return 'Ensure the selected date and time are in the future'
                  }
                }
              }
            },
            visibility: true,
            name: 'expiry'
          }
        },
        sponsored: {
          rules: {},
          visibility: true,
          name: 'isSponsored'
        },
        comingSoon: {
          visibility: true,
          isComingSoon: {
            rules: {},
            visibility: true,
            name: 'isComingSoon'
          },
          commingSoonDate: {
            rules: (isComingSoon) => {
              return {
                required: isComingSoon ? 'Coming soon date is required' : false
              }
            },
            visibility: true,
            name: 'commingSoonDate'
          }
        },
        categories: {
          visibility: true,
          rules: {},
          config: {
            categoryL1: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: true,
              visibility: true
            },
            categoryL2: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL3: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            },
            categoryL4: {
              disabled: ((storyInfo?.publish_at || '')?.length > 0),
              required: false,
              visibility: true
            }
          }
        },
        newsType: {
          visibility: true,
          rules: { required: false }
        },
        storyType: {
          rules: { required: 'This field is required' },
          visibility: true,
          disabled: mode === SAVE_MODE.UPDATE && status === STORY_STATUS.PUBLISH
        },
        author: {
          name: 'author',
          display: 'Author',
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required'
            }
          },
          visibility: true
        },
        editor: {
          rules: { required: false },
          visibility: true
        },
        reporter: {
          rules: { required: false },
          visibility: false
        },
        recommendedStory: {
          rules: {},
          visibility: true
        },
        also_read_story:{
          rules: {},
          visibility: true
        },
        interLinkStory: {
          rules: {},
          visibility: language !== 'RB' ? allowedRolesForNextStory.includes(userRole) : true
        },
        description: {
          rules: (action, keywords, domains) => {
            return {
              required:
                NEWS_TYPE.BREAKING.value === newsType || action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : 'Description is required',
              validate: {
                validations: value => {
                  const wordCountCheck = minWordLength(
                    getWordAndCharaterCount(value)?.word,
                    newsType === NEWS_TYPE.BREAKING.value ? 0 : 120
                  );

                  const headlineCheck = headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0);
                  const linkCheck = validateLinks(value, newsType, categoryObject, domains, userRole); // New function for link validation

                  if (wordCountCheck === true) {
                    return linkCheck === true ? headlineCheck : linkCheck;
                  } else {
                    return wordCountCheck;
                  }
                }
              }
            }
          },
          visibility: true
        },
        descriptionOnModal: {
          rules: {},
          visibility: false
        },
        summary: {
          rules: action => {
            return {
              required: action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'Summary is required',
              maxLength:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT
                  ? false
                  : {
                    value: 500,
                    message: 'Summary cannot have more than 500 characters'
                  }
            }
          },
          visibility: true
        },
        prefix: {
          name: 'prefix',
          display: 'Select Prefix',
          rules: { required: false },
          visibility: true
        },
        sticker: {
          name: 'sticker',
          display: 'Select Sticker',
          rules: { required: false },
          visibility: true
        },
        keywords: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              validate: {
                minKeywords: value => keywordsValidation(value, newsType === NEWS_TYPE.BREAKING.value ? 1 : 1)
              }
            }
          },
          visibility: true
        },
        contentType: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForContentType?.includes(userRole),
          disabled: false
        },
        longHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 200,
                message: `Long headline must be less than 200 characters`
              },
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              }
            }
          },
          visibility: true
        },
        midHeadline: {
          rules: (action, keywords) => {
            return {
              required:
                action === STORY_ACTION.ASSIGN || action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 72,
                message: `Mid headline must be less than 72 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              }
            }
          },
          visibility: true
        },
        shortHeadline: {
          rules: action => {
            return {
              required: action === STORY_ACTION.DRAFT ? false : 'This field is required',
              maxLength: {
                value: 25,
                message: `Short headline must be less than 25 characters`
              },
              validate: {
                validations: () => true
              }
            }
          },
          visibility: true
        },
        slug: {
          rules: action => {
            return {
              required: 'This field is required',
              pattern: {
                value: /^[^/]*$/,
                message: `'/' not allowed`
              }
            }
          },
          disabled: ((storyInfo?.publish_at || '')?.length > 0),
          visibility: true
        },
        generateSlug: {
          visibility: (language === LANGUAGE.ENGLISH.value || language === LANGUAGE.RBUSINESS.value)
        },
        updatedDateTime: {
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
        },
        publishDateTime: {
          rules: { required: 'This field is required' },
          visibility: allowedRolesForUpdatePublishedDatetime.includes(userRole) && status === STORY_STATUS.PUBLISH,
          allowFutureDateSelection: status === STORY_STATUS.PUBLISH,
          allowPastDateSelection: allowedRolesForBackDateSelection?.includes(userRole) && mode === SAVE_MODE.UPDATE
        },
        statusCode: {
          rules: {
            required: false
          },
          visibility: false,
        },
        storyRedirect: {
          rules: {
            required: false,
            minLength: {
              value: 10,
              message: 'URL must have at least 10 characters'
            },
            maxLength: {
              value: 255,
              message: 'URL cannot have more than 255 characters'
            }
          },
          visibility: false
        },
        metaTitle: {
          rules: keywords => {
            return {
              maxLength: {
                value: 200,
                message: `Meta title must be less than 200 characters`
              },
              validate: {
                validations: value => headlinesValidation(value, keywords, 0)
              },
              required: 'This field is required'
            }
          },
          visibility: true
        },
        metaDescription: {
          rules: keywords => {
            return {
              required: newsType === NEWS_TYPE.BREAKING.value ? false : 'This field is required',
              validate: {
                validations: value =>
                  headlinesValidation(value, keywords, newsType === NEWS_TYPE.BREAKING.value ? 0 : 0)
              },
              maxLength: {
                value: 300,
                message: 'Meta Description must be less than 300 characters'
              }
            }
          },
          visibility: true
        },
        aiSummary: {
          visibility: newsType === NEWS_TYPE.GENERAL.value,
          rules: {
            required: false,
            minLength: {
              value: 1,
              message: 'AI Summary must have atleast 1 point'
            }
          }
        },
        inshorts: {
          visibility: true
        },
        questionnaire: {
          visibility: true,
          title: {
            rules: {
              required: true,
              maxLength: {
                value: 200,
                message: `Questionnaire title must be less than 200 characters`
              },
            }
          },
          description: {
            rules: { required: false }
          },
          faq: {
            rules: {
              required: false,
              maxLength: {
                value: 10,
                message: 'Questionnaire FAQ must be less than 10 items'
              },
              minLength: {
                value: 1,
                message: 'Questionnaire FAQ must be more than 1 item'
              }
            }
          },
          additionalText: {
            rules: { required: false }
          }

        },
        others: {
          visibility: true
        },
        multiSelectTagManager: {
          display: 'Select Tags',
          name: 'multiSelectTagManager',
          rules: { required: false },
          visibility: true
        },
        socialHashtags: {
          display: 'Social HashTags',
          name: 'socialHashtags',
          rules: { required: false },
          visibility: true
        },
        state: {
          display: 'Select State',
          name: 'state',
          rules: { required: false },
          visibility: true
        },
        city: {
          display: 'Select City',
          name: 'city',
          rules: { required: false },
          visibility: true
        },
        customCanonicalUrl: {
          display: 'Custom Canonical URL',
          name: 'customCanonicalUrl',
          rules: { required: false },
          visibility: true
        },
        alternateUrl: {
          display: 'Alternate URL',
          name: 'alternateUrl',
          rules: { required: false },
          visibility: true
        },
        disclaimer: {
          display: 'Select Disclaimer',
          name: 'disclaimer',
          rules: isCategoryL1Selected => {
            return {
              required: false

              // required: !isCategoryL1Selected ? 'Select L1 category to enable this field' : 'This field is required'
            }
          },
          visibility: true
        },
        extraAddedTags: {
          rules: {
            required: false
          },
          visibility: true
        },
        seoFooter: {
          visibility: true
        },
        mustWatchVideo: {
          options: Object.values(MUST_WATCH_VIDEO),
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      mediaPage: {
        title: translation => translation?.mediaSection?.title,

        chooseBannerImage: {
          imageBank: { visibility: true },
          system: { visibility: false }
        },

        imageTitle: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageAltText: {
          rules: { required: 'This field is required' },
          visibility: true
        },
        imageSrc: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 50,
              message: 'Image source must be less than 50 characters'
            }
          },
          visibility: true
        },
        imageCaption: {
          rules: {
            required: 'This field is required',
            maxLength: {
              value: 200,
              message: 'Image source must be less than 200 characters'
            }
          },
          visibility: true
        },

        // 2) Select Video
        video: {
          visibility: true,
          rules: { required: false }
        },
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: translation =>
              status === STORY_STATUS.PUBLISH ? translation?.saveAndPublish : translation?.saveAndContinue,
            visibility: true
          }
        }
      },
      publishPage: {
        actions: {
          saveAsDraft: {
            visibility: status !== STORY_STATUS.PUBLISH
          },
          assign: {
            visibility: false

            // visibility: mode === SAVE_MODE.UPDATE
          },
          save: {
            display: 'Publish',
            visibility: true
          }
        }
      }
    }
  })

  return initialStatesMap
}
