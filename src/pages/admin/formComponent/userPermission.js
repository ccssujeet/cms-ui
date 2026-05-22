// ** React Imports
import { useEffect, useState, useRef } from 'react'

// ** MUI Imports
import Button from '@mui/material/Button'
import Checkbox from '@mui/material/Checkbox'
import Grid from '@mui/material/Grid'

import Box from '@mui/material/Box'
import FormControlLabel from '@mui/material/FormControlLabel'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Tooltip from '@mui/material/Tooltip'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { getDefaultPermission, permissionsList } from 'src/helper/constant'
import { USER_ROLE } from '../../../utils/Constants'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'

// List of roles that have superadmin privileges
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

function convertToResourceActionsArray(inputArray) {
  const result = []

  inputArray?.forEach(item => {
    const parts = item.split('-')
    const resource = parts.slice(0, -1).join('-')
    const action = parts[parts?.length - 1]

    const existingItem = result.find(el => el.resource === resource)

    if (existingItem) {
      existingItem.actions.push(action)
    } else {
      result.push({ resource, actions: [action] })
    }
  })

  return result
}

function permissionsObjectToString(user) {
  let permissions = []
  
  // If user is SUPER admin, give them all permissions
  if (SUPER_ADMIN_ROLES.includes(user?.accessType)) {
    return Object.values(permissionsList).map(permission => `${permission.resource ?? permission.key}-read`)
  }
  
  if (!user.permissions?.length) {
    // No permissions set, use default for the role
    const defaultAccess = USER_ROLE?.[user?.accessType]?.defaultAccess || []
    permissions = defaultAccess.map(module => ({ resource: module?.key, actions: ['read'] }))
  } else {
    // Use the permissions from user object (they are already in correct format)
    permissions = user.permissions
  }

  return permissions.reduce(function (result, permission) {
    const resource = `${permission.resource ?? permission.key}-read`

    return result.concat(resource)
  }, [])
}

function updateDependentModule(moduleList = [], dependentOn, conditionalModule) {
  if (Object.values(moduleList).find(eachPermission => dependentOn.includes(eachPermission?.substring(0, eachPermission.lastIndexOf("-"))))) {
    if (!moduleList.includes(conditionalModule)) {
      moduleList.push(conditionalModule)
    }

    return moduleList
  } else {

    return moduleList?.filter(eachItem => eachItem !== conditionalModule)
  }

}

const UserPermission = props => {
  // ** States
  const { user, setUser, activeStep, setActiveStep, handleBack } = props
  const [_, setIsIndeterminateCheckbox] = useState(false)
  const [selectedCheckbox, setSelectedCheckbox] = useState([...new Set(permissionsObjectToString(user))])
  
  // Ref to track if this is the initial mount
  const isInitialMount = useRef(true)

  // ** Hooks
  const { user: currentUser } = useAuth()
  const currentUserAccessType = currentUser?.accessType || currentUser?.role
  const isCurrentUserSuperAdmin = SUPER_ADMIN_ROLES.includes(currentUserAccessType)
  
  // Get permissions that the current admin has access to (for non-SUPER admins)
  const currentUserPermissions = isCurrentUserSuperAdmin 
    ? Object.values(permissionsList) 
    : (currentUser?.permissions || [])
  
  // Get all available permissions for current role (filtered by what current admin has)
  const isSuperAdmin = SUPER_ADMIN_ROLES.includes(user?.accessType)
  
  // For SUPER admin being edited, show all permissions
  // For non-SUPER admins, only show permissions that the current logged-in admin has
  const availablePermissions = isSuperAdmin
    ? Object.values(permissionsList)?.filter(module => module?.visibility)
    : isCurrentUserSuperAdmin
      ? Object.values(permissionsList)?.filter(module => module?.visibility)
      : Object.values(permissionsList)
        ?.filter(module => {
          // Filter by what current admin has access to
          const userAccessType = currentUser?.accessType || currentUser?.role
          const userDefaultAccess = USER_ROLE?.[userAccessType]?.defaultAccess || []
          const userPermissionsList = currentUserPermissions.map(p => p.resource || p.key)
          
          // Include if either in defaultAccess or in explicit permissions
          return (userDefaultAccess.includes(module) || userPermissionsList.includes(module.key)) && module?.visibility
        })

  const addPermission = function () {
    let permission = convertToResourceActionsArray(selectedCheckbox)

    setUser({ ...user, permissions: permission })

    setActiveStep(activeStep + 1)
  }

  const togglePermission = id => {
    let selectedModules = selectedCheckbox
    let finalModules = []

    if (selectedCheckbox.includes(id)) {
      selectedModules.splice(selectedModules.indexOf(id), 1)
    } else {
      selectedModules.push(id)
    }

    const conditionalModule = `${permissionsList.WRITING_STORY.key}-read`
    const dependentModules = [permissionsList.EDITOR_DASHBOARD.key, permissionsList.WRITERS_DASHBOARD.key, permissionsList.DEBATES.key, permissionsList.AGENCY_STORY.key]

    finalModules = updateDependentModule(selectedModules, dependentModules, conditionalModule)

    setSelectedCheckbox([...new Set(finalModules)])
  }

  // Reset permissions to default for the role
  const handleResetToDefault = () => {
    const defaultAccess = USER_ROLE?.[user?.accessType]?.defaultAccess || []
    const accessArray = defaultAccess.map(module => `${module?.key}-read`)
    setSelectedCheckbox(accessArray)
  }

  // Select All permissions
  const handleSelectAll = () => {
    const allPermissions = availablePermissions.map(module => `${module.key}-read`)
    setSelectedCheckbox(allPermissions)
  }

  // Deselect All permissions
  const handleDeselectAll = () => {
    setSelectedCheckbox([])
  }

  useEffect(() => {
    if (selectedCheckbox?.length > 0) {
      setIsIndeterminateCheckbox(true)
    } else {
      setIsIndeterminateCheckbox(false)
    }
  }, [selectedCheckbox])

  // Effect to sync permissions when user object changes (including role changes from userForm)
  useEffect(() => {
    // Skip on initial mount - permissions are already initialized
    if (isInitialMount.current) {
      isInitialMount.current = false

      return
    }

    // Always sync with user permissions when user object changes
    // This handles role changes from userForm.js where permissions are already reset
    setSelectedCheckbox([...new Set(permissionsObjectToString(user))])

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.permissions, user?.accessType])

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12} sm={12}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ pl: '0 !important' }}>
                    <Box
                      sx={{
                        display: 'flex',
                        fontSize: '0.875rem',
                        whiteSpace: 'nowrap',
                        alignItems: 'center',
                        textTransform: 'capitalize',
                        '& svg': { ml: 1, cursor: 'pointer' }
                      }}
                    >
                      Administrator Access
                      <Tooltip placement='top' title='Allows a full access to the system'>
                        <Box sx={{ display: 'flex' }}>
                          <Icon icon='mdi:information-outline' fontSize='1rem' />
                        </Box>
                      </Tooltip>
                    </Box>
                  </TableCell>
                  <TableCell sx={{ textAlign: 'right' }}>
                    <Button
                      size='small'
                      variant='outlined'
                      onClick={selectedCheckbox.length === availablePermissions.length ? handleDeselectAll : handleSelectAll}
                      sx={{ mr: 2 }}
                    >
                      {selectedCheckbox.length === availablePermissions.length ? 'Deselect All' : 'Select All'}
                    </Button>
                    <Button
                      size='small'
                      variant='outlined'
                      color='secondary'
                      onClick={handleResetToDefault}
                    >
                      Reset to Default
                    </Button>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {permissionsList && availablePermissions
                  ?.map((module, index) => {
                    const id = module?.key

                    // For SUPER admin, no permissions are disabled
                    const isDisabled = isSuperAdmin ? false : USER_ROLE?.[user?.accessType]?.defaultAccess?.includes(module)

                    return (
                      <TableRow key={index} sx={{ '& .MuiTableCell-root:first-of-type': { pl: '0 !important' } }}>
                        <TableCell
                          sx={{
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            color: theme => `${theme.palette.text.primary} !important`
                          }}
                        >
                          {module?.display}
                        </TableCell>
                        <TableCell>
                          <FormControlLabel
                            label='Access'
                            control={
                              <Checkbox
                                size='small'
                                disabled={isDisabled}
                                id={`${id}-read`}
                                onChange={() => togglePermission(`${id}-read`)}
                                checked={selectedCheckbox.includes(`${id}-read`)}
                              />
                            }
                          />
                        </TableCell>
                      </TableRow>
                    )
                  })}
              </TableBody>
            </Table>
          </TableContainer>
        </Grid>

        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Button onClick={handleBack} size='large' variant='outlined'>
            Back
          </Button>
          <Button
            disabled={selectedCheckbox?.length == 0}
            onClick={addPermission}
            size='large'
            type='submit'
            variant='contained'
          >
            Save
          </Button>
        </Grid>
      </Grid>
    </>
  )
}

export default UserPermission
