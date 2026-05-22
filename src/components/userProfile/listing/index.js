import { Card, CardContent, CardHeader, Stack } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

import React, { useEffect } from 'react'
import { useProfileListing } from './userProfileListing'
import UserProfileViewModal from '../view'

const UserProfileList = () => {

    const {
        columns,
        responseData,
        setResponseData,
        paginationModel,
        setPaginationModel,
        viewModal,
        setViewModal,
        handleModalClose,
        getList
    } = useProfileListing()

    return (
        <>
            <Card>
                <CardHeader title="Profile Update Request" />
                <CardContent>
                    <Stack direction={'column'} gap={5}>
                        <DataGrid
                            autoHeight
                            getRowId={row => row._id}
                            columns={columns}
                            rows={responseData?.data || []}
                            paginationModel={paginationModel}
                            onPaginationModelChange={setPaginationModel}
                            pagination='server'
                            onPageChange={(_, pageNo) => {
                                setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
                            }}
                            rowCount={responseData?.totalData}
                            disableRowSelectionOnClick
                        />
                    </Stack>

                </CardContent>
            </Card>
            <UserProfileViewModal viewModel={viewModal} handleModalClose={handleModalClose} getList={getList} />
        </>
    )
}

export default UserProfileList