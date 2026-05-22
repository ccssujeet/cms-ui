import { PATH } from "src/router/Path"

const navigation = () => [
  {
    title: 'Home',
    path: PATH.HOME,
    icon: 'mdi:home-outline',
  },
  {
    title: 'Second Page',
    path: '/second-page',
    icon: 'mdi:email-outline',
  },
  {
    path: '/acl',
    action: 'read',
    subject: 'acl-page',
    title: 'Access Control',
    icon: 'mdi:shield-outline',
  }
]

export default navigation
