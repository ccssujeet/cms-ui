import { Button, Card, CardContent, CardHeader, Grid } from '@mui/material'
import { DataGrid } from '@mui/x-data-grid'

import { Stack, Typography } from '@mui/material'

import React, { useState } from 'react'
import { useTemplateListing } from './useTemplateListing'
import SearchTextField from 'src/components/common/SearchTextField'
import TemplateCreateModel from '../create'
import { SAVE_MODE } from 'src/utils/Constants'

const TemplateList = () => {
  const {
    columns,
    paginationModel,
    setPaginationModel,
    templateList,
    searchValue,
    setSearchValue,
    handleSearch,
    getTamplateList
  } = useTemplateListing()


  const [mode, setMode] = useState()

  const handleModalClose = () => {
    setMode(undefined)
  }

  return (
    <>
      <Card>
        <CardHeader title='Template List' />
        <CardContent>
          <Stack direction={'column'} gap={5}>
            <Grid container spacing={5} alignItems={'center'}>
              <Grid item xs={3}>
                <SearchTextField
                  value={searchValue}
                  onChange={event => {
                    handleSearch(event.target.value)
                  }}
                  clearSearch={() => {
                    setSearchValue('')
                  }}
                />
              </Grid>

              <Grid item xs={9} display={'flex'} justifyContent={'end'} onClick={() => setMode(SAVE_MODE.CREATE)}>
                <Button size='large' variant='contained' color='success' onClick={() => { }}>
                  Add
                </Button>
              </Grid>
            </Grid>
            <DataGrid
              autoHeight
              getRowId={row => row?._id}
              columns={columns}
              pageSizeOptions={[]}
              rows={templateList ?? []}
              paginationModel={paginationModel}
              onPaginationModelChange={setPaginationModel}
              disableRowSelectionOnClick
            />
          </Stack>
        </CardContent>
      </Card>
      <TemplateCreateModel mode={mode} handleModalClose={handleModalClose} getTamplateList={getTamplateList} />
    </>
  )
}

export default TemplateList
