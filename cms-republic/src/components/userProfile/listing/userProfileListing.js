
import { Stack, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { USERS_APROVALS } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'
import { getFormatedDate } from 'src/utils/Date'
import Icon from 'src/@core/components/icon'
import Chip from '@mui/material/Chip'
import { PATH } from 'src/router/Path'
import { useRouter } from 'next/router'







export const useProfileListing = () => {
    const router = useRouter()


    // ** States
    const [responseData, setResponseData] = useState([])
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

    const [viewModal, setViewModal] = useState(false)

    const columns = [
        {
            flex: 1,
            field: 'firstName',
            headerName: 'First Name'
        },
        {
            flex: 0.5,
            field: 'lastName',
            headerName: 'Last Name'
        },
        {
            flex: 0.3,
            field: 'status',
            headerName: 'status',
            renderCell: params => {
                if (params.value == "APPROVED") {
                    return <Chip label={params.value} color="success" />
                } else if (params.value == "REJECTED") {
                    return <Chip label={params.value} color="error" />
                } else {
                    return <Chip label={params.value} color="warning" />
                }

            }
        },
        {
            flex: 0.5,
            field: 'createdAt',
            headerName: 'createdAt',
            renderCell: params => {
                return <Typography>{getFormatedDate(params?.value)}</Typography>
            }
        },
        {
            flex: 0.5,
            field: '_id',
            type: 'actions',
            headerName: 'actions',
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            handleView(params.row._id)
                        }}
                        cursor={'pointer'}
                        icon={'ep:view'}
                        fontSize={25}
                        padding={10}
                    />
                </Stack>]
        }
    ]


    const getList = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setResponseData(response.data || [])
            }
        }

        getApiCall(USERS_APROVALS(paginationModel, "PENDING"), responseHandler)
    }

    useEffect(() => {
        getList()
    }, [])

    const handleModalClose = () => {
        setViewModal(false)
    }

    const handleView = (id) => {
        setViewModal(id)       
    }

    return {
        columns,

        responseData,
        setResponseData,

        paginationModel,
        setPaginationModel,

        viewModal,
        setViewModal,
        handleModalClose,
        getList
    }
}