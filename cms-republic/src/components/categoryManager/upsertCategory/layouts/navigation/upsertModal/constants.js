export const formField = {
  title: {
    name: 'title',
    rules: { required: 'This field is required' }
  },
  redirectUrl: {
    name: 'url',
    rules: { required: 'This field is required' }
  },
  doFollow: {
    name: 'do_follow',
    rules: { required: false }
  },
  openInNewTab: {
    name: 'open_in_new_tab',
    rules: { required: false }
  },
  status: {
    name: 'status',
    rules: { required: false }
  }
}

export const NAVIGATION_BAR_TYPE = {
  TOP: { title: 'topNavigation', key: 'top_navigation' },
  SUB: { title: 'subNavigation', key: 'sub_navigation' }
}
