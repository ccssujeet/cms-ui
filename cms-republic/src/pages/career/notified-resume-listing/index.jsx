import { Icon } from "@iconify/react"
import { Card, CardContent, CardHeader, TextField, Stack, Box, Typography, Link, Chip } from "@mui/material"
import { DataGrid } from "@mui/x-data-grid"
import { useEffect, useState } from "react"
import RepublicSpinner from "src/components/common/spinner"
import { GET_NOTIFIED_RESUME_LIST } from "src/services/http/EndPoints"
import { getApiCall } from "src/services/http/HttpClient"
import { getFullImageUrl } from "src/utils"

const NotifiedResumeListing = () => {
    const [loading, setLoading] = useState(false)
    const [data, setData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })
    const [total, setTotal] = useState(0)
    const [search, setSearch] = useState("")

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchData()
        }, 500)

        return () => clearTimeout(timer)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [paginationModel, search])

    const fetchData = () => {
        setLoading(true)
        const url = GET_NOTIFIED_RESUME_LIST(paginationModel.page, paginationModel.pageSize, search)

        getApiCall(url, {
            onResponseSuccess: (response) => {
                // The API response structure provided in the prompt:
                // { data: { data: [...], totalData: 3, ... }, ... }
                // response here is usually response.data from axios, 
                // but getApiCall extracts data.
                // Let's verify getApiCall implementation.
                // It does: responseHandler.onResponseSuccess(data) where data = response.data.
                // So if the API returns { status: true, data: { ... } }, 
                // the `response` argument here will be the whole JSON object.
                
                if (response?.data?.data) {
                    setData(response.data.data)
                    setTotal(response.data.totalData || 0)
                } else {
                    setData([])
                    setTotal(0)
                }
                setLoading(false)
            },
            onResponseFailed: () => {
                setLoading(false)
                setData([])
                setTotal(0)
            },
            onResponseError: () => {
                setLoading(false)
                setData([])
                setTotal(0)
            }
        })
    }

    const handleSearch = (value) => {
        setSearch(value)
        setPaginationModel(prev => ({ ...prev, page: 0 }))
    }

    const columns = [
        {
            field: "name",
            headerName: "Name",
            flex: 1,
            minWidth: 150
        },
        {
            field: "email",
            headerName: "Email",
            flex: 1,
            minWidth: 200
        },
        {
            field: "phone",
            headerName: "Phone",
            flex: 1,
            minWidth: 150
        },
        {
            field: "resume",
            headerName: "Resume",
            flex: 1,
            minWidth: 150,
            renderCell: (params) => (
                params.value ? (
                    <Link 
                        href={getFullImageUrl(params.value)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        sx={{ cursor: 'pointer' }}
                    >
                        View Resume
                    </Link>
                ) : "N/A"
            )
        },
        {
            field: "is_active",
            headerName: "Active",
            width: 100,
            renderCell: (params) => (
                 <Chip 
                    label={params.value ? "Active" : "Inactive"} 
                    color={params.value ? "success" : "default"} 
                    size="small" 
                />
            )
        },
        {
            field: "createdAt",
            headerName: "Created At",
            flex: 1,
            minWidth: 200,
            renderCell: (params) => params.value ? new Date(params.value).toLocaleString() : "-"
        }
    ]

    return (
        <Card>
            <CardHeader
                title="Notified Resume Listing"
                action={
                    <Stack direction="row" spacing={2} alignItems="center">
        <TextField
            size="small"
            placeholder="Search by name, email, or phone..."
            variant="outlined"
            sx={{ minWidth: 250 }}
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            InputProps={{
                startAdornment: (
                    <Icon icon="mdi:magnify" style={{ marginRight: 8, color: '#666' }} />
                )
            }}
        />
                    </Stack>
                }
            />
            <CardContent>
                <DataGrid
                    rows={data}
                    columns={columns}
                    rowCount={total}
                    loading={loading}
                    pageSizeOptions={[10, 20, 50]}
                    paginationModel={paginationModel}
                    paginationMode="server"
                    onPaginationModelChange={setPaginationModel}
                    getRowId={(row) => row._id}
                    autoHeight
                    disableRowSelectionOnClick
                    slots={{
                        noRowsOverlay: () => (
                            <Box 
                                sx={{ 
                                    display: 'flex', 
                                    flexDirection: 'column',
                                    alignItems: 'center', 
                                    justifyContent: 'center', 
                                    height: '100%',
                                    minHeight: 200
                                }}
                            >
                                <Icon 
                                    icon="mdi:emoticon-sad-outline" 
                                    fontSize={64} 
                                    color="#9e9e9e" 
                                    style={{ marginBottom: 16 }}
                                />
                                <Typography 
                                    variant="h6" 
                                    color="text.secondary"
                                    sx={{ textAlign: 'center', maxWidth: 400 }}
                                >
                                    No data found
                                </Typography>
                            </Box>
                        )
                    }}
                />
            </CardContent>
        </Card>
    )
}

export default NotifiedResumeListing
