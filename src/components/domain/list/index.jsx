import { Box, Button, Card, CardContent, CardHeader, Grid, Stack, Typography } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

import React, { useEffect, useState } from 'react'
import { useDomainListing } from './useDomainListing'

const DomainList = () => {
  const {
    columns,
    domainResponse,
    paginationModel,
    setPaginationModel,
    createDomainPageHandler
  } = useDomainListing()

  return (
    <Card>
      <CardHeader title='Domain List' />
      <CardContent>
        <Stack direction={'column'} gap={5}>
          <Grid container>
            <Grid item xs={12} display={'flex'} justifyContent={'end'}>
              <Button size='large' variant='contained' color='success' onClick={createDomainPageHandler}>
                Add
              </Button>
            </Grid>
          </Grid>
          <DataGrid
            autoHeight
            getRowId={row => row._id}
            columns={columns}
            rows={domainResponse}
            paginationModel={paginationModel}
            onPaginationModelChange={setPaginationModel}
            pagination='server'
            onPageChange={(_, pageNo) => {
              setPaginationModel(prevValue => ({ ...prevValue, pageSize: pageNo }))
            }}
            rowCount={domainResponse?.totalData}
            disableRowSelectionOnClick
          />
        </Stack>
      </CardContent>
    </Card>
  )
}

export default DomainList
