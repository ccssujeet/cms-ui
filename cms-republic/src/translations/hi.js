import { MODULE } from './constants'

export const HINDI = {
  [MODULE.userManagement]: {
    title: 'यूज़र मैनेजर',
    listing: {
      title: 'यूज़र लिस्ट',
      tableColumn: {
        user: 'यूज़र',
        email: 'ईमेल',
        role: 'रोल',
        status: 'स्टेटस',
        action: 'एक्शन'
      },
      action: {
        add: 'एड यूज़र'
      }
    },
    upsert: {
      create: {
        title: 'एड यूज़र'
      },
      update: {
        title: 'अपडेट यूज़र'
      },
      action: {
        back: 'बैक',
        next: 'नेक्स्ट',
        save: 'सेव'
      },
      step: {
        one: {
          title: 'अकाउंट डिटेल्स',
          subtitle: 'अपने अकाउंट डिटेल्स डालें'
        },
        two: {
          title: 'परमिशन',
          subtitle: 'परमिशन एक्सेस',
          preview: {
            title: 'यूज़र इनफ़ॉर्मेशन',
            column: {
              resource: 'रिसोर्स',
              access: 'एक्सेस'
            }
          }
        }
      },
      userProfile: {
        action: {
          upload: 'प्रोफ़ाइल इमेज अपलोड करें *',
          reset: 'रीसेट'
        },
        note: 'अलाउडेड PNG या JPEG. मैक्स साइज़ ऑफ 500केबी.'
      },
      firstName: 'फर्स्ट नेम',
      lastName: 'लास्ट नेम',
      position: 'पोज़िशन',
      email: 'ईमेल',
      role: 'सेलेक्ट रोल',
      status: 'स्टेटस',
      designation: 'डेज़िग्नेशन',
      bio: 'बायो',
      accountType: 'अकाउंट टाइप'
    }
  },

  [MODULE.agencyStory]: {
    title: 'एजेंसी स्टोरी',
    listing: {
      title: 'एजेंसी स्टोरी',
      tab: {
        PTI: 'पीटीआई ऑफिशियल',
        APNEWS: 'एपी न्यूज़ ऑफिशियल',
        ANI: 'एएनआई ऑफिशियल',
        IANI: 'आईएएनएस ऑफिशियल',
        REUTERS: 'रॉयटर्स ऑफिशियल'
      },
      tableColumn: {
        image: 'इमेज',
        title: 'हेडलाइन',
        updatedAt: 'अपडेट एट'
      }
    }
  },

  [MODULE.dashboard]: {
    tableColumn: {
      story: 'स्टोरी',
      headline: 'हेडलाइन',
      path: 'Path',
      userInfo: 'इंफ़ो',
      dates: 'डेट्स',
      elapsedTime: 'इलैप्स्ड टाइम',
      actions: 'एक्शन',
      comments: 'कॉमेंट्स'
    },

    [MODULE.writer]: {
      title: `राइटर का डैशबोर्ड`,
      listing: {
        title: `राइटर का डैशबोर्ड`
      },
      action: {
        createStory: 'क्रिएट स्टोरी',
        assignStory: 'Assign story'
      },
      tab: {
        assigned: 'असाइन्ड',
        todo: 'टूडो',
        live: 'लाइव स्टोरीज़',
        draft: 'ड्राफ्ट'
      }
    },
    [MODULE.editor]: {
      title: `एडिटर का डैशबोर्ड`,
      listing: {
        title: `एडिटर का डैशबोर्ड`
      },
      action: {
        createStory: 'क्रीएट स्टोरी',
        assignStory: 'Assign story'
      },
      tab: {
        assigned: 'असाइन्ड',
        p2p: 'पेंडिंग टू पब्लिश',
        live: 'लाइव स्टोरीज़',
        draft: 'ड्राफ्ट',
        schedule: 'स्केज़्यूल'
      }
    }
  },

  [MODULE.storyWriting]: {
    [MODULE.assignment]: {
      title: 'एसाइन ए रीसेट',
      action: {
        reset: 'रीसेट',
        assign: 'एसाइन'
      }
    },
    [MODULE.creation]: {
      title: 'राइट ए स्टोरी',
      steps: {
        write: {
          title: 'राइट'
        },
        media: {
          title: 'मीडिया'
        },
        publish: {
          title: 'पब्लिश'
        }
      },
      action: {
        addMediaItems: 'एड मीडिया आइटम',
        addSection: 'एड सेक्शन',
        addExtraTags : 'Add Extra Tags',

        generateSlug: (value) => value ? 'रीजेनरेट स्लग' : 'जेनरेट स्लग',

        previous: 'प्रीवियस',
        saveAsDraft: 'सेव एस ड्राफ्ट',
        reassign: 'रीअसाइन',
        saveAndContinue: 'सेव एंड कंटिन्यू',
        saveAndPublish: 'सेव एंड पब्लिश',

        chooseImage: 'चूज़ इमेज',
        chooseImages: 'चूज़ इमेजेस',

        chooseVideo: 'चूज़ वीडियो',
        chooseVideos: 'चूज़ वीडियोज़',

        chooseImagesFromSystem: 'सिस्टम से इमेज चुनें',

        publish: 'पब्लिश',
        schedule: 'स्केज़्यूल',
        preview: 'प्रीव्यू',
        submit: 'सबमिट'
      }
    },
    dialog: {
      title: 'पब्लिश स्वीकृति',
      message: (storyAction = 'पब्लिश') => `क्या आप निश्चित हैं कि आप अपनी स्टोरी ${storyAction} करना चाहते हैं?`,
      publishAt: 'पब्लिश डेटटाइम',
      longHeadline: 'लॉन्ग हेडलाइन',
      slug: 'स्लग',
      completeSlug: 'पूरा स्लग',
      updateAt: 'अपडेट डेटटाइम',
      action: { no: 'नहीं', yes: (action = 'पब्लिश') => `हाँ, अब ${action} करें!` }
    },
    section: {
      // Writing Page
      publishDateTime: { title: 'पब्लिश डेट और टाइम' },
      campaign: { unibit: { title: 'कैम्पेन' } },
      category: { title: 'कैटेगरीज़' },
      seo: { title: 'एसईओ' },
      indicativeHeadline: { title: 'इंडिकेटिव हेडलाइन / स्टोरी लाइन' },
      headline: { title: 'हेडलाइन' },
      body: { title: 'बॉडी' },
      linkStories: { title: 'लिंक स्टोरीज़' },
      others: { title: 'अदर्स' },

      // Media Page
      mediaSection: { title: 'मीडिया सेक्शन' },
      bannerImage: { title: 'बैनर इमेज', cardTitle: 'एस्पेक्ट रेशियो' },
      addMedia: { title: 'एड मीडिया', cardTitle: 'मीडिया' },
      writeContent: { title: 'कंटेंट लिखें' },

      // Publish
      socialSharing: {
        title: 'सोशल शेयरिंग',
        facebook: 'फेसबुक',
        twitter: 'ट्विटर'
      }
    },
    formFields: {
      // Writing Page
      publishDateTime: 'पब्लिश डेट और टाइम',
      showTime: 'सेलेक्ट शो टाइम',

      isExternal: (checked = false) => `क्या यह एक कैम्पेन URL है? (${checked ? 'हाँ' : 'नहीं'}`,
      externalURL: 'कैम्पेन URL',
      expiry: 'समाप्ति दिनांक और समय',

      storyType: 'स्टोरी टाइप',
      newsType: 'न्यूज़ टाइप',
      author: 'ऑथर',
      assignTo: 'असाइन टू',
      editedBy: 'एडिटेड बाय',
      reportedBy: 'रिपोर्टेड बाय',

      poll: 'सेलेक्ट पोल',
      type: 'सेलेक्ट डिबेट टाइप',
      hashTag: 'हैशटैग',
      contentType: 'सेलेक्ट कंटेंट टाइप',
      personality: 'सेलेक्ट पर्सनैलिटी',
      participants: 'सेलेक्ट पार्टिसिपेंट्स',
      opinionQuote: 'कोट',
      metaTitle: 'मेटा टाइटल',
      metaDescription: 'मेटा डिस्क्रिप्शन',
      slug: 'स्लग',

      indicativeHeadline: 'इंडिकेटिव हेडलाइन',
      shortHeadline: 'शॉर्ट हेडलाइन',
      midHeadline: 'मिड हेडलाइन',
      longHeadline: 'लॉन्ग हेडलाइन',
      summary: 'समरी',

      notes: 'नोट्स',

      bodyCopy: {
        title: 'अपनी स्टोरी लिखें...',
        density: 'डेंसिटी',
        count: 'काउंट',
        words: 'वर्ड्स',
        characters: 'कैरेक्टर्स',
        plagiarism: 'Plagiarism',
        unique: 'Unique',
      },

      recommendedStory: 'सेलेक्ट रिकमेंडेड स्टोरी',
      nextStory: 'सेलेक्ट नेक्स्ट स्टोरी',
      alsoReadStory: 'सेलेक्ट ऑल्सो रीड स्टोरी',

      storyRedirect: 'स्टोरी रीडायरेक्ट',
      prefix: 'सेलेक्ट प्रीफिक्स',
      sticker: 'सेलेक्ट स्टिकर',
      tags: 'सेलेक्ट टैग्स',
      state: 'सेलेक्ट स्टेट',
      city: 'सेलेक्ट सिटी',
      disclaimer: 'सेलेक्ट डिसक्लेमर',
      playlist: 'सेलेक्ट प्लेलिस्ट',

      // Media Page
      image: {
        heading: 'Heading',
        title: 'टाइटल',
        source: 'सोर्स',
        caption: 'कैप्शन',
        alt: 'ऑल्ट टेक्स्ट',
        redirectUrl: 'रीडायरेक्ट यूआरएल'
      }
    }
  },

  [MODULE.debate]: {
    title: 'डिबेट',
    listing: {
      title: 'डिबेट लिस्ट'
    },
    action: {
      create: 'क्रीएट डिबेट'
    }
  },

  [MODULE.categoryManagement]: {
    title: 'कैटेगरी मैनेजर',
    listing: {
      title: 'कैटेगरी लिस्ट',
      tableColumn: {
        title: 'नेम',
        menuTitle: 'मेनू नेम',
        visible: 'विज़िबल',
        enabled: 'एनेबल्ड',
        action: 'एक्शन'
      }
    },
    action: {
      create: 'क्रिएट',
      update: 'अपडेट करें',
      reset: 'रीसेट'
    },
    upsert: {
      create: {
        title: level => `क्रिएट कैटेगरी ${level}`
      },
      update: {
        title: level => `अपडेट कैटेगरी ${level}`
      },
      section: {
        categoryInfo: 'कैटेगरी इन्फो',
        seo: 'एसईओ सेक्शन',
        storyType: 'स्टोरी टाइप',
        menu: 'मेनू सेक्शन',
        visibilityConfig: 'विज़िबिलिटी कॉन्फ़िगरेशन',
        subNavigation: 'सब-नेविगेशन',
        topNavigation: 'टॉप-नेविगेशन',
        others: 'अदर्स'
      },
      message: {
        subNavDataNotFound: 'कोई सब-नेविगेशन नहीं मिला',
        topNavDataNotFound: 'कोई टॉप-नेविगेशन नहीं मिला'
      },
      formFields: {
        categoryTitle: 'कैटेगरी नेम',
        categorySlug: 'कैटेगरी स्लग',
        frontendTitle: 'फ़्रंटएंड नेम',
        backgroungColorCode: 'बैकग्राउंड कलर कोड',
        fontColorCode: 'फ़ॉन्ट कलर कोड',
        description: 'डिस्क्रिप्शन',

        uploadThumbnailImage: 'थंबनेल इमेज अपलोड करें',
        uploadTitleImage: 'Upload Title Image',
        uploadBannerImage: 'Upload Banner Image',

        uploadMobileTitleImage: 'Upload Title Image (SEO Metadata)',
        uploadMobileBannerImage: 'Upload Mobile Banner Image',
        uploadAppBannerImage: 'Upload App Banner Image',
        
        metaTitle: 'मेटा टाइटल',
        metaKeyword: 'मेटा कीवर्ड्स',
        metaDescription: 'मेटा डिस्क्रिप्शन',

        type: 'टाइप',
        template: 'टेम्प्लेट',
        pinnable: 'पिनेबल',

        menuTitle: 'मेनू टाइटल',
        position: 'प्लेस',

        showInTopNavBar: { title: 'टॉप नैविगेशन बार में दिखाएं', yes: 'हाँ', no: 'नहीं' },
        showInHamburgerMenu: { title: 'हैम्बर्गर मेनू में दिखाएं', yes: 'हाँ', no: 'नहीं' },

        publish: { title: 'पब्लिश करें', yes: 'हाँ', no: 'नहीं' },
        enable: { title: 'एनेबल करें', yes: 'हाँ', no: 'नहीं' },
        visible: { title: 'विज़िबल', yes: 'हाँ', no: 'नहीं' },

        title: 'टाइटल',
        redirectUrl: 'पुनर्निर्देशित URL',

        doFollow: 'फॉलो करें',
        noFollow: 'फॉलो न करें',

        openInNewTabYes: 'नए टैब में खोलें? (हाँ)',
        openInNewTabNo: 'नए टैब में खोलें? (नहीं)'
      }
    }
  },

  [MODULE.pollManagement]: {
    title: 'पोल मैनेजर',
    listing: {
      title: 'पोल लिस्ट',
      tableColumn: {
        question: 'प्रश्न',
        createdAt: 'क्रिएटेड एट',
        updatedAt: 'अपडेटेड एट',
        publish: 'पब्लिश करें',
        action: 'एक्शन'
      }
    },
    action: {
      create: 'क्रिएट',
      update: 'अपडेट करें',
      reset: 'रीसेट',
      addPollOption: 'एड न्यू पोल ऑप्शन',
      onlyThreeOptionsAllowed: 'केवल 3 ऑप्शन्स की अनुमति है'
    },
    upsert: {
      create: {
        title: 'क्रिएट पोल'
      },
      update: {
        title: 'पोल अपडेट करें'
      }
    },
    formFields: {
      title: 'पोल टाइटल',
      question: 'अपना पोल प्रश्न लिखें...',
      option1: 'ऑप्शन 1',
      option2: 'ऑप्शन 2',
      option3: 'ऑप्शन 3',

      description: 'डिस्क्रिप्शन',
      slug: 'स्लग',
      hashTag: 'हैश टैग',
      uploadThumbnailImage: 'Upload Image',
      startDateTime: 'स्टार्ट डेट और टाइम',
      endDateTime: 'एंड डेट और टाइम',

      pollHeaderBackgroundColor: {
        title: 'पोल हैडर सेक्शन का बैकग्राउंड कलर',
        helperText: colorCode => `सिलेक्टेड कलर कोड: ${colorCode}`
      },

      pollHeaderTextColor: {
        title: 'पोल Text सेक्शन का बैकग्राउंड कलर',
        helperText: colorCode => `सिलेक्टेड कलर कोड: ${colorCode}`
      },

      visibility: visible => `वेबसाइट पर विज़िबिलिटी (${visible ? 'विज़िबल' : 'छिपा हुआ'})`,
      publish: 'पब्लिश करें'
    }
  },

  [MODULE.quicks]: {
    title: 'क्विक्स',
    listing: {
      title: 'क्विक लिस्ट'
    }
  },

  [MODULE.newsManagement]: {
    [MODULE.breakingNews]: {
      title: 'ब्रेकिंग न्यूज़ - विजेट मैनेजर',
      listing: {
        title: 'ब्रेकिंग न्यूज़ लिस्ट'
      },
      upsert: {
        create: { title: 'क्रिएट ब्रेकिंग न्यूज़' },
        update: { title: 'ब्रेकिंग न्यूज़ अपडेट करें' }
      }
    },
    [MODULE.globalBreakingNews]: {
      title: 'ग्लोबल ब्रेकिंग - विजेट मैनेजर',
      listing: {
        title: 'ग्लोबल ब्रेकिंग न्यूज़ लिस्ट'
      },
      upsert: {
        create: { title: 'क्रिएट ग्लोबल ब्रेकिंग न्यूज़' },
        update: { title: 'ग्लोबल ब्रेकिंग न्यूज़ अपडेट करें' }
      }
    },
    action: {
      create: 'क्रिएट',
      uploadThumbnailImage: 'थंबनेल इमेज अपलोड करें'
    },
    tableColumn: {
      title: 'हेडलाइन',
      validity: 'वैलिड टिल',
      status: 'स्टेटस',
      delete: 'डिलीट',
      edit: 'एडिट करें'
    },
    formFields: {
      source: 'सेलेक्ट सोर्स',
      title: 'टाइटल',
      url: 'यूआरएल (URL)',
      validity: 'वैलिड टिल',
      relatedStory: 'रिलेटेड स्टोरी',
      icon: {
        title: 'आइकन',
        read: 'पढ़ें',
        watch: 'देखें'
      },
      status: 'स्टेटस'
    }
  },

  [MODULE.pageManager]: {
    title: 'पेज मैनेजर',
    listing: {
      title: 'पेज लिस्ट',
      tableColumn: {
        title: 'टाइटल',
        path: 'पथ',
        pageType: 'पेज टाइप',
        categoryLevel: 'कैटेगरी लेवल',
        status: 'स्टेटस',
        action: 'एक्शन'
      }
    },
    detailPage: {
      page: {
        title: 'पेज मैनेजर'
      },
      category: {
        title: 'कैटेगरी पेज मैनेजर'
      },
      fields: {
        sectionType: 'सेलेक्ट सेक्शन'
      },
      sectionTitle: 'सेक्शन हेडिंग',
      action: {
        addSection: 'एड सेक्शन',
        addExtraTags : 'Add Extra Tags',


        add: 'एड',
        update: 'अपडेट करें',
        delete: 'डिलीट',

        reset: 'रीसेट',
        publish: 'पब्लिश करें',
        publishing: 'पब्लिश हो रहा है...'
      }
    }
  },

  [MODULE.playlistManager]: {
    title: 'प्लेलिस्ट मैनेजर',
    listing: {
      title: 'प्लेलिस्ट लिस्ट',
      tableColumn: {
        title: 'प्लेलिस्ट नेम',
        videoCount: 'वीडियो की काउंट',
        status: 'स्टेटस',
        action: 'एक्शन'
      }
    },
    upsert: {
      create: { title: 'क्रिएट प्लेलिस्ट' },
      update: { title: 'प्लेलिस्ट अपडेट करें' }
    },
    action: {
      create: 'क्रिएट',
      update: 'अपडेट करें',
      uploadThumbnailImage: 'थंबनेल इमेज अपलोड करें'
    },
    formFields: {
      name: 'प्लेलिस्ट नेम',
      slug: 'स्लग',
      metaTitle: 'मेटा टाइटल',
      metaDescription: 'मेटा डिस्क्रिप्शन',
      metaKeyword: 'मेटा कीवर्ड',
      uploadThumbnailImage: 'थंबनेल इमेज अपलोड करें'
    },
    section: {
      playlistVideos: 'प्लेलिस्ट वीडियो'
    }
  },

  [MODULE.imageBank]: {
    title: 'इमेज बैंक मैनेजर',
    listing: {
      title: 'इमेज बैंक लिस्ट'
    },
    upsert: {
      create: {
        title: 'नई इमेज अपलोड करें'
      },
      update: {
        title: 'अपडेट इमेज'
      },
      section: {
        aspectRatio: 'एस्पेक्ट रेशियो'
      }
    },
    action: {
      save: 'सेव इमेज',
      update: 'अपडेट इमेज',
      delete: 'डिलीट इमेज',
      close: 'क्लोज़',
      addImage: 'एड इमेज',
      addGIF: 'Add GIF',
      loading: 'लोडिंग',
      loadMore: 'लोड मोर'
    },
    formFields: {
      title: 'इमेज टाइटल',
      source: 'इमेज सोर्स',
      keywords: 'इमेज कीवर्ड्स',
      caption: 'इमेज कैप्शन',
      alt: 'इमेज ऑल्ट टेक्स्ट'
    }
  },

  [MODULE.disclaimerManager]: {
    title: 'डिसक्लेमर मैनेजर',
    listing: {
      title: 'डिसक्लेमर लिस्ट',
      tableColumn: {
        title: 'टाइटल',
        createdAt: 'क्रिएटेड एट',
        status: 'स्टेटस',
        action: 'एक्शन'
      }
    },
    upsert: {
      create: {
        title: 'क्रिएट डिसक्लेमर'
      },
      update: {
        title: 'डिसक्लेमर अपडेट करें'
      }
    },
    action: {
      create: 'क्रिएट',
      save: 'सेव',
      reset: 'रीसेट',
      update: 'अपडेट करें'
    },
    formFields: {
      title: 'टाइटल',
      author: 'सेलेक्ट ऑथर',
      tags: 'सेलेक्ट टैग्स',
      validForm: 'वैलिड फ्रॉम डेट एंड टाइम (पब्लिश डेट) *',
      validTill: 'वैलिड टिल डेट एंड टाइम  (पब्लिश डेट) *',
      disclaimer: 'अपना डिसक्लेमर लिखें...',
      status: 'स्टेटस'
    }
  },

  [MODULE.stickerAndPrefix]: {
    title: 'स्टिकर और प्रीफिक्स मैनेजर',
    [MODULE.prefix]: {
      title: 'प्रीफिक्स मैनेजर',
      listing: {
        title: 'प्रीफिक्स लिस्ट'
      },
      upsert: {
        create: {
          title: 'क्रिएट प्रीफिक्स'
        },
        update: {
          title: 'अपडेट प्रीफिक्स'
        },
        formFields: {
          title: 'प्रीफिक्स नेम',
          visibility: visible => `वेबसाइट पर विज़िबिलिटी (${visible ? 'विज़िबल' : 'छिपा हुआ'})`
        }
      }
    },
    [MODULE.sticker]: {
      title: 'स्टिकर मैनेजर',
      listing: {
        title: 'स्टिकर लिस्ट'
      },
      upsert: {
        create: {
          title: 'क्रिएट स्टिकर'
        },
        update: {
          title: 'अपडेट स्टिकर'
        },
        formFields: {
          title: 'स्टिकर नेम',
          style: 'स्टिकर स्टाइल',
          visibility: visible => `वेबसाइट पर विज़िबिलिटी (${visible ? 'विज़िबल' : 'छिपा हुआ'})`
        }
      }
    },
    action: {
      create: 'क्रिएट',
      update: 'अपडेट करें'
    },
    tableColumn: {
      title: 'टाइटल',
      updatedAt: 'अपडेटेड एट',
      createdAt: 'क्रिएटेड एट',
      publish: 'पब्लिश',
      action: 'एक्शन'
    }
  },

  [MODULE.tagAndPersonality]: {
    title: 'टैग/पर्सनैलिटी मैनेजर',
    listing: {
      title: 'टैग/पर्सनैलिटी लिस्ट',
      tableColumn: {
        title: 'नेम',
        createdAt: 'क्रिएटेड एट',
        updatedAt: 'अपडेटेड एट',
        type: 'टाइप',
        status: 'स्टेटस',
        action: 'एक्शन'
      },
      filter: {
        type: {
          title: 'टाइप',
          tag: 'टैग',
          personality: 'पर्सनैलिटी'
        },
        status: {
          title: 'स्टेटस',
          active: 'एक्टिव',
          inactive: 'इनैक्टिव'
        }
      }
    },
    upsert: {
      create: {
        title: 'क्रिएट टैग/पर्सनैलिटी'
      },
      update: {
        title: 'अपडेट टैग/पर्सनैलिटी'
      },
      formFields: {
        name: 'नेम',
        type: 'टाइप',
        slug: 'स्लग',
        keywords: {
          alt: 'एल्टरनेटिव कीवर्ड एंटर करें',
          notIncluding: 'नॉट इंक्लूडिंग कीवर्ड्स एंटर करें',
          meta: 'मेटा कीवर्ड्स एंटर करें'
        },
        metaTitle: 'मेटा टाइटल',
        metaDescription: 'मेटा डिस्क्रिप्शन',
        description: 'डिस्क्रिप्शन',
        status: 'स्टेटस'
      }
    },
    action: {
      create: 'क्रिएट',
      update: 'अपडेट करें',
      uploadTagPersonalityImage: 'टैग/पर्सनैलिटी इमेज अपलोड करें'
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
          webStories: 'Web Stories'
        }
      },
      action: {
        exportToExcel: 'Export'
      },
    },
  },
  [MODULE.notification]: {
    title: 'नोटिफिकेशन',
    upsert: {
      create: { title: 'सेंड नोटिफिकेशन' },
      update: { title: 'अपडेट' }
    },
    tab: {
      schedule: 'स्केज्यूल नोटिफिकेशन',
      sent: 'सेंट नोटिफिकेशन'
    },
    listing: {
      title: 'नोटिफिकेशन लिस्ट',
      tableColumn: {
        image: 'इमेज',
        title: 'टाइटल',
        description: 'डिस्क्रिप्शन',
        url: 'यूआरएल (URL)',
        topic: 'टॉपिक',
        scheduleAt: 'समय सारणी पर',
        status: 'स्टेटस',
        isDeleted: 'सक्रिय',
        action: 'एक्शन'
      }
    },
    formField: {
      type: 'Type',
      poll: 'Select Poll',
      selectPlatform: 'Select Platform',
      title: 'टाइटल',
      description: 'डिस्क्रिप्शन',
      image: 'इमेज',
      url: 'यूआरएल (URL)',
      selectTopic: 'सेलेक्ट टॉपिक',
      selectDataTime: 'सेलेक्ट डेट और टाइम'
    },
    action: {
      create: 'सेंड नोटिफिकेशन',
      update: 'अपडेट नोटिफिकेशन',
      sendNow: 'सेंड नाउ',
      schedule: 'स्केज्यूल नोटिफिकेशन',
      uploadThumbnailImage: 'थंबनेल इमेज अपलोड करें'
    }
  },

  [MODULE.staticPages]: {
    title: 'स्टैटिक पेजेस',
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
      },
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

  [MODULE.menuManager]: {
    title: 'Menu Manager'
  },

  [MODULE.storyLogs]: {
    title: 'Story Logs'
  },

  [MODULE.commonEntities]: {
    search: 'सर्च',
    role: 'सेलेक्ट रोल',
    status: 'स्टेटस',

    // user: 'सेलेक्ट यूज़र',
    author: 'Author',
    createdBy: 'Created By',
    storyType: 'सेलेक्ट स्टोरी टाइप',
    keywords: 'एंटर कीवर्ड',
    bodyCopy: 'अपनी कहानी लिखें...',

    selectState: 'सेलेक्ट स्टेट',
    selectCity: 'सेलेक्ट सिटी',

    selectPlatform: 'Select Platform',
    selectTopic: 'सेलेक्ट टॉपिक',

    action: {
      create: 'क्रीएट',
      update: 'अपडेट',
      saving: 'सेविंग',
      reset: 'रीसेट'
    },

    pinGroup: {
      title: 'पिन ग्रुप',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        widgetType: 'सेलेक्ट विजेट',
        name: 'सेक्शन नेम'
      },
      section: {
        sectionInfo: 'सेक्शन इन्फो'
      },
      action: {
        pin: 'पिन ग्रुप',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      }
    },
    pinStories: {
      title: 'पिन स्टोरीज',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        tags: 'टैग्स',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        name: 'सेक्शन नेम',
        widgetType: 'सेलेक्ट विजेट',
        maxStories: 'मैक्स स्टोरीज़ काउंट',
        image: {
          title: 'इमेज का टाइटल',
          subTitle: 'इमेज का सब टाइटल',
          redirectUrl: 'रीडायरेक्ट (यूआरएल)'
        },
        contentType: 'सेलेक्ट कंटेंट टाइप',
        storyType: 'सेलेक्ट स्टोरी टाइप',
        recencyStoryType: 'रीसेंसी स्टोरी टाइप'
      },
      section: {
        pin: 'स्टोरीज़ पिन करें',
        sectionInfo: 'सेक्शन इन्फो',
        recencyPreferences: 'रीसेंसी प्रिफ़रेंसेज़'
      },
      action: {
        pin: 'स्टोरीज़ पिन करें',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      },
      message: {
        maxLimitReached: 'स्टोरी पिन करने के लिए अधिकतम सीमा पहुँच गई है',
        noDataFound: 'कोई स्टोरी नहीं मिली, कृपया स्टोरीज़ पिन करें'
      }
    },
    pinAnchor: {
      title: 'एंकर्स को पिन करें',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        name: 'सेक्शन नेम',
        widgetType: 'सेलेक्ट विजेट',
        maxAnchors: 'मैक्स एंकर काउंट'
      },
      section: {
        pinAnchor: 'पिन एंकर्स'
      },
      action: {
        pin: 'एंकर्स को पिन करें',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      },
      message: {
        maxLimitReached: 'एंकर पिन करने के लिए अधिकतम सीमा पहुँच गई है',
        noDataFound: 'कोई एंकर नहीं मिला, कृपया एंकर्स पिन करें'
      }
    },
    liveTv: {
      title: 'पिन लाइव टीवी',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        name: 'सेक्शन नेम',
        widgetType: 'सेलेक्ट विजेट',
        video: {
          image: 'वीडियो इमेज',
          title: 'वीडियो टाइटल',
          description: 'वीडियो डिस्क्रिप्शन',
          redirectUrl: 'वीडियो रीडायरेक्ट यूआरएल'
        }
      },
      section: {
        liveTv: 'लाइव टीवी',
        sectionInfo: 'सेक्शन इन्फो'
      },
      action: {
        create: 'क्रिएट',
        update: 'अपडेट करें',
        chooseVideo: 'चूज़ वीडियो'
      }
    },
    liveTvStream: {
      title: 'पिन लाइव टीवी स्ट्रीम',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        name: 'सेक्शन नेम',
        widgetType: 'सेलेक्ट विजेट',
        video: {
          image: 'वीडियो इमेज',
          title: 'वीडियो टाइटल',
          description: 'वीडियो डिस्क्रिप्शन',
          redirectUrl: 'वीडियो रीडायरेक्ट यूआरएल'
        }
      },
      section: {
        liveTv: 'लाइव टीवी स्ट्रीम',
        sectionInfo: 'सेक्शन इन्फो'
      },
      action: {
        create: 'क्रिएट',
        update: 'अपडेट करें',
        addMore: 'एड मोर',
        chooseVideo: 'चूज़ वीडियो'
      }
    },
    poll: {
      title: 'पोल्स',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        selectPoll: 'सेलेक्ट पोल',
        name: 'सेक्शन नेम'
      },
      action: {
        create: 'क्रिएट',
        update: 'अपडेट करें'
      }
    },
    pinPlaylist: {
      title: 'प्लेलिस्ट को पिन करें',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        redirectUrl: 'रीडायरेक्ट यूआरएल',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        name: 'सेक्शन नेम',
        widgetType: 'सेलेक्ट विजेट',
        maxStories: 'मैक्स प्लेलिस्ट काउंट',
        contentType: 'सेलेक्ट कंटेंट टाइप'
      },
      section: {
        pinPlaylist: 'पिन प्लेलिस्ट',
        sectionInfo: 'सेक्शन इन्फो',
        recencyPreferences: 'रीसेंसी प्रिफ़रेंसेज़'
      },
      action: {
        pin: 'पिन प्लेलिस्ट',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      },
      message: {
        maxLimitReached: 'प्लेलिस्ट पिनिंग के लिए अधिकतम सीमा पहुंच गई है',
        noDataFound: 'कोई प्लेलिस्ट नहीं मिली, कृपया प्लेलिस्ट पिन करें'
      }
    },
    pinQuote: {
      title: 'पिन कोट्स',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        subTitle: 'सब टाइटल',
        name: 'सेक्शन नेम',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        widgetType: 'सेलेक्ट विजेट',
        quote: {
          quote: 'कोट',
          author: 'ऑथर',
          place: 'प्लेस',
          redirectUrl: 'रीडायरेक्ट यूआरएल'
        }
      },
      section: {
        quote: 'कोट'
      },
      action: {
        addMore: 'एड मोर',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      }
    },
    pinEmbed: {
      title: 'पिन Twitter एम्बेड कोड',
      upsert: {
        create: { title: 'क्रिएट' },
        update: { title: 'अपडेट करें' }
      },
      formField: {
        title: 'टाइटल',
        name: 'सेक्शन नेम',
        selectTemplate: 'सेलेक्ट टेम्पलेट',
        widgetType: 'सेलेक्ट विजेट'
      },
      section: {
        embedCode: 'Twitter एम्बेड कोड्स'
      },
      action: {
        addMore: 'एड मोर',
        create: 'क्रिएट',
        update: 'अपडेट करें'
      }
    },
    seo: {
      title: 'एसईओ पेज कॉन्फ़िगरेशन',
      formField: {
        metaTitle: 'मेटा टाइटल',
        metaKeywords: 'मेटा कीवर्ड्स',
        metaDiscription: 'मेटा डिस्क्रिप्शन'
      },
      message: {
        dataNotFound: 'कोई एसईओ डिटेल्स नहीं मिला'
      }
    },
    trendingBar: {
      title: 'ट्रेंडिंग बार',
      formField: {
        selectType: 'सेलेक्ट टाइप',
        name: 'ट्रेंडिंग बार नाम',
        headline: 'हेडलाइन',
        url: 'रिडायरेक्शन यूआरएल',
        status: 'स्टेटस',
        note: 'इस एक्शन से आइटम को लिस्ट से हटा दिया जाएगा'
      }
    },

    viewDetails: 'डिटेल्स देखें',

    date: 'सेलेक्ट डेट',
    category: {
      l1: 'सेलेक्ट कैटेगरी लेवल 1',
      l2: 'सेलेक्ट कैटेगरी लेवल 2',
      l3: 'सेलेक्ट कैटेगरी लेवल 3',
      l4: 'सेलेक्ट कैटेगरी लेवल 4'
    },
    categoryLevel: 'सेलेक्ट कैटेगरी लेवल',

    newsType: {
      breaking: 'ब्रेकिंग न्यूज़',
      general: 'जनरल न्यूज़'
    },
    pageType: 'पेज टाइप',

    createdBy: 'क्रिएटेड बाय',
    assignedBy: 'असाइन्ड बाय',
    assignedTo: 'असाइन्ड टू',
    updatedBy: 'अपडेटेड बाय',
    scheduleBy: 'स्केज्यूल बाय',
    publishedBy: 'पब्लिश्ड बाय',
    submitedBy: 'सबमिटेड बाय',
    submitedTo: 'सबमिटेड टू',

    createdAt: 'क्रिएटेड एट',
    scheduleAt: 'स्केज्यूल एट',
    updatedAt: 'अपडेटेड एट',
    publishedAt: 'पब्लिश्ड एट',
    submitedAt: 'सबमिटेड एट',
    assignedAt: 'असाइन्ड एट'
  }
}
