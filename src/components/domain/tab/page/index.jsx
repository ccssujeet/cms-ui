import {
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from '@mui/material'
import React, { useState } from 'react'
import RepublicSpinner from 'src/components/common/spinner'
import { MODULE } from 'src/translations/constants'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../../utils/Constants'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

import { Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon } from '@mui/icons-material'
import PageUpsertModel from '../../model/pageUpsertModel'
import { v4 as uuid } from 'uuid'

import { UPSERT_DOMAIN } from 'src/services/http/EndPoints'
import { makeStyles } from '@mui/styles'
import usePageTab from './usePageTab'

const PageTab = props => {
  const {
    setPage,
    domainFormDetails,
    setDomainFormDetails,
    createOrUpdateDomain,
    loading,
    pages,
    setPages,
    openModal,
    setOpenModal,
    pageToEdit,
    setPageToEdit,

    isEditMode,
    setIsEditMode,

    actionsTranslation,
    sectionTranslation,
    handleAddPage,
    handleEditPage,
    handleDeletePage,
    handleSavePage,
    handleClose,
    nextPage
  } = usePageTab(props)

  const pagesTable = pages => {
    return (
      <>
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} size='small' aria-label='a dense table'>
            <TableHead>
              <TableRow>
                <TableCell>Id</TableCell>
                <TableCell align='right'>Title</TableCell>
                <TableCell align='right'>Slug</TableCell>
                <TableCell align='right'>Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {pages.map((page, index) => (
                <>
                  <TableRow key={page.id} sx='lx'>
                    <TableCell component='th' scope='row'>
                      {index + 1}
                    </TableCell>
                    <TableCell align='right'>{page.title}</TableCell>
                    <TableCell align='right'>{page.slug}</TableCell>
                    <TableCell align='right'>
                      <IconButton onClick={() => handleEditPage(page)}>
                        <EditIcon />
                      </IconButton>
                      <IconButton onClick={() => handleDeletePage(page.id)}>
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                </>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </>
    )
  }

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: '10px' }}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.page}
                  </Typography>
                }
              />
              <CardContent>
                <form>
                  <Grid item xs={12}>
                    <Grid container>
                      <Grid item xs={12} display={'flex'} justifyContent={'end'}>
                        <Button
                          size='small'
                          variant='contained'
                          startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                          onClick={handleAddPage}
                        >
                          Add Pages
                        </Button>
                      </Grid>
                    </Grid>
                  </Grid>
                  <Grid item xs={12}>
                    {pagesTable(pages)}
                  </Grid>

                  {/* Actions */}
                  <Grid item xs={12} alignItems='flex-end'>
                    <Grid container spacing={5} direction='row' justifyContent='flex-end' alignItems='flex-end'>
                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          type='button'
                          color='info'
                          variant='contained'
                          onClick={() => {
                            setPage(DOMAINE_CREATION_STEP.FIRST)
                          }}
                        >
                          {actionsTranslation?.previous}
                        </Button>
                      </Grid>

                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          type='button'
                          color='primary'
                          variant='contained'
                          disabled={domainFormDetails?.processComplete}
                          onClick={() => {
                            nextPage()
                          }}
                        >
                          {actionsTranslation?.submit}
                        </Button>
                      </Grid>

                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          type='button'
                          color='success'
                          variant='contained'
                          onClick={() => {
                            setPage(DOMAINE_CREATION_STEP.THRID)
                          }}
                        >
                          {actionsTranslation?.skip}
                        </Button>
                      </Grid>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>
      <RepublicSpinner open={loading} />

      <PageUpsertModel
        open={openModal}
        handleClose={handleClose}
        initialData={pageToEdit}
        handleSavePage={handleSavePage}
        isEditMode={isEditMode}
      />
    </>
  )
}

export default PageTab
