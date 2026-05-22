export const formFields = {
  categories: {
    config: {
      categoryL1: {
        required: true,
        visibility: true
      },
      categoryL2: {
        required: false,
        visibility: false
      },
      categoryL3: {
        required: false,
        visibility: false
      },
      categoryL4: {
        required: false,
        visibility: false
      },
      categoryL5: {
        required: false,
        visibility: false
      },
      categoryL6: {
        required: false,
        visibility: false
      }
    }
  },
  name: {
    name: 'name',
    display: 'Prefix Name',
    rules: { required: 'Prefix name is required' }
  },
  published: {
    name: 'published',
    display: 'Visibility',
    defaultValue: true,
    rules: { required: false }
  }
}
