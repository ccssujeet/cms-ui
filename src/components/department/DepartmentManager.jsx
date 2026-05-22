import React, { useEffect, useState, useCallback } from "react"
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Pagination,
} from "@mui/material"
import { Controller, useForm } from "react-hook-form"
import {
  CREATE_DEPARTMENT,
  GET_DEPARTMENT_DASHBOARD_LIST,
  UPDATE_DEPARTMENT,
  DELETE_DEPARTMENT,
} from "src/services/http/EndPoints"
import {
  getApiCall,
  postApiCall,
  putApiCall,
  deleteApiCall,
} from "src/services/http/HttpClient"
import RepublicSpinner from "src/components/common/spinner"
import { RepublicDialog } from "src/components/common/republicDialog"

const DepartmentManager = () => {
  const [departments, setDepartments] = useState([])
  const [loading, setLoading] = useState(false)
  const [editId, setEditId] = useState(null)
  const [refreshTrigger, setRefreshTrigger] = useState(0)
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [departmentToDelete, setDepartmentToDelete] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  // pagination states
  const [page, setPage] = useState(1)
  const [rowsPerPage] = useState(10)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      department: "",
      is_active: true,
      is_deleted: false,
    },
  })

  // fetch departments wrapped in useCallback
  const fetchDepartments = useCallback(async () => {
    setLoading(true)
    try {
      const response = await getApiCall(GET_DEPARTMENT_DASHBOARD_LIST('', '', '', searchQuery))
      if (Array.isArray(response?.data?.data?.data)) {
        setDepartments(response.data.data.data)
      } else {
        setDepartments([])
      }
    } catch (err) {
      console.error("Failed to fetch departments:", err)
    } finally {
      setLoading(false)
    }
  }, [searchQuery])

  useEffect(() => {
    fetchDepartments()
  }, [fetchDepartments, refreshTrigger, searchQuery])

  const handleCreateOrUpdate = async (data) => {
    const trimmedDept = data.department?.trim()

    if (!trimmedDept) {
      alert("Department name cannot be empty or spaces only")
      
      return
    }

    setLoading(true)
    try {
      if (editId) {
        await putApiCall(UPDATE_DEPARTMENT(editId), {
          ...data,
          department: trimmedDept,
        })
      } else {
        await postApiCall(CREATE_DEPARTMENT, {
          ...data,
          department: trimmedDept,
        })
      }

      // ✅ Refresh departments after update/create
      await fetchDepartments()

      // ✅ Reset form after success
      reset({
        department: "",
        is_active: true,
        is_deleted: false,
      })
      setEditId(null)
      setPage(1)
      setRefreshTrigger((prev) => prev + 1) // Trigger refresh
    } catch (err) {
      console.error("Failed to create/update department:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    setPage(1) // Reset to first page when searching
  }

  const handleEdit = (dept) => {
    setEditId(dept._id)
    reset({
      department: dept.department,
      is_active: dept.is_active,
      is_deleted: dept.is_deleted,
    })
  }

  const handleDelete = async (id) => {
    setDepartmentToDelete(id)
    setDeleteDialogOpen(true)
  }

  const confirmDelete = async () => {
    if (!departmentToDelete) return

    setLoading(true)
    try {
      await deleteApiCall(DELETE_DEPARTMENT(departmentToDelete))
      await fetchDepartments()
      setPage(1)
      setRefreshTrigger((prev) => prev + 1) // Trigger refresh
      setDeleteDialogOpen(false)
      setDepartmentToDelete(null)
    } catch (err) {
      console.error("Failed to delete department:", err)
    } finally {
      setLoading(false)
    }
  }

  const cancelDelete = () => {
    setDeleteDialogOpen(false)
    setDepartmentToDelete(null)
  }

  // Pagination
  const totalPages = Math.ceil(departments.length / rowsPerPage)

  const paginatedDepartments = departments.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  )

  return (
    <>
      {/* Create / Update Department */}
      <Card>
        <CardHeader title={editId ? "Update Department" : "Create Department"} />
        <CardContent>
          <Grid container spacing={5}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Controller
                  name="department"
                  control={control}
                  rules={{ required: "Department name is required" }}
                  render={({ field }) => (
                    <TextField
                      {...field}
                      label="Department Name"
                      error={Boolean(errors.department)}
                      onChange={(e) => field.onChange(e.target.value)}
                    />
                  )}
                />
                {errors.department && (
                  <FormHelperText sx={{ color: "error.main" }}>
                    {errors.department.message}
                  </FormHelperText>
                )}
              </FormControl>
            </Grid>

            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel id="is-active-label">Status</InputLabel>
                <Controller
                  name="is_active"
                  control={control}
                  render={({ field: { value, onChange } }) => (
                    <Select
                      labelId="is-active-label"
                      value={value}
                      onChange={onChange}
                      label="Status"
                    >
                      <MenuItem value={true}>Active</MenuItem>
                      <MenuItem value={false}>Inactive</MenuItem>
                    </Select>
                  )}
                />
              </FormControl>
            </Grid>

            {editId && (
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel id="is-deleted-label">Is Deleted</InputLabel>
                  <Controller
                    name="is_deleted"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Select
                        labelId="is-deleted-label"
                        value={value}
                        onChange={onChange}
                        label="Is Deleted"
                      >
                        <MenuItem value={true}>Yes</MenuItem>
                        <MenuItem value={false}>No</MenuItem>
                      </Select>
                    )}
                  />
                </FormControl>
              </Grid>
            )}

            <Grid item xs={12} md={3}>
              <Button
                fullWidth
                variant="contained"
                color="success"
                onClick={handleSubmit(handleCreateOrUpdate)}
              >
                {editId ? "Update Department" : "Create Department"}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Departments List */}
      <Card sx={{ mt: 4 }}>
        <CardHeader 
          title="Departments List" 
          action={
            <TextField
              label="Search Departments"
              value={searchQuery}
              onChange={handleSearch}
              variant="outlined"
              size="small"
              sx={{ width: 300 }}
            />
          }
        />
        <CardContent>
          {paginatedDepartments?.length ? (
            <>
              {paginatedDepartments.map((dept) => (
                <Grid
                  container
                  key={dept._id}
                  alignItems="center"
                  sx={{ borderBottom: "1px solid #eee", py: 1 }}
                >
                  <Grid item xs={6}>
                    <strong>{dept.department}</strong>
                  </Grid>
                  <Grid item xs={3}>
                    {dept.is_active ? (
                      <span style={{ color: "green" }}>Active</span>
                    ) : (
                      <span style={{ color: "red" }}>Inactive</span>
                    )}
                  </Grid>
                  <Grid item xs={3} textAlign="right">
                    <Button
                      variant="outlined"
                      color="primary"
                      size="small"
                      sx={{ mr: 2 }}
                      onClick={() => handleEdit(dept)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(dept._id)}
                    >
                      Delete
                    </Button>
                  </Grid>
                </Grid>
              ))}

              {totalPages > 1 && (
                <Grid container justifyContent="center" sx={{ mt: 2 }}>
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(e, value) => setPage(value)}
                    color="primary"
                  />
                </Grid>
              )}
            </>
          ) : (
            <p>No departments found.</p>
          )}
        </CardContent>
      </Card>

      <RepublicSpinner open={loading} />

      {/* Delete Confirmation Dialog */}
      <RepublicDialog
        open={deleteDialogOpen}
        title="Confirm Delete"
        description="Are you sure you want to delete this department? This action cannot be undone."
        handleClose={cancelDelete}
        positiveLabel="Delete"
        handlePositive={confirmDelete}
        negativeLabel="Cancel"
        handleNegative={cancelDelete}
      />
    </>
  )
}

export default DepartmentManager
