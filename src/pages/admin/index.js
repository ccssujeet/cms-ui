// ** React Imports
import { useState, useEffect } from 'react'

// ** Next Import
import Link from 'next/link'

// ** MUI Imports

import { DataGrid } from '@mui/x-data-grid'
import Select from '@mui/material/Select'
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Divider,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Switch,
  Tooltip,
  Typography
} from '@mui/material'
import useDebounce from 'src/utils/UseDebounce'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// api import
import { userList, userUpdate } from 'src/services/api/user'
import { USER_STATUS } from 'src/hooks/users/useUserList'
import SearchTextField from 'src/components/common/SearchTextField'
import { deleteApiCall, postApiCall } from 'src/services/http/HttpClient'
import { DELETE_USER, RESET_PASSWORD } from 'src/services/http/EndPoints'
import { USER_ROLE } from 'src/utils/Constants'
import toast from 'react-hot-toast'
import { useAuth } from 'src/hooks/useAuth'
import { useConfirm } from 'material-ui-confirm'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'
import lodash from 'lodash'

// List of roles that have superadmin privileges
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

const columnsDefault = userManagementTranslation => {
  return [
    {
      flex: 1,
      field: 'firstName',
      headerName: userManagementTranslation?.listing?.tableColumn?.user,
      renderCell: ({ row }) => {
        const fullName = row.firstName + ' ' + row.lastName

        return <>{fullName}</>
      }
    },
    {
      flex: 1,
      field: 'email',
      headerName: userManagementTranslation?.listing?.tableColumn?.email,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {row.email}
          </Typography>
        )
      }
    },
    {
      flex: .5,
      field: 'accountType',
      headerName: userManagementTranslation?.listing?.tableColumn?.role,
      renderCell: ({ row }) => {
        return (
          <Typography noWrap variant='body2'>
            {USER_ROLE[row?.accountType]?.display ?? '-'}
          </Typography>
        )
      }
    },
    {
      flex: .5,
      field: 'status',
      headerName: userManagementTranslation?.listing?.tableColumn?.status,
      renderCell: ({ row }) => {
        if (row.status === USER_STATUS.ACTIVE) {
          return <Icon icon='flat-color-icons:ok' fontSize={25} />
        }

        return <Icon icon='ph:x-circle-fill' color={'red'} fontSize={25} />
      }
    }
  ]
}

const Index = () => {
  // ** States
  const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
  const [filter, setFilter] = useState({ accountType: '', domain: '', status: '' })
  const [users, setUsers] = useState([])
  const [totalRows, setTotalRows] = useState(0)
  const [searchValue, setSearchValue] = useState('')
  const debouncedSearch = useDebounce(searchValue, 1000)
  const [loading, setLoading] = useState(false)
  const confirm = useConfirm()

  // ** Custom hooks
  const { user } = useAuth()
  const role = user?.role

  // Use accessType for role-based lookups (consistent with backend)
  const accessType = user?.accessType || user?.role
  const isSuperAdmin = SUPER_ADMIN_ROLES.includes(accessType)
  
  // Use accessType for moduleConfig lookups, fallback to role for backwards compatibility
  const userRole = accessType

  // ** Variables
  const userManagementTranslation = useTranslation(MODULE.userManagement)
  const commonEntitiesTranslation = useTranslation(MODULE.commonEntities)

  const columns = [
    ...columnsDefault(userManagementTranslation),
    {
      flex: 1,
      sortable: false,
      field: 'actions',
      headerName: userManagementTranslation?.listing?.tableColumn?.action,
      renderCell: ({ row }) => (
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {/* Only super admin can perform actions on other super admins */}
          {(row.accountType !== 'SUPER' || isSuperAdmin) && (
            <>
              {isSuperAdmin || USER_ROLE[role]?.moduleConfig?.shouldDeleteUser ? (
                <Tooltip title='Remove User' placement='top'>
                  <IconButton
                    sx={{ mr: 0.5 }}
                    onClick={() => {
                      deleteUserConfirmation(row)
                    }}
                  >
                    <Icon icon='mdi:delete-outline' />
                  </IconButton>
                </Tooltip>
              ) : null}

              {isSuperAdmin || USER_ROLE[role]?.moduleConfig?.shouldEditUser ? (
                <IconButton component={Link} sx={{ mr: 0.5 }} href={`/admin/edit/${row._id}`}>
                  <Icon icon='mdi:pencil-outline' />
                </IconButton>
              ) : null}

              {isSuperAdmin || (row.status === USER_STATUS.ACTIVE && USER_ROLE[role]?.moduleConfig?.resetPassword?.allowResetOfAllUsers) ? (
                <Tooltip title='Reset Password' placement='top'>
                  <IconButton
                    sx={{ mr: 0.5 }}
                    onClick={() => {
                      resetPasswordConfirmation(row)
                    }}
                  >
                    <Icon icon='fluent:key-reset-24-regular' />
                  </IconButton>
                </Tooltip>
              ) : null}

              {isSuperAdmin || USER_ROLE[role]?.moduleConfig?.shouldDisableUser ? (
                <Switch
                  checked={row.status === USER_STATUS.ACTIVE}
                  value={row.status}
                  onChange={event => {
                    handleActiveInActiveUser(row._id, {
                      ...row,
                      status: row.status === USER_STATUS.ACTIVE ? USER_STATUS.INACTIVE : USER_STATUS.ACTIVE
                    })
                  }}
                />
              ) : null}
            </>
          )}

          {/* Non-super admins cannot perform actions on super admins */}
          {row.accountType === 'SUPER' && !isSuperAdmin && (
            <Typography variant='body2' sx={{ color: 'text.disabled' }}>Super Admin</Typography>
          )}

          {
            (!isSuperAdmin &&
              row.accountType !== 'SUPER' &&
              !USER_ROLE[role]?.moduleConfig?.shouldDeleteUser &&
              !USER_ROLE[role]?.moduleConfig?.shouldEditUser &&
              !USER_ROLE[role]?.moduleConfig?.shouldDisableUser &&
              !USER_ROLE[role]?.moduleConfig?.resetPassword?.allowResetOfAllUsers) &&
            <Typography variant='body2'>No Action Allowed</Typography>
          }

        </Box>
      )
    }
  ]

  // ** Methods
  function deleteUserConfirmation(userDetails) {
    confirm({
      description: (
        <Typography variant='subtitle1'>
          {`This action will remove ${lodash.capitalize(userDetails?.firstName)} (${USER_ROLE[userDetails?.accountType]?.display}) from the system.`}
        </Typography>
      )
    })
      .then(() => {
        performDeleteUser(userDetails?._id)
      })
      .catch(() => { })
  }

  function performDeleteUser(userId) {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.success(
          `User has been removed from the system.`,
          {
            position: 'top-center'
          }
        )
        getUsers()
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    deleteApiCall(DELETE_USER(userId), responseHandler)
  }

  function resetPasswordConfirmation(userDetails) {
    confirm({
      description: (
        <Typography variant='subtitle1'>
          {`This action will reset the password for ${lodash.capitalize(userDetails?.firstName)} / ${USER_ROLE[userDetails?.accountType]?.display
            }.`}
        </Typography>
      )
    })
      .then(() => {
        performResetPassword(userDetails?._id)
      })
      .catch(() => { })
  }

  function performResetPassword(userId) {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        toast.success(
          `A new password has been sent to ${response?.data?.firstName ? `${response?.data?.firstName}'s` : 'the provided'
          } email address.`,
          {
            position: 'top-center'
          }
        )

        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }

    postApiCall(RESET_PASSWORD(userId), {}, responseHandler)
  }

  const getUsers = async () => {
    setLoading(true)

    const response = await userList({ paginationModel, filter, searchValue }, err => { })
    if (response?.data?.data) {
      setUsers(response?.data?.data)
      setTotalRows(response?.data?.totalData)
    } else {
      setUsers([])
      setTotalRows([])
    }

    setLoading(false)

    return response?.data
  }

  const handleActiveInActiveUser = async (objectId, params) => {
    const response = await userUpdate(objectId, params)
    setFilter({ ...filter, firstName: response.data.firstName })
  }

  const handleRoleChange = async e => {
    const { name, value } = e.target
    await setFilter(prevFilter => ({
      ...prevFilter,
      [name]: value
    }))
  }

  
  // ** Hooks
  useEffect(() => {
    if (paginationModel?.page !== 0) {
      setPaginationModel({ ...paginationModel, page: 0 })
    } else {
      getUsers()
    }
  }, [debouncedSearch, filter])

  useEffect(() => {
    getUsers()
  }, [paginationModel])

  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title={userManagementTranslation?.listing?.title}
              sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
            />
            <CardContent>
              <Grid container spacing={6}>
                <Grid item sm={3} xs={12}>
                  <SearchTextField
                    value={searchValue}
                    onChange={event => {
                      setSearchValue(event.target.value)
                    }}
                    clearSearch={() => {
                      setSearchValue('')
                    }}
                  />
                </Grid>
                <Grid item sm={3} xs={12}>
                  <FormControl fullWidth>
                    <InputLabel id='role-select'>{commonEntitiesTranslation?.role}</InputLabel>
                    <Select
                      fullWidth
                      name='accountType'
                      value={filter.accountType}
                      id='select-role'
                      label={commonEntitiesTranslation?.role}
                      labelId='role-select'
                      onChange={handleRoleChange}
                    >
                      {Object.values(USER_ROLE).map(eachRole => (
                        <MenuItem key={eachRole.key} value={eachRole.key}>
                          {eachRole.display}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item sm={3} xs={12}>
                  <FormControl fullWidth>
                    <InputLabel id='status-select'>{commonEntitiesTranslation?.status}</InputLabel>
                    <Select
                      fullWidth
                      name='status'
                      value={filter.status}
                      id='select-status'
                      label={commonEntitiesTranslation?.status}
                      labelId='status-select'
                      onChange={handleRoleChange}
                      inputProps={{ placeholder: 'Select Role' }}
                    >
                      <MenuItem value='ACTIVE'>Active</MenuItem>
                      <MenuItem value='INACTIVE'>Inactive</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item sm={3} display={'flex'} justifyContent={'end'}>
                  {(isSuperAdmin || accessType === 'ADMIN') && (
                    <Button
                      sx={{ borderRadius: '10px' }}
                      size='large'
                      variant='contained'
                      component={Link}
                      href={PATH.CREATE_USER}
                    >
                      {userManagementTranslation?.listing?.action?.add}
                    </Button>
                  )}
                </Grid>
              </Grid>
            </CardContent>
            <Divider />
            <Card>
              <CardContent>
                <DataGrid
                  loading={loading}
                  autoHeight
                  rows={users}
                  columns={columns}
                  disableRowSelectionOnClick
                  rowsPerPageOptions={[]}
                  paginationModel={paginationModel}
                  onPaginationModelChange={setPaginationModel}
                  onPageChange={params => getUsers(params)}
                  onPageSizeChange={params => getUsers(params)}
                  paginationMode='server'
                  getRowId={row => row._id}
                  rowCount={totalRows}
                  sx={{ '& .MuiDataGrid-columnHeaders': { borderRadius: 0 } }}
                />
              </CardContent>
            </Card>
          </Card>
        </Grid>
      </Grid>
    </>
  )
}

export default Index
