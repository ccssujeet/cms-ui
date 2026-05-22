import { Card, CardContent, CardHeader,  Stack } from '@mui/material'
import React, { use, useEffect, useState } from 'react'
import { DataGrid } from '@mui/x-data-grid'
import { GET_OPERATION_LOG } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

import Icon from 'src/@core/components/icon'
import { PATH } from 'src/router/Path'
import { useRouter } from 'next/router'


const OperationLog = () => {

    // All Logic will be implemented here   
    const [moduleList, setModuleList] = useState([])
    const [paginationModel, setPaginationModel] = useState({ page: 0, pageSize: 10 })

    const router = useRouter();

    const columns = [
        {
            flex: 1,
            minWidth: 200,
            field: 'moduleName',
            headerName: 'Module Name',
            valueGetter: params => params.value.toString().toUpperCase()
        },
        {
            flex: 1,
            minWidth: 80,
            field: '_id',
            type: 'actions',
            headerName: 'Action',
            getActions: params => [
                <Stack key={0} direction={'row'} gap={5} alignItems={'center'}>
                    <Icon
                        onClick={() => {
                            router.push(`${PATH.OPERATION_LOG}/${params.row.moduleName}`)
                        }}
                        cursor={'pointer'}
                        icon={'ep:view'}
                        fontSize={25}
                        padding={10}
                    />

                </Stack>
            ]
        }
    ]

    const getModuleList = () => {
        const responseHandler = {
            onResponseSuccess(response) {
                setModuleList(response.data)
            }
        }
        getApiCall(GET_OPERATION_LOG({}), responseHandler)
    }

    useEffect(() => {
        // Initial API call to get the data
        getModuleList();

    }, [])


    return (
        <>
            <Card>
                <CardHeader title="LOG LIST" />
                <CardContent>
                    <DataGrid
                        autoHeight
                        getRowId={row => row.moduleName}
                        columns={columns}
                        rows={moduleList ?? []}
                        paginationModel={paginationModel}
                        onPaginationModelChange={setPaginationModel}
                        paginationMode='server'
                        onPageChange={(_, pageNo) => {
                            setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
                        }}
                        rowCount={moduleList?.length}
                        disableRowSelectionOnClick
                    />
                </CardContent>
            </Card>
        </>
    )
}

export default OperationLog