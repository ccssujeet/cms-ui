import { MODULE } from './constants'

let templateCommonField = {
  title: 'Title',
  subTitle: 'Sub Title',
  widgetType: 'Select Widget Type',
  selectTemplate: 'Select Template',
  mSelectTemplate: 'Select Mobile Template',
  name: 'Section Name',
  templateType: 'Template Type',
  mTemplateType: 'Mobile Template Type',
  dGrid: 'Desktop Grid',
  mGrid: 'Mobile Grid',
  dDataCol: 'Desktop Data Col',
  mDataCol: 'Mobile Data Col',
  redirectUrl: 'Redirect URL',
  isBigBreaking: 'Big Breaking News',

  //-------- Color Info -----

  primaryColor: 'Primary Color',
  secondaryColor: 'Secondary Color',
  bgColor: 'Background Color',
  headerColor: 'Header Color',
  headerBgColor: 'Header Bg-Color',
  cardBgColor: 'Card Bg-Color'
}


export const ENGLISH = {
  [MODULE.userManagement]: {
    title: 'User Management',
    listing: {
      title: 'User List',
      tableColumn: {
        user: 'User',
        email: 'Email',
        role: 'Role',
        status: 'Status',
        action: 'Action'
      },
      action: {
        add: 'Add User'
      }
    },
    upsert: {
      create: {
        title: 'Add user'
      },
      update: {
        title: 'Update user'
      },
      action: {
        back: 'Back',
        next: 'Next',
        save: 'Save'
      },
      step: {
        one: {
          title: 'Account Details',
          subtitle: 'Enter your Account Details'
        },
        two: {
          title: 'Permission',
          subtitle: 'Permission Access',
          preview: {
            title: 'User Information',
            column: {
              resource: 'Resource',
              access: 'Access'
            }
          }
        }
      },
      userProfile: {
        action: {
          upload: 'Upload Profile Image *',
          reset: 'Reset'
        },
        note: 'Allowed PNG or JPEG. Max size of 500K.'
      },
      firstName: 'First Name *',
      lastName: 'Last Name *',
      email: 'Email *',
      position: 'Position',
      role: 'Select Role',
      status: 'Status',
      designation: 'Designation',
      bio: 'Bio',
      accountType: 'Account Type',
      gender: 'Gender',
      dob: 'Date of Birth',
      facebook: 'Facebook',
      twitter: 'Twitter',
      linkedin: 'LinkedIn',
      instagram: 'Instagram',
      threads: 'Threads',
      pinterest: 'Pinterest',
      youtube: 'Youtube',
      wikipedia: 'Wikipedia',
    }
  },
  [MODULE.agencyStory]: {
    title: 'Agency Story',
    listing: {
      title: 'Agency Story',
      tab: {
        PTI: 'PTI Offical',
        APNEWS: 'AP News',
        ANI: 'ANI Offical',
        IANI: 'IANS Offical',
        REUTERS: 'Reuters Offical'
      },
      tableColumn: {
        image: 'Image',
        title: 'Headline',
        updatedAt: 'Update At'
      }
    }
  },
  [MODULE.dashboard]: {
    tableColumn: {
      story: 'Story',
      headline: 'Headline',
      path: 'Path',
      userInfo: 'Info',
      dates: 'Dates',
      elapsedTime: 'Elapsed Time',
      actions: 'Actions',
      comments: 'Comments'
    },

    [MODULE.writer]: {
      title: `Writer's Dashboard`,
      listing: {
        title: `Writer's Dashboard`
      },
      action: {
        createStory: 'Create story',
        assignStory: 'Assign story'
      },
      tab: {
        assigned: 'Assigned',
        todo: 'Todo',
        live: 'Live Stories',
        draft: 'Draft'
      }
    },
    [MODULE.editor]: {
      title: `Editor's Dashboard`,
      listing: {
        title: `Editor's Dashboard`
      },
      action: {
        createStory: 'Create story',
        assignStory: 'Assign story'
      },
      tab: {
        assigned: 'Assigned',
        p2p: 'Pending To Publish',
        live: 'Live Stories',
        draft: 'Draft',
        schedule: 'Schedule'
      }
    }
  },
  [MODULE.storyWriting]: {
    [MODULE.assignment]: {
      title: 'Assign a Story',
      action: {
        reset: 'Reset',
        assign: 'Assign'
      }
    },
    [MODULE.creation]: {
      title: 'Write a Story',
      steps: {
        write: {
          title: 'Write'
        },
        media: {
          title: 'Media'
        },
        publish: {
          title: 'Publish'
        }
      },
      action: {
        addMediaItems: 'Add Media Items',
        addSection: 'Add Section',
        addExtraTags: 'Add Extra Tags',

        addAiSummary: '➕ Add',
        generateAiSummary: '⚡Generate',

        addInshort: 'Add Inshort',
        addQuestionnaireFaq: 'Add FAQ',

        generateSlug: value => (value ? 'Regenerate Slug' : 'Generate Slug'),

        previous: 'Previous',
        saveAsDraft: 'Save as Draft',
        reassign: 'Reassign',
        saveAndContinue: 'Save & Continue',
        saveAndPublish: 'Save & Publish',

        chooseBannerImage: 'Choose Banner Image',
        chooseBannerImageFromSystem: 'Choose Banner Image From System',
        chooseImages: 'Choose Images',

        chooseVideo: 'Choose Video',
        chooseVideos: 'Choose Videos',

        chooseImagesFromSystem: 'Choose Image From System',

        publish: 'Publish',
        schedule: 'Schedule',
        preview: 'Preview',
        submit: 'Submit'
      }
    },
    dialog: {
      title: 'Publish Confirmation',
      message: (storyAction = 'publish') => `Are you sure you want to ${storyAction} the story?`,
      publishAt: 'Publish datetime',
      longHeadline: 'Long Headline',
      slug: 'Slug',
      completeSlug: 'Complete Slug',
      category: 'Category',
      aiSummary: 'AI Summary Points',
      updateAt: 'Update datetime',
      action: { no: 'No', yes: (action = 'Publish Now!') => `Yes, ${action}` }
    },
    section: {
      // Writing Page
      publishDateTime: { title: 'Publish Date & Time' },
      campaign: { unibit: { title: 'Campaign' } },
      category: { title: 'Categories' },
      seo: { title: 'SEO' },
      indicativeHeadline: { title: 'Indicative Headline / Story Line' },
      headline: { title: 'Headline' },
      body: { title: 'Body' },
      aiSummary: { title: 'AI Summary' },
      inshorts: { title: 'Inshorts' },
      questionnaire: { title: 'Questionnaire' },
      linkStories: { title: 'Link Stories' },
      mustWatchVideo: { title: 'Must Watch Video' },
      others: { title: 'Others' },

      // Media Page
      mediaSection: { title: 'Media Section' },
      bannerImage: { title: 'Banner Image', cardTitle: 'Aspect Ratio' },
      addMedia: { title: 'Add Media', cardTitle: 'Media' },
      writeContent: { title: 'Write Content' },

      // Publish
      socialSharing: {
        title: 'Social Sharing',
        facebook: 'Facebook',
        twitter: 'Twitter'
      }
    },
    formFields: {
      // Writing Page
      publishDateTime: 'Publish Date and Time',
      showTime: 'Select Show Time',

      isExternal: (checked = false) => `Is this a campaign URL? (${checked ? 'Yes' : 'No'})`,
      externalURL: 'Campaign URL',
      expiry: 'Expiry Datetime',

      sponsored: (checked) => `Is this story sponsored? (${checked ? 'Yes' : 'No'})`,

      storyType: 'Story Type',
      newsType: 'News Type',
      author: 'Author',
      assignTo: 'Assign To',
      editedBy: 'Edited By',
      reportedBy: 'Reported By',

      poll: 'Select Poll',
      type: 'Select Debate Type',
      hashTag: 'Hash Tag',
      contentType: 'Content Type',
      personality: 'Select Personality',
      participants: 'Select Participants',
      opinionQuote: 'Quote',

      metaTitle: 'Meta Title',
      metaDescription: 'Meta Description',
      slug: 'Slug',

      indicativeHeadline: 'Indicative Headline',
      shortHeadline: 'Short Headline',
      midHeadline: 'Mid Headline',
      longHeadline: 'Long Headline',
      summary: 'Summary',

      notes: 'Notes',

      bodyCopy: {
        title: 'Write your story...',
        density: 'Density',
        count: 'Count',
        words: 'Words',
        characters: 'Characters',
        plagiarism: 'Plagiarism',
        unique: 'Unique',
      },

      questionnaire: {
        title: 'Title',
      },

      recommendedStory: 'Select Next Stories',
      nextStory: 'Select Related Stories (Home/Category pages)',
      alsoReadStory: 'Select Also Read Stories',
      selectMustWatchVideo: 'Select Must Watch Video',
      embedYoutubeVideo: 'Embed Youtube Video',

      storyRedirect: 'Story Redirect',
      prefix: 'Select Prefix',
      sticker: 'Select Sticker',
      tags: 'Select Tags',
      state: 'Select State',
      city: 'Select City',
      disclaimer: 'Select Disclaimer',
      customCanonicalUrl: 'Custom Canonical URL',
      alternateUrl: 'Alternate URL',
      playlist: 'Select Playlist',

      // Media Page
      image: {
        heading: 'Heading',
        title: 'Title',
        source: 'Source',
        caption: 'Caption',
        alt: 'Alt Text',
        redirectUrl: 'Redirect URL'
      }
    }
  },
  [MODULE.debate]: {
    title: 'The Debates',
    listing: {
      title: 'Debate List'
    },
    action: {
      create: 'Create Debate'
    }
  },
  [MODULE.categoryManagement]: {
    title: 'Category Management',
    listing: {
      title: 'Category Listing',
      tableColumn: {
        title: 'Name',
        menuTitle: 'Menu Name',
        parentTitle: 'Parent Title',
        visible: 'Visible',
        enabled: 'Enabled',
        action: 'Action'
      }
    },
    action: {
      create: 'Create',
      update: 'Update',
      reset: 'Reset'
    },
    upsert: {
      create: {
        title: level => `Create Category ${level}`
      },
      update: {
        title: level => `Update Category ${level}`
      },
      section: {
        categoryInfo: 'Category Info',
        bannerInfo: 'Banner Info',
        seo: 'Seo Section',
        redirection: 'Redirection Config Section',
        storyType: 'Story Type',
        menu: 'Menu Section',
        visibilityConfig: 'Visibility config',
        subNavigation: 'Sub-navigation',
        topNavigation: 'Top-navigation',
        others: 'Others'
      },
      message: {
        subNavDataNotFound: 'No Sub-Categories Found',
        topNavDataNotFound: 'No Top-Categories Found'
      },
      formFields: {
        categoryTitle: 'Category Name',
        categorySlug: 'Category Slug',
        frontendTitle: 'Frontend Name',
        backgroungColorCode: 'Background Color Code',
        fontColorCode: 'Font Color Code',
        description: 'Description',

        uploadThumbnailImage: 'Upload Thumbnail Image',
        uploadTitleImage: 'Upload Title Image',
        uploadBannerImage: 'Upload Banner Image',

        uploadMobileTitleImage: 'Upload Title Image (SEO Metadata)',
        uploadMobileBannerImage: 'Upload Mobile Banner Image',
        uploadAppBannerImage: 'Upload App Banner Image',

        metaTitle: 'Meta title',
        metaKeyword: 'Meta keywords',
        metaDescription: 'Meta description',

        type: 'Select Type',
        template: 'Select Template',
        pinnable: 'Pinnable',

        menuTitle: 'Menu Title',
        position: 'Position',

        showInTopNavBar: { title: 'Show in Top Nav Bar', yes: 'Yes', no: 'No' },
        showInHamburgerMenu: { title: 'Show in Hamburger Menu', yes: 'Yes', no: 'No' },

        publish: { title: 'Publish', yes: 'Yes', no: 'No' },
        enable: { title: 'Enable', yes: 'Yes', no: 'No' },
        visible: { title: 'Visible', yes: 'Yes', no: 'No' },

        title: 'Title',
        redirectUrl: 'Redirect URL',

        doFollow: 'Do follow',
        noFollow: 'No follow',

        openInNewTabYes: 'Open in new tab? (Yes)',
        openInNewTabNo: 'Open in new tab? (No)',

        statusCode: 'Status Code',

        bannerRedirectUrl: 'Banner Redirect URL'
      }
    }
  },
  [MODULE.pollManagement]: {
    title: 'Poll Manager',
    listing: {
      title: 'Poll Listing',
      tableColumn: {
        question: 'Question',
        createdAt: 'Created At',
        updatedAt: 'Updated At',
        publish: 'Publish',
        action: 'Actions'
      }
    },
    action: {
      create: 'Create',
      update: 'Update',
      reset: 'Reset',
      addPollOption: 'Add new poll option',
      onlyThreeOptionsAllowed: 'Only 3 options are allowed'
    },
    upsert: {
      create: {
        title: 'Create Poll'
      },
      update: {
        title: 'Update Poll'
      }
    },
    formFields: {
      title: 'Poll Title',
      question: 'Write your poll question...',
      option1: 'Option 1',
      option2: 'Option 2',
      option3: 'Option 3',

      description: 'Description',
      slug: 'Slug',
      hashTag: 'Hash Tag',

      startDateTime: 'Start Date and Time',
      endDateTime: 'End Date and Time',
      uploadThumbnailImage: 'Upload Image',
      pollHeaderBackgroundColor: {
        title: 'Background color of the poll header section',
        helperText: colorCode => `Selected color code: ${colorCode}`
      },
      pollHeaderTextColor: {
        title: 'Text color of the poll header section',
        helperText: colorCode => `Selected color code: ${colorCode}`
      },

      visibility: visible => `Visibility on the website (${visible ? 'Visible' : 'Hidden'})`,
      showResult: 'Show Result',
      publish: 'Publish'
    }
  },
  [MODULE.errorLogs]: {
    title: 'Error Logs',
    listing: {
      title: 'Error Logs Listing',
      action: 'Export to Excel',
      tableColumn: {
        pageUrl: 'Page Url',
        requestHeader: 'Domain',
        device: 'Device',
        errorCode: 'HTTP Status Code',
        createdAt: 'Created At',
      }
    }
  },
  [MODULE.redirectUrlManager]: {
    title: 'Redirect Url Manager',
    listing: {
      title: 'Redirect Url Listing',
      tableColumn: {
        srcUrl: 'Src Url',
        targetUrl: 'Target Url',
        statusCode: 'Status Code',
        isActive: 'isActive',
        updatedAt: 'Updated At',
        action: 'Actions'
      }
    },
    action: {
      create: 'Create',
      update: 'Update'
    },
    upsert: {
      create: {
        title: 'Create Redirect'
      },
      update: {
        title: 'Update Redirect'
      }
    },
    formFields: {
      srcUrl: 'Src Url',
      targetUrl: 'Target Url',
      statusCode: 'Status Code',
      publish: 'Publish',
      actions: 'Actions'
    }
  },
  [MODULE.quicks]: {
    title: 'Quicks',
    listing: {
      title: 'Quick Listing'
    }
  },
  [MODULE.newsManagement]: {
    [MODULE.breakingNews]: {
      title: 'Breaking News - Widget Manager',
      listing: {
        title: 'Breaking News Listing'
      },
      upsert: {
        create: { title: 'Create Breaking News' },
        update: { title: 'Update Breaking News' }
      }
    },
    [MODULE.globalBreakingNews]: {
      title: 'Global Breaking - Widget Manager',
      listing: {
        title: 'Global Breaking News Listing'
      },
      upsert: {
        create: { title: 'Create Global Breaking News' },
        update: { title: 'Update Global Breaking News' }
      }
    },
    action: {
      create: 'Create',
      uploadThumbnailImage: 'Upload Thumbnail Image'
    },
    tableColumn: {
      title: 'Headline',
      validity: 'Valid till',
      status: 'Status',
      delete: 'Delete',
      edit: 'Edit'
    },
    formFields: {
      source: 'Select Source',
      title: 'Title',
      url: 'URL',
      validity: 'Valid Till',
      relatedStory: 'Related Story',
      icon: {
        title: 'Icon',
        read: 'Read',
        watch: 'Watch'
      },
      status: 'Status'
    }
  },
  [MODULE.pageManager]: {
    title: 'Page Manager',
    listing: {
      title: 'Page Listing',
      tableColumn: {
        title: 'Title',
        path: 'Path',
        pageType: 'Page Type',
        categoryLevel: 'Category Level',
        status: 'Status',
        action: 'Actions'
      }
    },
    detailPage: {
      page: {
        title: 'Page Manager'
      },
      category: {
        title: 'Category Page Manager'
      },
      fields: {
        sectionType: 'Select Section Type'
      },
      sectionTitle: 'Section Heading',
      action: {
        addSection: 'Add Section',
        addExtraTags: 'Add Extra Tags',

        add: 'Add',
        update: 'Update',
        delete: 'Delete',

        reset: 'Reset',
        publish: 'Publish',
        publishing: 'Publishing...'
      }
    }
  },
  [MODULE.playlistManager]: {
    title: 'Playlist Manager',
    listing: {
      title: 'Playlist Listing',
      tableColumn: {
        title: 'Playlist Name',
        videoCount: 'No. of Videos',
        status: 'Status',
        action: 'Actions'
      }
    },
    upsert: {
      create: { title: 'Create playlist' },
      update: { title: 'Update playlist' }
    },
    action: {
      create: 'Create',
      update: 'Update',
      uploadThumbnailImage: 'Upload Thumbnail Image'
    },
    formFields: {
      name: 'PLaylist Name',
      slug: 'Slug',
      metaTitle: 'Meta Title',
      metaDescription: 'Meta Description',
      metaKeyword: 'Meta Keyword'
    },
    section: {
      playlistVideos: 'Playlist Videos'
    }
  },
  [MODULE.imageBank]: {
    title: 'Image Bank Manager',
    listing: {
      title: 'Image Bank Listing'
    },
    upsert: {
      create: {
        title: 'Upload a new Image'
      },
      update: {
        title: 'Update an Image'
      },
      section: {
        aspectRatio: 'Aspect Ratio'
      }
    },
    action: {
      save: 'Save Image',
      update: 'Update Image',
      delete: 'Delete Image',
      close: 'Close',
      addImage: 'Add Image',
      addGIF: 'Add GIF',
      addSingleImage: 'Add Single Image',
      loading: 'Loading',
      loadMore: 'Load More'
    },
    formFields: {
      title: 'Image Title',
      source: 'Image Source',
      keywords: 'Image Keywords',
      caption: 'Image Caption',
      alt: 'Image Alt Text'
    }
  },

  [MODULE.videoBank]: {
    title: 'Video Bank Manager',
    listing: {
      title: 'Video Bank Listing'
    },
    upsert: {
      create: {
        title: 'Upload a new Video'
      },
      update: {
        title: 'Update an Video'
      },
      section: {
        aspectRatio: 'Aspect Ratio'
      }
    },
    action: {
      save: 'Save Video',
      update: 'Update Video',
      delete: 'Delete Video',
      close: 'Close',
      addVideo: 'Add Video',
      loading: 'Loading',
      loadMore: 'Load More'
    },
    formFields: {
      title: 'Video Title',
      source: 'Video Source',
      keywords: 'Video Keywords',
      caption: 'Video Caption',
      alt: 'Video Alt Text'
    }
  },
  [MODULE.disclaimerManager]: {
    title: 'Disclaimer Manager',
    listing: {
      title: 'Disclaimer Listing',
      tableColumn: {
        title: 'Title',
        createdAt: 'Created At',
        status: 'Status',
        action: 'Actions'
      }
    },
    upsert: {
      create: {
        title: 'Create Disclaimer'
      },
      update: {
        title: 'Update Disclaimer'
      }
    },
    action: {
      create: 'Create',
      save: 'Save',
      reset: 'Reset',
      update: 'Update'
    },
    formFields: {
      title: 'Title',
      author: 'Select Author',
      tags: 'Select Tags',
      validForm: 'Valid From Date and Time (Published date) *',
      validTill: 'Valid Till Date and Time (Published date) *',
      disclaimer: 'Write your disclaimer...',
      status: 'Status'
    }
  },
  [MODULE.stickerAndPrefix]: {
    title: 'Sticker and Prefix Manager',
    [MODULE.prefix]: {
      title: 'Prefix Manager',
      listing: {
        title: 'Prefix Listing'
      },
      upsert: {
        create: {
          title: 'Create Prefix'
        },
        update: {
          title: 'Update Prefix'
        },
        formFields: {
          title: 'Prefix Name',
          visibility: visible => `Visibility on the website (${visible ? 'Visible' : 'Hidden'})`
        }
      }
    },
    [MODULE.sticker]: {
      title: 'Sticker Manager',
      listing: {
        title: 'Sticker Listing'
      },
      upsert: {
        create: {
          title: 'Create Sticker'
        },
        update: {
          title: 'Update Sticker'
        },
        formFields: {
          title: 'Sticker Name',
          style: 'Sticker Style',
          visibility: visible => `Visibility on the website (${visible ? 'Visible' : 'Hidden'})`
        }
      }
    },
    action: {
      create: 'Create',
      update: 'Update'
    },
    tableColumn: {
      title: 'Title',
      updatedAt: 'Updated At',
      createdAt: 'Created At',
      publish: 'Published',
      action: 'Actions'
    }
  },
  [MODULE.tagAndPersonality]: {
    title: 'Tag/Personality Manager',
    listing: {
      title: 'Tag/Personality Listing',
      tableColumn: {
        title: 'Name',
        createdAt: 'Created At',
        updatedAt: 'Updated At',
        type: 'Type',
        status: 'Status',
        action: 'Actions'
      },
      filter: {
        type: {
          title: 'Type',
          tag: 'Tag',
          personality: 'Personality'
        },
        status: {
          title: 'Status',
          active: 'Active',
          inactive: 'Inactive'
        }
      }
    },
    upsert: {
      create: {
        title: 'Create Tag/Personatlity'
      },
      update: {
        title: 'Update Tag/Personatlity'
      },
      formFields: {
        name: 'Name',
        type: 'Type',
        slug: 'Slug',
        keywords: {
          alt: 'Enter alternative keywords',
          notIncluding: 'Enter not including keywords ',
          meta: 'Enter meta keywords'
        },
        metaTitle: 'Meta Title',
        metaDescription: 'Meta Description',
        description: 'Description',
        status: 'Status'
      }
    },
    action: {
      create: 'Create',
      update: 'Update',
      uploadTagPersonalityImage: 'Upload Tag/Personality Image'
    }
  },
  [MODULE.report]: {
    title: 'Report Manager',
    [MODULE.articlesReport]: {
      title: 'Articles Report',
      listing: {
        title: 'Report Module',
        tableColumn: {
          categoryName: 'Category Name',
          regular: 'Regular',
          liveBlog: 'Live Blog',
          video: 'Video',
          gallery: 'Gallery',
          agency: 'Agency',
          opinion: 'Opinion',
          deepFocus: 'Deep Focus',
          shows: 'Shows',
          shorts: 'Shorts',
          debate: 'Debate',
          webStories: 'Web Stories',
          visualStories: 'Visual Stories',
        }
      },
      action: {
        exportToExcel: 'Export'
      }
    }
  },
  [MODULE.notification]: {
    title: 'Notification',
    upsert: {
      create: { title: 'Send Notification' },
      update: { title: 'Update Notification' }
    },
    tab: {
      schedule: 'Schedule Notification',
      sent: 'Sent Notifiction'
    },
    listing: {
      title: 'Notification Listing',
      tableColumn: {
        image: 'Image',
        title: 'Title',
        description: 'Description',
        url: 'URL',
        topic: 'Topic',
        scheduleAt: 'Schedule At',
        status: 'Status',
        isDeleted: 'Active',
        action: 'Actions'
      }
    },
    formField: {
      type: 'Type',
      poll: 'Select Poll',
      selectPlatform: 'Select Platform',
      title: 'Title',
      description: 'Description',
      image: 'Image',
      url: 'Landing Page URL',
      selectTopic: 'Select Topic',
      selectDataTime: 'Schedule Notification Datetime'
    },
    action: {
      create: 'Send Notification',
      update: 'Update Notification',
      sendNow: 'Send Now',
      schedule: 'Schedule Notification',
      uploadThumbnailImage: 'Upload Thumbnail Image'
    }
  },

  [MODULE.staticPages]: {
    title: 'Static Pages',
    upsert: {
      create: { title: 'Create Static Page' },
      update: { title: 'Update Static Page' },
      formField: {
        title: 'Title',
        description: 'Write your page content...',
        slug: 'Slug',
        seo: {
          title: 'Seo Page Configuration',
          formField: {
            metaTitle: 'Meta Title',
            metaKeywords: 'Meta Keywords',
            metaDescription: 'Meta Description'
          },
          message: {
            dataNotFound: 'SEO details are not found'
          }
        },
        enable: visible => `Visibility on the website (${visible ? 'Visible' : 'Hidden'})`,
        isDeleted: 'Is Deleted'
      },
      section: {
        seo: 'SEO',
        detail: 'Page Info',
        mainContent: 'Body',
        others: 'Others'
      }
    },
    listing: {
      title: 'Static Pages',
      tableColumn: {
        title: 'Title',
        createdAt: 'Created At',
        enable: 'Status',
        action: 'Actions',
        updatedAt: 'Updated At'
      }
    },
    action: {
      create: 'Create Page',
      update: 'Update Page',
      reset: 'Reset'
    }
  },

  [MODULE.adsFile]: {
    title: 'ADS FILES',
    upsert: {
      create: { title: 'Create ADS FILE' },
      update: { title: 'Update ADS FILE' },
      formField: {
        name: 'Title',
        content: 'Write your page content...'
      }
    },
    listing: {
      title: 'ADS FILES',
      tableColumn: {
        name: 'Title',
        createdAt: 'Created At'
      }
    },
    action: {
      create: 'Create File',
      update: 'Update File',
      reset: 'Reset'
    }
  },

  [MODULE.menuManager]: {
    title: 'Menu Manager'
  },

  [MODULE.sponsorManager]: {
    title: 'Sponsor Manager',
    listing: {
      action: { create: 'Create Sponsor' },
      tableColumn: {
        title: 'Title',
        sponsorsCount: 'No. of Sponsors',
        status: 'Status',
        createdAt: 'Created At',
        updatedAt: 'Updated At',
        status: 'Status',
        action: 'Actions'
      }
    },
    upsert: {
      addSponsor: 'Add Sponsor',
      create: {
        title: 'Create Sponsor'
      },
      update: {
        title: 'Update Sponsor'
      },
      section: {
        sponsorInfo: 'Sponsor Info',
        sponsorList: 'Sponsor List'
      },
      formFields: {
        title: 'Sponsor Title',
        status: 'Status',
        sponsors: {
          title: 'Sponsor Name',
          link: 'Sponsor Link',
          logo: 'Sponsor Logo',
          status: 'Sponsor Status'
        }
      }
    }
  },

  [MODULE.storyLogs]: {
    title: 'Story Logs'
  },

  [MODULE.domain]: {
    title: 'Domain'
  },

  [MODULE.template]: {
    title: 'Template'
  },
  [MODULE.cacheManager]: {
    title: 'Cache Manager'
  },

  [MODULE.commonEntities]: {
    search: 'Search',
    role: 'Select Role',
    status: 'Status',
    author: 'Author',
    createdBy: 'Created By',
    storyType: 'Select Story Type',
    keywords: 'Enter Keywords',
    bodyCopy: 'Write your story...',

    selectState: 'Select State',
    selectCity: 'Select City',

    selectPlatform: 'Select Platform',
    selectTopic: 'Select Topic',

    action: {
      create: 'Create',
      update: 'Update',
      saving: 'Saving',
      reset: 'Reset'
    },

    pinGroup: {
      title: 'Pin Group',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField
      },
      section: {
        sectionInfo: 'Section Info',
        recencyPreferences: 'Recency Preferences'
      },
      action: {
        pin: 'Pin Group',
        create: 'Create',
        update: 'Update'
      }
    },
    pinStories: {
      title: 'Pin Stories',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      section: {
        pin: 'Pin Stories',
        sectionInfo: 'Section Info',
        recencyPreferences: 'Recency Preferences'
      },
      formField: {
        ...templateCommonField,
        redirectUrl: 'Redirect URL',
        tags: 'Tags',
        selectTemplate: 'Select Template',
        widgetType: 'Select Widget Type',
        maxStories: 'Max Stories Count',
        image: {
          title: 'Image Title',
          subTitle: 'Image Sub Title',
          redirectUrl: 'Navigate To (URL)'
        },
        contentType: 'Select Content Type',
        storyType: 'Select Story Type',
        recencyStoryType: 'Select Recency Story Type',
        position: 'Display After Story',
        loadMore: 'Allow Load more'
      },
      action: {
        pin: 'Pin Stories',
        create: 'Create',
        update: 'Update'
      },
      message: {
        maxLimitReached: 'Maximum limit for story pinning reached',
        noDataFound: 'No story found, please pin stories'
      }
    },

    pinWidget: {
      title: 'Pin Widget',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        redirectUrl: 'Redirect URL',
        tags: 'Tags',
        maxStories: 'Max Stories Count',
        image: {
          title: 'Image Title',
          subTitle: 'Image Sub Title',
          redirectUrl: 'Navigate To (URL)'
        },
        contentType: 'Select Content Type',
        storyType: 'Select Story Type',
        recencyStoryType: 'Select Recency Story Type',
      },
      section: {
        pin: 'Pin Stories',
        sectionInfo: 'Section Info',
        recencyPreferences: 'Recency Preferences'
      },
      action: {
        pin: 'Pin Stories',
        create: 'Create',
        update: 'Update'
      }
    },

    pinAnchor: {
      title: 'Pin Anchors',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        maxAnchors: 'Max Anchor Count',
      },
      section: {
        pinAnchor: 'Pin Anchors'
      },
      action: {
        pin: 'Pin Anchors',
        create: 'Create',
        update: 'Update'
      },
      message: {
        maxLimitReached: 'Maximum limit for anchor pinning reached',
        noDataFound: 'No Anchor found, please pin Anchors'
      }
    },
    liveTv: {
      title: 'Pin Live Tv',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        video: {
          image: 'Video Image',
          title: 'Video Title',
          description: 'Video Description',
          redirectUrl: 'Video Redirect URL',
          player: 'Player url'
        },
      },
      section: {
        liveTv: 'Live Tv',
        sectionInfo: 'Section Info'
      },
      action: {
        create: 'Create',
        update: 'Update',
        chooseVideo: 'Choose Video'
      }
    },
    liveTvStream: {
      title: 'Pin Live Tv Stream',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        video: {
          image: 'Video Image',
          title: 'Video Title',
          description: 'Video Description',
          redirectUrl: 'Video Redirect URL',
          player: 'Player url'
        }
      },
      section: {
        liveTv: 'Live Tv Stream',
        sectionInfo: 'Section Info'
      },
      action: {
        create: 'Create',
        update: 'Update',
        addMore: 'Add More',
        chooseVideo: 'Choose Video'
      }
    },
    poll: {
      title: 'Polls',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        selectPoll: 'Select Poll',
      },
      action: {
        create: 'Create',
        update: 'Update'
      },
      templateType: 'Template Type',
      mTemplateType: 'Mobile Template Type',
      dGrid: 'Desktop Grid',
      mGrid: 'Mobile Grid',
      dDataCol: 'Desktop Data Col',
      mDataCol: 'Mobile Data Col',
      name: 'Section Name'
    },
    pinPlaylist: {
      title: 'Pin Playlist',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        maxStories: 'Max Playlist Count',
        contentType: 'Select Content Type',
      },
      section: {
        pinPlaylist: 'Pin Playlist',
        sectionInfo: 'Section Info',
        recencyPreferences: 'Recency Preferences'
      },
      action: {
        pin: 'Pin Playlist',
        create: 'Create',
        update: 'Update'
      },
      message: {
        maxLimitReached: 'Maximum limit for playlist pinning reached',
        noDataFound: 'No playlist found, please pin playlist'
      },
      templateType: 'Template Type',
      mTemplateType: 'Mobile Template Type',
      dGrid: 'Desktop Grid',
      mGrid: 'Mobile Grid',
      name: 'Section Name'
    },
    pinQuote: {
      title: 'Pin Quotes',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        quote: {
          quote: 'Quote',
          author: 'Author',
          place: 'Place',
          redirectUrl: 'Redirect URL'
        }
      },
      section: {
        quote: 'Quotes'
      },
      action: {
        addMore: 'Add more',
        create: 'Create',
        update: 'Update'
      }
    },
    pinEmbed: {
      title: 'Twitter Embed Code',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        name: 'Section Name'
      },
      section: {
        embedCode: 'Banner'
      },
      action: {
        addMore: 'Add more',
        create: 'Create',
        update: 'Update'
      }
    },
    pinBanner: {
      title: 'Banner',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        name: 'Section Name'
      },
      section: {
        banner: 'Banner' //TODO update name
      },
      action: {
        addMore: 'Add more',
        create: 'Create',
        update: 'Update'
      }
    },
    pinAds: {
      title: 'Ads Codes',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
        webAds: {
          slot: 'Web Ad Slot',
          id: 'Web Ad Id',
          size: 'Web Ad Size',
          refresh: 'Refresh'
        },
        mAds: {
          slot: 'Mobile Ad Slot',
          id: 'Mobile Ad Id',
          size: 'Mobile Ad Size',
          refresh: 'Refresh'
        },
        appAds: {
          slot: 'App Ad Slot',
          id: 'App Ad Id',
          size: 'App Ad size',
          refresh: 'Refresh'
        },
        ampAds: {
          slot: 'AMP Ad Slot',
          id: 'AMP Ad Id',
          size: 'AMP Ad size',
          refresh: 'AMP Refresh'
        }
      },
      action: {
        addMore: 'Add more',
        create: 'Create',
        update: 'Update'
      }
    },
    pinContent: {
      title: 'Add Content',
      upsert: {
        create: { title: 'Create' },
        update: { title: 'Update' }
      },
      formField: {
        ...templateCommonField,
      },
      action: {
        addMore: 'Add more',
        create: 'Create',
        update: 'Update'
      }
    },
    seo: {
      title: 'Seo Page Configuration',
      formField: {
        metaTitle: 'Meta Title',
        metaKeywords: 'Meta Keywords',
        metaDiscription: 'Meta Description'
      },
      message: {
        dataNotFound: 'SEO details are not found'
      }
    },
    trendingBar: {
      title: 'Trending Bar',
      formField: {
        selectType: 'Select Type',
        name: 'Trending Bar Name',
        headline: 'Headline',
        url: 'Redirection URL',
        status: 'Status',
        note: 'This action will result in the removal of the item from the list'
      }
    },

    viewDetails: 'View Details',

    date: 'Select Date',
    category: {
      l1: 'Select Category L1',
      l2: 'Select Category L2',
      l3: 'Select Category L3',
      l4: 'Select Category L4'
    },
    categoryLevel: 'Select Category Level',

    newsType: {
      breaking: 'Breaking News',
      general: 'General News'
    },
    pageType: 'Select Page Type',

    createdBy: 'Created By',
    assignedBy: 'Assigned By',
    assignedTo: 'Assigned To',
    updatedBy: 'Updated By',
    scheduleBy: 'Schedule By',
    publishedBy: 'Published By',
    submitedBy: 'Submited By',
    submitedTo: 'Submited To',

    createdAt: 'Created At',
    scheduleAt: 'Schedule At',
    updatedAt: 'Updated At',
    publishedAt: 'Published At',
    submitedAt: 'Submited At',
    assignedAt: 'Assigned At'
  },
  fileBankManager: {
    title: 'File Bank Managar'
  },
  [MODULE.companyDocument]: {
    title: 'Company Document',
    listing: {
      title: 'Documents Listing',
      tableColumn: {
        title: 'title',
        createdAt: 'Created At',
        updatedAt: 'Updated At',
        action: 'Actions'
      }
    },


    action: {
      create: 'Create',
      update: 'Update',
      reset: 'Reset',
    },
    upsert: {
      create: {
        title: 'Create Document'
      },
      update: {
        title: 'Update Document'
      }
    },
    formFields: {
      title: 'Document Title',
      description: 'Document Description',
      file: 'file'
    }
  },
  [MODULE.careerLogs]: {
    title: 'HR Career Logs',
    listing: {
      title: 'Career Logs',
      tableColumn: {
        action: 'Action',
        performedBy: 'Performed By',
        performedAt: 'Performed At',
        details: 'Details',
        actionType: 'Action Type'
      }
    },
    action: {
      exportToExcel: 'Export to Excel'
    }
  }
}
