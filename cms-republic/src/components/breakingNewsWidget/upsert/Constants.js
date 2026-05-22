export const CONTENT_TYPE = {
  STORY: {
    name: 'story',
    value: 'STORY',
    display: 'Story'
  },
  MANAUAL: {
    name: 'manaual',
    value: 'MANAUAL',
    display: 'Manual'
  },
  LIVETV: {
    name: 'livetv',
    value: 'LIVETV',
    display: 'Live TV'
  }
}

export const FORMFIELDS = {
  categories: {
    visibility: false,
    config: {
      categoryL1: {
        required: true,
        disabled: false,
        visibility: false
      },
      categoryL2: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL3: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL4: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL5: {
        required: false,
        disabled: false,
        visibility: false
      },
      categoryL6: {
        required: false,
        disabled: false,
        visibility: false
      }
    }
  },
  contentType: {
    name: 'contentType',
    display: 'Select Source',
    rules: { required: 'Content Type is required' },
    value: CONTENT_TYPE
  },
  STORY: {
    subTitle: {
      name: 'subTitle',
      display: 'Title',
      rules: { required: false },
      visibility: false
    },
    validityDate: {
      name: 'validityDate',
      display: 'Validity Date',
      rules: { required: true },
      visibility: true
    },
    url: {
      name: 'url',
      display: 'url',
      rules: { required: true },
      visibility: false
    },
    image: {
      name: 'image',
      display: 'image',
      rules: { required: false },
      visibility: false
    },
    pinnedStoryId: {
      name: 'pinnedStoryId',
      display: 'pinnedStoryId',
      rules: { required: true },
      visibility: true
    },
    isActive: {
      name: 'isActive',
      display: 'Status',
      rules: { required: false },
      visibility: true
    }
  },
  MANAUAL: {
    subTitle: {
      name: 'subTitle',
      display: 'Title',
      rules: { required: true },
      visibility: true
    },
    validityDate: {
      name: 'validityDate',
      display: 'Validity Date',
      rules: { required: true },
      visibility: true
    },
    url: {
      name: 'url',
      display: 'URL',
      rules: { required: false },
      visibility: true
    },
    image: {
      name: 'image',
      display: 'image',
      rules: { required: false },
      visibility: true
    },
    pinnedStoryId: {
      name: 'pinnedStoryId',
      display: 'Select Story',
      rules: { required: false },
      visibility: false
    },
    isActive: {
      name: 'isActive',
      display: 'Status',
      rules: { required: false },
      visibility: true
    }
  },
  LIVETV: {
    subTitle: {
      name: 'subTitle',
      display: 'Title',
      rules: { required: true },
      visibility: true
    },
    validityDate: {
      name: 'validityDate',
      display: 'Valid Till',
      rules: { required: true },
      visibility: true
    },
    url: {
      name: 'url',
      display: 'Live TV URL',
      rules: { required: true },
      visibility: true
    },
    image: {
      name: 'image',
      display: 'image',
      rules: { required: false },
      visibility: false
    },
    pinnedStoryId: {
      name: 'pinnedStoryId',
      display: 'Select Story',
      rules: { required: false },
      visibility: false
    },
    isActive: {
      name: 'isActive',
      display: 'Status',
      rules: { required: false },
      visibility: true
    }
  },
  icons: {
    name: 'icons',
    display: 'Select Icon',
    rules: { required: true }
  }
}
