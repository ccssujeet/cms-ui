// ** React Imports
import { useEffect, useState, useMemo, useRef } from 'react'

// ** Context Imports
import { AbilityContext } from 'src/layouts/components/acl/Can'

// ** Config Import
import { buildAbilityFor } from 'src/configs/acl'

// ** Component Import
import NotAuthorized from 'src/pages/401'
import Spinner from 'src/@core/components/spinner'
import BlankLayout from 'src/@core/layouts/BlankLayout'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// ** Toast Import
import toast from 'react-hot-toast'

// ** Util Import
import { USER_ROLE } from 'src/utils/Constants'
import { PATH } from 'src/router/Path'
import { usePathname } from 'next/navigation'
import navigation from 'src/navigation/vertical'
import { useTranslation } from 'src/translations/useTranslate'
import { useRouter } from 'next/router'
import { isNonEmptyArray } from 'src/utils'

// List of roles that have superadmin privileges (bypass all permission checks)
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

// Track paths that have already been checked for permission in this session
const checkedPaths = new Set()

const AclGuard = props => {
  // ** Props
  const { aclAbilities, children, guestGuard = false, authGuard = true } = props

  // ** Hooks
  const auth = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  const moduleList = useTranslation()

  // ** Vars
  const [permissionChecked, setPermissionChecked] = useState(false)
  const [isCheckingPermission, setIsCheckingPermission] = useState(false)
  
  // ** Ref to prevent multiple toast/redirect
  const toastShownRef = useRef(false)

  const modifiedPathname = pathname?.substring(0, pathname?.length - 1)
  
  // Find the longest matching path to avoid prefix matching issues
  const path = Object.values(PATH).find(eachItem => modifiedPathname?.includes(eachItem))
  
  const requestedPath = navigation(moduleList).get(path)

  const modifiedPathnameAndRequestedPath = modifiedPathname && requestedPath

  // ** Methods
  const hasAccess = (userPermissions = auth?.user?.permissions) => {
    // SUPER admin has access to everything
    if (SUPER_ADMIN_ROLES.includes(auth?.user?.accessType)) {
      return true
    }

    if (requestedPath?.path === PATH.HOME) { return true }

    if (isNonEmptyArray(userPermissions) && modifiedPathname && requestedPath) {
      const defaultResource = ['profile']
      const resources = userPermissions.map(eachItem => eachItem.resource)
      resources.push(...defaultResource)

      return isNonEmptyArray(requestedPath?.children) ? requestedPath?.children?.find(eachItem => modifiedPathname.includes(eachItem?.subject)
      ) : resources.includes(requestedPath?.subject)
    }

    return false
  }

  // Build ability reactively when user permissions change
  const ability = useMemo(() => {
    if (auth.user) {
      return buildAbilityFor(auth.user, aclAbilities?.subject)
    }

    return null
  }, [auth.user, aclAbilities?.subject])

  // Function to handle no permission redirect
  const handleNoPermission = (message = 'You do not have permission to access this module. Please contact admin.') => {
    if (!permissionChecked) {
      setPermissionChecked(true)
      toast.error(message)
      router.replace(PATH.HOME)
    }
  }

  // Effect to fetch fresh permissions when user navigates to a module
  useEffect(() => {
    const checkFreshPermissions = async () => {
      // Skip if no user, no path, or already checking
      if (!auth?.user || !modifiedPathname || isCheckingPermission) {
        return
      }

      // Skip for super admin
      if (SUPER_ADMIN_ROLES.includes(auth?.user?.accessType)) {
        return
      }

      // Skip for home path
      if (requestedPath?.path === PATH.HOME) {
        return
      }

      // Skip if this path was already checked in this session
      if (checkedPaths.has(modifiedPathname)) {
        return
      }

      setIsCheckingPermission(true)

      try {
        // Fetch fresh user data from API
        const freshUserData = await auth.refreshUser()
        
        // Check if user still has access with fresh permissions
        const freshPermissions = freshUserData?.permissions || []
        const stillHasAccess = hasAccess(freshPermissions)

        if (!stillHasAccess) {
          // User no longer has permission - show error and redirect (only once)
          if (!toastShownRef.current) {
            toastShownRef.current = true
            toast.error('You do not have permission to access this page')
            router.replace(PATH.HOME)
          }
        } else {
          // Mark this path as checked
          checkedPaths.add(modifiedPathname)
        }
      } catch (error) {
        console.error('Error checking permissions:', error)
      } finally {
        setIsCheckingPermission(false)
      }
    }

    // Only check if we have the required data
    if (modifiedPathnameAndRequestedPath && !guestGuard && auth?.user) {
      checkFreshPermissions()
    }
  }, [modifiedPathname, auth?.user, guestGuard, requestedPath])

  useEffect(() => {
    // Use accessType for role-based redirect (consistent with backend)
    const userAccessType = auth?.user?.accessType || auth?.user?.role
    if (userAccessType && !guestGuard && router.route === '/') {
      // Redirect all logged-in users to home page
      router.replace(PATH.HOME)
    }

    // Reset permission check flag when user changes
    setPermissionChecked(false)
    
    // Clear checked paths and toast flag when user logs out
    if (!auth?.user) {
      checkedPaths.clear()
      toastShownRef.current = false
    }
  }, [auth.user, guestGuard, router])

  // User is logged in, build ability for the user based on his role
  if (auth.user && ability) {
    if (router.route === '/') {
      return <Spinner />
    }
  }

  // If guest guard or no guard is true or any error page
  if (guestGuard || router.route === '/404' || router.route === '/500' || !authGuard) {

    // If user is logged in and his ability is built
    if (auth.user && ability && modifiedPathnameAndRequestedPath) {
      if (!hasAccess()) {
        handleNoPermission()
      } else {

        return <AbilityContext.Provider value={ability}>{children}</AbilityContext.Provider>
      }
    } else {

      // If user is not logged in (render pages like login, register etc..)
      return <>{children}</>
    }
  }

  // Check the access of current user and render pages
  if (auth.user && modifiedPathnameAndRequestedPath) {
    if (router.route === '/') {
      return <Spinner />
    }

    // Show spinner while checking fresh permissions
    if (isCheckingPermission) {
      return <Spinner />
    }

    if (!hasAccess()) {
      handleNoPermission()
    } else {
      return <AbilityContext.Provider value={ability}>{children}</AbilityContext.Provider>
    }
  }

  // Render Not Authorized component if the current user has limited access
  if (auth.user && modifiedPathnameAndRequestedPath) {
    return (
      <BlankLayout>
        <NotAuthorized />
      </BlankLayout>
    )
  }
}

export default AclGuard
