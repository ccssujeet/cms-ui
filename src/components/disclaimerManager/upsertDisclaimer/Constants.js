export const FORMFIELDS = {
  categories: {
    visibility: true,
    config: {
      categoryL1: {
        display: 'Category L1',
        name: 'categoryL1',
        required: false,
        disabled: false,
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
      }
    }
  },

  title: {
    name: 'title',
    display: 'Title *',
    visibility: true,
    rules: { required: 'Title is required' }
  },
  author_id: {
    name: 'author_id',
    display: 'Select Author',
    visibility: true,
    rules: { required: false }
  },
  tag_id: {
    name: 'tag_id',
    display: 'Select Tag',
    visibility: true,
    rules: { required: false }
  },
  valid_from: {
    name: 'valid_from',
    display: 'Valid From Date and Time (Published date) *',
    visibility: true,
    rules: { required: 'Please select Valid From Date and Time' }
  },
  valid_till: {
    name: 'valid_till',
    display: 'Valid Till Date and Time (Published date) *',
    visibility: true,
    rules: { required: 'Please select Valid Till Date and Time' }
  },
  footer_content: {
    name: 'footer_content',
    display: 'Disclaimer Content *',
    visibility: true,
    rules: { required: 'Please write disclaimer content' }
  },
  isDeleted: {
    name: 'isDeleted',
    display: 'Status',
    visibility: true,
    rules: { required: false }
  },
  isActive: {
    name: 'isActive',
    display: 'Status',
    visibility: true,
    rules: { required: false }
  }
}
