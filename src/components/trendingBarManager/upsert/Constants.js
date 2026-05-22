import { REGEX_HELPER } from 'src/utils'

export const formfields = {
  categories: {
    visibility: false,
    config: {
      categoryL1: {
        required: false,
        disabled: true,
        visibility: true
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
  keyword: {
    name: 'keyword',
    display: 'Trending Bar Name',
    visibility: true,
    rules: { required: 'Keyword is required' }
  },
  type: {
    name: 'type',
    display: 'Type',
    visibility: true,
    rules: {
      required: 'Please selecte Type'
    }
  },
  headline: {
    name: 'headline',
    display: 'Headline',
    visibility: true,
    rules: { required: 'Headline is required' }
  },
  url: {
    name: 'url',
    display: 'Redirection URL',
    visibility: true,
    rules: {
      required: 'URL is required',
      pattern: {
        value: REGEX_HELPER.url,
        message: 'Enter a valid url'
      }
    }
  },
  status: {
    name: 'status',
    display: 'Status',
    visibility: true,
    rules: { required: 'Status is required' }
  }
}
