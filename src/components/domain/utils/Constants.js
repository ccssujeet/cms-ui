import { Visibility } from "@mui/icons-material"
import { TYPE_LIST } from "src/components/categoryManager/upsertCategory/Constants"

export const DOMAINE_CREATION_STEP = {
  FIRST: 0,
  SECOND: 1,
  THRID: 2,
  FOURTH: 3,
  FIFTY: 4,
  SIXTY: 5,
}

export const SAVE_MODE = {
  CREATE: {
    key: 'create',
    type: 'CREATE',
    display: 'Create'
  },
  UPDATE: {
    key: 'update',
    type: 'UPDATE',
    display: 'Update'
  },
  DELETE: {
    type: 'DELETE',
    display: 'Delete'
  }
}

export const DOMAIN_STEP = {
  DOMAIN: 'DOMAIN',
  PAGE: 'PAGE',
  CATEGORY: 'CATEGORY',
  USER: 'USER',
  PUBLISH: 'PUBLISH'
}

export const STORY_TYPE_LIST_DOMAINE = {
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

  TEXT_STORY: {
    value: 'REGULAR',
    display: 'Text Story',
    pinable: { value: true, disabled: true }
  },
  DEEP_FOCUS: {
    display: 'Deep focus Story',
    value: 'DEEP-FOCUS'
  },
  LIVE_BLOG: {
    display: 'Live Blog Story',
    value: 'LIVE-BLOG'
  },
  OPINION: {
    display: 'Opinion Story',
    value: 'OPINION'
  },
  AGENCY: {
    display: 'Agency Story',
    value: 'AGENCY'
  }
}

export const domainFormField = {

  [DOMAIN_STEP.DOMAIN]: {
    name: {
      name: 'name',
      display: 'Name',
      rules: { required: 'Name is required' },
      visibility: true
    },
    domainName: {
      name: 'domainName',
      display: 'Domain Name',
      rules: { required: 'Domain Name is required' },
      visibility: true
    },
    language: {
      name: 'language',
      display: 'Language Short Code',
      rules: { required: 'Language Short Code is required' },
      visibility: true
    },
    prefix: {
      name: 'prefix',
      display: 'Schema Prefix',
      rules: { required: 'Schema Prefix is required' },
      visibility: true
    },
    status: {
      name: 'status',
      display: 'Status',
      rules: { required: 'Status is required' },
      visibility: true
    },
    
    // ------------- site  -----
    
    siteLogo: {
      name: 'siteLogo',
      display: 'Domain Logo',
      rules: true,
      Visibility: true
    },

    siteIcon: {
      name: 'siteIcon',
      display: 'Domain Fav Icon',
      rules: true,
      Visibility: true
    },


    // adsFile: {
    //   name: 'textColor',
    //   display: 'Text Color',
    //   rules: true,
    //   Visibility: true
    // },
   
   
   
   
    // -------------- Color ------------
    textColor: {
      name: 'textColor',
      display: 'Text Color',
      rules: true,
      Visibility: true
    },
    bgColor: {
      name: 'bgColor',
      display: 'Background Color',
      rules: true,
      visibility: true
    },
    footerBgColor: {
      name: 'footerBgColor',
      display: 'Footer Background Color',
      rules: true,
      Visibility: true
    },
    footerTextColor: {
      name: 'footerBgColor',
      display: 'Footer Text Color',
      rules: true,
      Visibility: true
    },

    navBarTextColor: {
      name: 'navBarTextColor',
      display: 'Nav Text Color',
      rules: true,
      Visibility: true
    },

    navBarBgColor: {
      name: 'navBarBgColor',
      display: 'Nav Background Color',
      rules: true,
      Visibility: true
    },

    // -----------------------------
    facebookAccessToken: {
      name: 'facebookAccessToken',
      display: 'Facebook Access Token',
      rules: false,
      visibility: true
    },
    facebookPageId: {
      name: 'facebookPageId',
      display: 'Facebook PageId',
      rules: false,
      visibility: true
    },
    gaCode: {
      name: 'gaCode',
      display: 'Ga Code',
      rules: false,
      visibility: true
    }


  },
  [DOMAIN_STEP.CATEGORY]: {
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
    template: {
      name: 'template',
      display: 'Template ',
      rules: { required: 'Template is required' }
    },
    type: {
      name: 'type',
      display: 'Type',
      rules: { required: 'Please select type' },
      value: STORY_TYPE_LIST_DOMAINE
    },
    alternatCategoryName: {
      name: 'alternatCategoryName',
      display: 'Vendor Category',
      rules: { required: 'Please select type' },
    },
  }
}

export const formField = {
  image: {
    name: 'image',
    display: 'Thumbnail Image',
    rules: { required: 'Thumbnail image is required' }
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
  isPinable: {
    name: 'isPinable',
    display: 'Pinable',
    rules: { required: false }
  }
}
