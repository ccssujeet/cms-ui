import { PATH } from "src/router/Path"

/**
 *  Set Home URL based on User Roles
 */
const getHomeRoute = role => {
  if (role === 'client') return '/acl'
  else return PATH.HOME
}

export default getHomeRoute
