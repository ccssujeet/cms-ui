// ** React Imports
import { useState, useMemo, useEffect } from 'react'

// ** MUI Imports
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  TextField,
  Typography,
  Autocomplete,
  Divider,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  InputAdornment
} from '@mui/material'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

// ** API Imports
import { postApiCall, getApiCall } from 'src/services/http/HttpClient'
import { SYNC_ALL_PERMISSIONS, SYNC_PERMISSIONS_BY_ROLE, USER_DETAILS } from 'src/services/http/EndPoints'

// ** Constants Import
import { USER_ROLE } from 'src/utils/Constants'

// ** Toast Import
import toast from 'react-hot-toast'

// ** Hooks
import { useAuth } from 'src/hooks/useAuth'
import { useRouter } from 'next/router'
import { PATH } from 'src/router/Path'

// List of roles that have superadmin privileges
const SUPER_ADMIN_ROLES = ['SUPER', 'super']

// Get all roles from USER_ROLE constant
const ROLES = Object.values(USER_ROLE)
  .filter(role => role.key) // Filter out any entries without key
  .map(role => ({
    label: role.display || role.key,
    value: role.key
  }))

const Index = () => {
  // ** States
  const [loading, setLoading] = useState(false)
  const [selectedRole, setSelectedRole] = useState(null)
  const [response, setResponse] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [inputValue, setInputValue] = useState('')

  // ** Hooks
  const { user: authUser, setUser, refreshUser } = useAuth()
  const router = useRouter()

  // Check if user is SUPER admin
  const isSuperAdmin = SUPER_ADMIN_ROLES.includes(authUser?.accessType)

  // Redirect if user doesn't have sync permissions
  useEffect(() => {
    if (authUser && !isSuperAdmin) {
      const hasSyncPermission = authUser.permissions?.some(perm => perm.resource === 'sync-permissions')
      if (!hasSyncPermission) {
        toast.error('You do not have permission to access this page')
        router.replace(PATH.HOME)
      }
    }
  }, [authUser, isSuperAdmin])

  // Function to refresh user permissions from server
  const handleRefreshPermissions = async () => {
    try {
      await refreshUser()
      toast.success('Permissions refreshed successfully!', { position: 'top-center' })
    } catch (error) {
      console.error('Error refreshing permissions:', error)
    }
  }

  // ** Sync All Permissions Handler
  const handleSyncAllPermissions = () => {
    setLoading(true)
    setResponse(null)

    const responseHandler = {
      onResponseSuccess(response) {
        setResponse(response)
        toast.success('All permissions synced successfully!', { position: 'top-center' })
        setLoading(false)
      },
      onResponseFailed(error) {
        toast.error(error?.message || 'Failed to sync permissions', { position: 'top-center' })
        setLoading(false)
      },
      onResponseError() {
        toast.error('An error occurred while syncing permissions', { position: 'top-center' })
        setLoading(false)
      }
    }

    postApiCall(SYNC_ALL_PERMISSIONS, {}, responseHandler)

    // Refresh user permissions after sync
    handleRefreshPermissions()
  }

  // ** Sync Permissions by Role Handler
  const handleSyncPermissionsByRole = () => {
    if (!selectedRole) {
      toast.error('Please select a role', { position: 'top-center' })

      return
    }

    setLoading(true)
    setResponse(null)

    const responseHandler = {
      onResponseSuccess(response) {
        setResponse(response)
        toast.success(`Permissions synced for role: ${selectedRole.value}`, { position: 'top-center' })
        setLoading(false)
      },
      onResponseFailed(error) {
        toast.error(error?.message || 'Failed to sync permissions', { position: 'top-center' })
        setLoading(false)
      },
      onResponseError() {
        toast.error('An error occurred while syncing permissions', { position: 'top-center' })
        setLoading(false)
      }
    }

    postApiCall(SYNC_PERMISSIONS_BY_ROLE(selectedRole.value), {}, responseHandler)

    // Refresh user permissions after sync
    handleRefreshPermissions()
  }

  // ** Sync Summary Section
  const SyncSummary = ({ data }) => (
    <TableContainer component={Paper} variant='outlined' sx={{ mb: 3 }}>
      <Table>
        <TableBody>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, width: '200px', backgroundColor: '#f5f5f5' }}>Role</TableCell>
            <TableCell>
              <Chip label={data.role} color='primary' size='small' />
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>Permissions</TableCell>
            <TableCell>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {data.permissions.map((perm, index) => (
                  <Chip key={index} label={perm} size='small' variant='outlined' />
                ))}
              </Box>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell sx={{ fontWeight: 600, backgroundColor: '#f5f5f5' }}>Users Updated</TableCell>
            <TableCell>
              <Chip label={data.usersUpdated} color='success' size='small' />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  )

  // ** Users Details Accordion
  const UsersDetails = ({ users }) => {
    // Filter users based on search query
    const filteredUsers = useMemo(() => {
      if (!users || !searchQuery) return users || []
      
      const query = searchQuery.toLowerCase().trim()
      
      return users.filter(user => {
        // Search by email
        if (user.email?.toLowerCase().includes(query)) return true
        
        // Search by updated status (has changes)
        const hasChanges = JSON.stringify(user.previousPermissions) !== JSON.stringify(user.newPermissions)
        if (query === 'updated' && hasChanges) return true
        if (query === 'unchanged' && !hasChanges) return true
        
        return false
      })
    }, [users, searchQuery])

    // ** Handle Search
    const handleSearch = () => {
      setSearchQuery(inputValue)
    }

    // ** Handle Clear Search
    const handleClearSearch = () => {
      setInputValue('')
      setSearchQuery('')
    }

    return (
    <Accordion defaultExpanded>
      <AccordionSummary
        expandIcon={<Icon icon='mdi:chevron-down' />}
        sx={{ backgroundColor: '#f5f5f5' }}
      >
        <Typography variant='subtitle1' fontWeight={600}>
          Users Details ({users?.length || 0})
        </Typography>
        {searchQuery && filteredUsers.length !== users?.length && (
          <Chip
            label={`${filteredUsers.length} filtered`}
            size='small'
            color='primary'
            sx={{ ml: 2 }}
          />
        )}
      </AccordionSummary>
      <AccordionDetails>
        {/* Search Field */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 2, mt: 2, mb: 2 }}>
          <TextField
            size='small'
            placeholder='Search email or status...'
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <Icon icon='mdi:magnify' color='action.active' />
                </InputAdornment>
              )
            }}
            sx={{
              width: 350,
              '& .MuiOutlinedInput-root': {
                borderRadius: 50,
                backgroundColor: '#f8f9fa',
                transition: 'all 0.3s ease',
                '&:hover': {
                  backgroundColor: '#f0f2f5',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
                },
                '&.Mui-focused': {
                  backgroundColor: '#fff',
                  boxShadow: '0 2px 12px rgba(0,0,0,0.12)'
                }
              },
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: '#e0e0e0'
              },
              '&:hover .MuiOutlinedInput-notchedOutline': {
                borderColor: '#bdbdbd'
              },
              '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                borderColor: '#1976d2',
                borderWidth: 2
              }
            }}
          />
          <Button
            variant='contained'
            color='primary'
            onClick={handleSearch}
            startIcon={<Icon icon='mdi:search' />}
            sx={{
              minWidth: 100,
              borderRadius: 2,
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': {
                boxShadow: '0 2px 8px rgba(25, 118, 210, 0.35)'
              }
            }}
          >
            Search
          </Button>
          {searchQuery && (
            <Button
              variant='outlined'
              color='secondary'
              onClick={handleClearSearch}
              startIcon={<Icon icon='mdi:close' />}
              sx={{
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 500
              }}
            >
              Clear
            </Button>
          )}
        </Box>

        {/* Results count */}
        {searchQuery && (
          <Typography variant='body2' color='text.secondary' sx={{ mb: 2 }}>
            Showing {filteredUsers.length} of {users?.length || 0} results
          </Typography>
        )}

        <TableContainer>
          <Table size='small'>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#e0e0e0' }}>
                <TableCell sx={{ fontWeight: 600 }}>Email</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Previous Permissions</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>New Permissions</TableCell>
                <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers && filteredUsers.length > 0 ? (
                filteredUsers.map((user, index) => {
                  const hasChanges = JSON.stringify(user.previousPermissions) !== JSON.stringify(user.newPermissions)

                  return (
                    <TableRow key={index} sx={{ '&:nth-of-type(odd)': { backgroundColor: '#fafafa' } }}>
                      <TableCell>
                        <Typography variant='body2' sx={{ fontFamily: 'monospace', maxWidth: 250, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {user.email}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={user.role} size='small' color='secondary' />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 200 }}>
                          {user.previousPermissions.map((perm, i) => (
                            <Chip key={i} label={perm} size='small' variant='outlined' color='warning' sx={{ fontSize: '10px' }} />
                          ))}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, maxWidth: 200 }}>
                          {user.newPermissions.map((perm, i) => (
                            <Chip key={i} label={perm} size='small' variant='outlined' color='success' sx={{ fontSize: '10px' }} />
                          ))}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={hasChanges ? 'Updated' : 'Unchanged'}
                          color={hasChanges ? 'success' : 'default'}
                          size='small'
                          icon={hasChanges ? <Icon icon='mdi:check-circle' /> : <Icon icon='mdi:minus-circle' />}
                        />
                      </TableCell>
                    </TableRow>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={5} align='center'>
                    <Typography variant='body2' color='text.secondary'>
                      {searchQuery ? 'No users match your search' : 'No users found'}
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </AccordionDetails>
    </Accordion>
  )
  }
  
  return (
    <>
      <Grid container spacing={6}>
        <Grid item xs={12}>
          <Card>
            <CardHeader
              title='Sync Permissions'
              sx={{ pb: 4, '& .MuiCardHeader-title': { letterSpacing: '.15px' } }}
            />
            <CardContent>
              <Grid container spacing={6}>
                {/* Button 1: Sync All Permissions */}
                <Grid item xs={12} md={6}>
                  <Card variant='outlined' sx={{ height: '100%' }}>
                    <CardContent>
                      <Typography variant='h6' gutterBottom>
                        Sync All Permissions
                      </Typography>
                      <Typography variant='body2' color='text.secondary' sx={{ mb: 3 }}>
                        This will sync permissions for all roles in the system.
                      </Typography>
                      <Button
                        variant='contained'
                        color='primary'
                        onClick={handleSyncAllPermissions}
                        disabled={loading}
                        startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <Icon icon='mdi:sync' />}
                      >
                        {loading ? 'Syncing...' : 'Sync All Permissions'}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Button 2: Sync Permissions by Role */}
                <Grid item xs={12} md={6}>
                  <Card variant='outlined' sx={{ height: '100%' }}>
                    <CardContent>
                      <Typography variant='h6' gutterBottom>
                        Sync Permissions by Role
                      </Typography>
                      <Typography variant='body2' color='text.secondary' sx={{ mb: 3 }}>
                        Select a role to sync permissions specifically for that role.
                      </Typography>
                      <Autocomplete
                        options={ROLES}
                        value={selectedRole}
                        onChange={(event, newValue) => {
                          setSelectedRole(newValue)
                        }}
                        renderInput={params => (
                          <TextField
                            {...params}
                            label='Select Role'
                            placeholder='Search role...'
                          />
                        )}
                        sx={{ mb: 3 }}
                      />
                      <Button
                        variant='contained'
                        color='secondary'
                        onClick={handleSyncPermissionsByRole}
                        disabled={loading || !selectedRole}
                        startIcon={loading ? <CircularProgress size={20} color='inherit' /> : <Icon icon='mdi:account-sync' />}
                      >
                        {loading ? 'Syncing...' : 'Sync Selected Role'}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Response Display Section */}
        {response && (
          <Grid item xs={12}>
            <Card variant='outlined'>
              <CardHeader
                title={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Icon icon={response.success ? 'mdi:check-circle' : 'mdi:close-circle'} color={response.success ? 'success' : 'error'} />
                    <Typography variant='h6'>Sync Response</Typography>
                  </Box>
                }
                action={
                  <Button
                    size='small'
                    onClick={() => setResponse(null)}
                    startIcon={<Icon icon='mdi:close' />}
                  >
                    Clear
                  </Button>
                }
              />
              <Divider />
              <CardContent>
                {/* Message */}
                {response.message && (
                  <Typography variant='h6' color='text.primary' sx={{ mb: 3 }}>
                    {response.message}
                  </Typography>
                )}

                {/* Summary Table */}
                {response.data && <SyncSummary data={response.data} />}

                {/* Users Details */}
                {response.data?.users && <UsersDetails users={response.data.users} />}

                {/* Full JSON Response */}
                <Box sx={{ mt: 3 }}>
                  <Typography variant='subtitle2' sx={{ mb: 1, color: 'text.secondary' }}>
                    Full JSON Response:
                  </Typography>
                  <Box
                    sx={{
                      backgroundColor: '#1e1e1e',
                      p: 2,
                      borderRadius: 1,
                      maxHeight: '300px',
                      overflow: 'auto'
                    }}
                  >
                    <pre style={{ margin: 0, color: '#d4d4d4', fontSize: '12px' }}>
                      {JSON.stringify(response, null, 2)}
                    </pre>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        )}
      </Grid>
    </>
  )
}

export default Index
