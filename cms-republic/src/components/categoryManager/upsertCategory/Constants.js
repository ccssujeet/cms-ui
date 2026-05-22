import { SAVE_MODE } from 'src/utils/Constants'

const createConfigObject = (required, visibility, disabled) => {
  return {
    required: required,
    visibility: visibility,
    disabled: disabled
  }
}

export const TEMPLATE_LIST = {
  DEFENCE: { value: 'DEFENCE', display: 'Defence', visibility: false },
  INDIA: { value: 'INDIA', display: 'India', visibility: false },
  LIFESTYLE: { value: 'LIFESTYLE', display: 'Llifestyle', visibility: false },
  OPINION: { value: 'OPINION', display: 'Opinion', visibility: false },
  BUSINESS: { value: 'BUSINESS', display: 'Business', visibility: false },
  ENTERTAINMENT: { value: 'ENTERTAINMENT', display: 'Entertainment', visibility: false },
  GLOBAL: { value: 'GLOBAL', display: 'Global', visibility: false },
  SPORTS: { value: 'SPORTS', display: 'Sports', visibility: false },
  ELECTIONS: { value: 'ELECTIONS', display: 'Elections', visibility: false },
  DEBATE: { value: 'DEBATE', display: 'Debate', visibility: false },
  REPUBLIC_SUMMIT: { value: 'REPUBLIC_SUMMIT', display: 'Republic Summit', visibility: false },
  DEEP_REPORTAGE: { value: 'DEEP_REPORTAGE', display: 'Deep Reportage', visibility: false },
  GENERIC: { value: 'GENERIC', display: 'Generic', visibility: true },
  ECONOMY: { value: 'ECONOMY', display: 'Economy', visibility: false },
  VIDEO: { value: 'VIDEO', display: 'Video', visibility: false },
  SHOWS: { value: 'SHOWS', display: 'Shows', visibility: false }, // No Template, Recent, ONLY L1 is PinAble
  GALLERY: { value: 'GALLERY', display: 'Gallery', visibility: false }, // No Template, Recent
  SHORT: { value: 'SHORT', display: 'Short', visibility: false } // No Template, Recent}
}

export const TYPE_LIST = {
  DEBATE: {
    value: 'DEBATE',
    display: 'Debate',
    pinable: { value: true, disabled: true }

    // template: { value: TEMPLATE_LIST['DEBATE'].value, disabled: true }
  },
  SHOW: {
    value: 'SHOW',
    display: 'Show',
    pinable: { value: true, disabled: true }

    // template: { value: TEMPLATE_LIST['SHOWS'].value, disabled: true }
  },
  VIDEO: {
    value: 'VIDEO',
    display: 'Videos',
    pinable: { value: true, disabled: true }

    // template: { value: TEMPLATE_LIST['VIDEO'].value, disabled: true }
  },
  GALLERY: {
    value: 'GALLERY',
    display: 'Gallery',
    pinable: { value: false, disabled: true }

    // template: { value: TEMPLATE_LIST['GALLERY'].value, disabled: true }
  },
  SHORT: {
    value: 'SHORT',
    display: 'Short',
    pinable: { value: true, disabled: true }

    // template: { value: TEMPLATE_LIST['SHORT'].value, disabled: true }
  },
  'WEB-STORIES': {
    value: 'WEB-STORIES',
    display: 'Web Stories',
    pinable: { value: false, disabled: true }

    // template: { value: TEMPLATE_LIST['GENERIC'].value, disabled: true }
  },
  'VISUAL-STORIES': {
    value: 'VISUAL-STORIES',
    display: 'Visual Stories',
    pinable: { value: false, disabled: true }

    // template: { value: TEMPLATE_LIST['GENERIC'].value, disabled: true }
  },
  ARTICLE: {
    value: 'ARTICLE',
    clubbedValues: ['REGULAR', 'DEEP-FOCUS', 'LIVE-BLOG', 'OPINION', 'AGENCY', 'QUESTIONNAIRE'],
    display: 'Article'
  }

  // TEXT_STORY: {
  //   value: 'REGULAR',
  //   display: 'Text Story',
  //   pinable: { value: true, disabled: true }

  //   // template: { value: TEMPLATE_LIST['GENERIC'].value, disabled: false }
  // },
  // DEEP_FOCUS: {
  //   display: 'Deep focus Story',
  //   value: 'DEEP-FOCUS'
  // },
  // LIVE_BLOG: {
  //   display: 'Live Blog Story',
  //   value: 'LIVE-BLOG'
  // },
  // OPINION: {
  //   display: 'Opinion Story',
  //   value: 'OPINION'
  // },
  // AGENCY: {
  //   display: 'Agency Story',
  //   value: 'AGENCY'
  // }
}

export const formField = {
  category: {
    l1: {
      name: 'category l1',
      display: 'Category L1',
      visibility: false,
      config: mode => {
        return {
          categoryL1: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL2: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL3: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL4: createConfigObject(false, false, mode === SAVE_MODE.UPDATE)
        }
      }
    },
    l2: {
      name: 'category l2',
      display: 'Category L2',
      visibility: true,
      config: mode => {
        return {
          categoryL1: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL2: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL3: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL4: createConfigObject(false, false, mode === SAVE_MODE.UPDATE)
        }
      }
    },
    l3: {
      name: 'category l3',
      display: 'Category L3',
      visibility: true,
      config: mode => {
        return {
          categoryL1: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL2: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL3: createConfigObject(false, false, mode === SAVE_MODE.UPDATE),
          categoryL4: createConfigObject(false, false, mode === SAVE_MODE.UPDATE)
        }
      }
    },
    l4: {
      name: 'category l4',
      display: 'Category L4',
      visibility: true,
      config: mode => {
        return {
          categoryL1: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL2: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL3: createConfigObject(true, true, mode === SAVE_MODE.UPDATE),
          categoryL4: createConfigObject(false, false, mode === SAVE_MODE.UPDATE)
        }
      }
    }
  },
  name: {
    name: 'name',
    display: 'Category Name',
    rules: { required: 'Name is required' }
  },
  slug: {
    name: 'slug',
    display: 'Category Slug',
    rules: {
      required: 'Category Slug is required',
      pattern: {
        value: /^[^/]*$/,
        message: `'/' not allowed`
      }
    }
  },
  frontend_name: {
    name: 'frontend_name',
    display: 'Frontend Name',
    rules: { required: 'Category frontend name is required' }
  },
  description: {
    name: 'description',
    display: 'Description',
    rules: { required: false }
  },
  color_code: {
    name: 'color_code',
    display: 'Background color code',
    rules: { required: 'Color code is required' }
  },
  font_color: {
    name: 'font_color',
    display: 'Font color code',
    rules: { required: 'Font Color code is required' }
  },
  image: {
    name: 'image',
    display: 'Title Image',
    visibility: true,
    rules: { required: false }
  },
  bannerImage: {
    name: 'bannerImage',
    display: 'Banner Image',
    visibility: true,
    rules: { required: false }
  },
  titleImage: {
    name: 'titleImage',
    display: 'Title Image (SEO Metadata)',
    visibility: true,
    rules: { required: false }
  },
  mobileBannerImage: {
    name: 'mobBannerImage',
    display: 'Mobile Banner Image',
    visibility: true,
    rules: { required: false }
  },
  appBannerImage: {
    name: 'appBannerImage',
    display: 'APP Banner Image',
    visibility: true,
    rules: { required: false }
  },
  bannerRedirectUrl: {
    name: 'banner_redirect_url',
    display: 'Banner Redirection URL',
    visibility: true,
    rules: { required: false }
  },
  meta_title: {
    name: 'meta_title',
    display: 'Meta Title',
    rules: { required: 'Meta Title is required' }
  },
  meta_keywords: {
    name: 'meta_keywords',
    display: 'Meta Keywords',
    rules: {
      required: 'Meta Keywords is required',
      maxKeyword: {
        value: 10,
        message: 'Meta Keywords cannot have more than 10 keywords'
      }
    }
  },
  meta_description: {
    name: 'meta_description',
    display: 'Meta Description',
    rules: { required: 'Meta Description is required' }
  },
  publish: {
    name: 'publish',
    display: 'Publish',
    rules: { required: 'Please select publish' },
    visibility: false
  },
  enable: {
    name: 'enable',
    display: 'Enable',
    rules: { required: 'Please select enable' },
    visibility: true
  },
  visible: {
    name: 'visible',
    display: 'Visible',
    rules: { required: 'Please select visible' }
  },
  menu_title: {
    name: 'menu_name',
    display: 'Menu title',
    rules: { required: false }
  },
  position: {
    name: 'position',
    display: 'Position',
    rules: { required: false }
  },
  showInHamburger: {
    name: 'showInHamburger',
    display: 'Show in Hamburger Menu',
    rules: { required: false }
  },
  showInTopNav: {
    name: 'showInTopNav',
    display: 'Show in Top Nav Bar',
    rules: { required: false }
  },
  type: {
    name: 'type',
    display: 'Type',
    rules: { required: 'Please select type' },
    value: TYPE_LIST
  },
  template: {
    name: 'template',
    display: 'Template',
    visibility: false,
    rules: { required: 'Please select template' },
    value: TEMPLATE_LIST
  },
  alternatCategoryName: {
    name: 'alternatCategoryName',
    display: 'Vendor Category',
    rules: { required: false },
  },
  isPinable: {
    name: 'isPinable',
    display: 'Pinable',
    visibility: false,
    rules: { required: false }
  },
  redirect_url: {
    name: 'redirect_url',
    display: 'Redirect URL',
    visibility: true,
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
    }
  },
  status_code: {
    name: 'status_code',
    display: 'Status Code',
    visibility: true,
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
    }
  }
}

export const defaultColor = '#FFFFFF'

export const defaultFontColor = '#000000'
