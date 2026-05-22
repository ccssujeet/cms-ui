import { Button, Card, CardContent, CardHeader, TextField, Stack, Chip, IconButton, Dialog, DialogTitle, DialogContent, DialogActions, Box, Typography, Pagination, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TablePagination } from "@mui/material"
import { Icon } from "@iconify/react"
import { useState } from "react"
import toast from "react-hot-toast"

import RepublicSpinner from "src/components/common/spinner"
import useBlacklist from "./useBlacklist"
import { CREATE_BLACKLIST, DELETE_BLACKLIST } from "src/services/http/EndPoints"
import { postApiCall, deleteApiCall } from "src/services/http/HttpClient"

const BlacklistManager = () => {
    const {
        loading,
        blacklistData,
        paginationModel,
        setPaginationModel,
        totalPages,
        totalData,
        refreshBlacklist
    } = useBlacklist()

    const [newEmail, setNewEmail] = useState("")
    const [newPhone, setNewPhone] = useState("")
    const [newReason, setNewReason] = useState("")
    const [confirmDialog, setConfirmDialog] = useState({ open: false, item: null, type: null })
    const [searchQuery, setSearchQuery] = useState('')

    const handleRemoveEmail = (email) => {
        setConfirmDialog({ open: true, item: email, type: 'email' })
    }

    const handleRemovePhone = (phone) => {
        setConfirmDialog({ open: true, item: phone, type: 'phone' })
    }

    const handleSearch = (e) => {
        const value = e.target.value
        setSearchQuery(value)
        refreshBlacklist(value)
    }

    // Validation functions
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        
return emailRegex.test(email)
    }

    const validatePhoneNumber = (phone) => {
        const phoneRegex = /^\d{10}$/
        
return phoneRegex.test(phone)
    }

    const confirmRemove = () => {
        const itemToRemove = confirmDialog.item
        const itemType = confirmDialog.type

        const responseHandler = {
            onResponseSuccess(response) {
                toast.success(`${itemType === 'email' ? 'Email' : 'Phone number'} removed from blacklist successfully`)

                // Refresh the blacklist data
                setConfirmDialog({ open: false, item: null, type: null })
                
                // Auto-refresh the blacklist data
                refreshBlacklist()
            },
            onResponseFailed(error) {
                toast.error(`Failed to remove ${itemType} from blacklist`)
                setConfirmDialog({ open: false, item: null, type: null })
            },
            onResponseError() {
                toast.error(`Failed to remove ${itemType} from blacklist`)
                setConfirmDialog({ open: false, item: null, type: null })
            }
        }

        // Find the item ID from the blacklist data
        const itemData = blacklistData.find(item => 
            (itemType === 'email' && item.email === itemToRemove) || 
            (itemType === 'phone' && item.phone === itemToRemove)
        )

        if (itemData && itemData._id) {
            deleteApiCall(DELETE_BLACKLIST(itemData._id), responseHandler)
        } else {
            toast.error('Could not find item ID for deletion')
            setConfirmDialog({ open: false, item: null, type: null })
        }
    }

    return (
        <>
            <Card>
                <CardContent>
                    <Stack spacing={4}>

                        {/* Add New Blacklist Entry */}
                        <div>
                            <h3>Add New Blacklist Entry</h3>
                            <Stack spacing={2} sx={{ mb: 3 }}>
                                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                                    <TextField
                                        fullWidth
                                        label="Email Address"
                                        value={newEmail}
                                        onChange={(e) => setNewEmail(e.target.value)}
                                        placeholder="Enter email address (optional)"
                                        error={newEmail && !validateEmail(newEmail)}
                                        helperText={newEmail && !validateEmail(newEmail) ? 'Please enter a valid email address' : ''}
                                    />
                                    <TextField
                                        fullWidth
                                        label="Phone Number"
                                        value={newPhone}
                                        onChange={(e) => setNewPhone(e.target.value)}
                                        placeholder="Enter phone number (optional)"
                                        error={newPhone && !validatePhoneNumber(newPhone)}
                                        helperText={newPhone && !validatePhoneNumber(newPhone) ? 'Please enter a valid 10-digit phone number' : ''}
                                    />
                                </Stack>
                                <TextField
                                    fullWidth
                                    label="Reason for Blacklisting"
                                    value={newReason}
                                    onChange={(e) => setNewReason(e.target.value)}
                                    placeholder="Enter reason for blacklisting (e.g., Repeated spam applications)"
                                    multiline
                                    rows={2}
                                />
                                <Stack direction="row" spacing={2} justifyContent="flex-end">
                                    <Button
                                        variant="contained"
                                        onClick={() => {
                                            if (!newEmail && !newPhone) {
                                                toast.error('Please enter either an email address or phone number')
                                                
return
                                            }
                                            
                                            // Validate email if provided
                                            if (newEmail && !validateEmail(newEmail)) {
                                                toast.error('Please enter a valid email address')
                                                
return
                                            }
                                            
                                            // Validate phone number if provided
                                            if (newPhone && !validatePhoneNumber(newPhone)) {
                                                toast.error('Please enter a valid 10-digit phone number')
                                                
return
                                            }
                                            
                                            if (!newReason.trim()) {
                                                toast.error('Please enter a reason for blacklisting')
                                                
return
                                            }
                                            
                                            const responseHandler = {
                                                onResponseSuccess(response) {
                                                    toast.success('Blacklist entry added successfully')
                                                    setNewEmail("")
                                                    setNewPhone("")
                                                    setNewReason("")

                                                    // Auto-refresh the blacklist data
                                                    refreshBlacklist()
                                                },
                                                onResponseFailed(error) {
                                                    toast.error('Failed to add blacklist entry')
                                                },
                                                onResponseError() {
                                                    toast.error('Failed to add blacklist entry')
                                                }
                                            }

                                            const payload = {}
                                            if (newEmail) payload.email = newEmail
                                            if (newPhone) payload.phone = newPhone
                                            payload.reason = newReason

                                            postApiCall(CREATE_BLACKLIST, payload, responseHandler)
                                        }}
                                        disabled={(!newEmail && !newPhone) || !newReason.trim()}
                                    >
                                        Add to Blacklist
                                    </Button>
                                </Stack>
                            </Stack>
                        </div>

                        {/* Blacklist Data Table */}
                        <div>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <h3>Blacklisted Candidates ({blacklistData.length})</h3>
                                <Typography variant="body2" color="textSecondary">
                                    Total entries: {totalData}
                                </Typography>
                            </Box>
                            <TextField
                                label="Search Blacklist"
                                value={searchQuery}
                                onChange={handleSearch}
                                variant="outlined"
                                size="small"
                                sx={{ width: 300 }}
                            />
                            
                            {blacklistData.length > 0 ? (
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Email</TableCell>
                                                <TableCell>Phone</TableCell>
                                                <TableCell>Reason</TableCell>
                                                <TableCell>Created At</TableCell>
                                                <TableCell align="right">Actions</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {blacklistData.map((item) => (
                                                <TableRow key={item._id} hover>
                                                    <TableCell>
                                                        {item.email || '-'}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.phone || '-'}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.reason || '-'}
                                                    </TableCell>
                                                    <TableCell>
                                                        {item.createdAt ? new Date(item.createdAt).toLocaleString() : '-'}
                                                    </TableCell>
                                                    <TableCell align="right">
                                                        <Stack direction="row" spacing={1} justifyContent="flex-end">
                                                            {item.email && (
                                                                <IconButton
                                                                    size="small"
                                                                    onClick={() => handleRemoveEmail(item.email)}
                                                                    color="error"
                                                                    title="Remove email"
                                                                >
                                                                    <Icon icon="material-symbols:delete-outline" />
                                                                </IconButton>
                                                            )}
                                                        </Stack>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            ) : (
                                <Typography color="textSecondary" sx={{ fontStyle: 'italic', textAlign: 'center', py: 3 }}>
                                    No blacklisted candidates found.
                                </Typography>
                            )}
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
                                <Pagination
                                    count={totalPages}
                                    page={paginationModel.page + 1}
                                    onChange={(event, value) => {
                                        setPaginationModel(prev => ({
                                            ...prev,
                                            page: value - 1
                                        }))
                                    }}
                                    color="primary"
                                />
                            </Box>
                        )}
                        
                    </Stack>
                </CardContent>
            </Card>

            {/* Confirmation Dialog */}
            <Dialog open={confirmDialog.open} onClose={() => setConfirmDialog({ open: false, item: null, type: null })}>
                <DialogTitle>Confirm Removal</DialogTitle>
                <DialogContent>
                    Are you sure you want to remove "{confirmDialog.item}" from the blacklist?
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmDialog({ open: false, item: null, type: null })}>
                        Cancel
                    </Button>
                    <Button onClick={confirmRemove} color="error">
                        Remove
                    </Button>
                </DialogActions>
            </Dialog>

            <RepublicSpinner open={loading} />
        </>
    )
}

export default BlacklistManager
