import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Grid,
  IconButton,
  Typography
} from '@mui/material'
import React, { useState } from 'react'
import RepublicSpinner from 'src/components/common/spinner'
import { MODULE } from 'src/translations/constants'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../../utils/Constants'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import CategoryUpsertModel from '../../model/categoryUpsertModel'

// import AddRecordPopup from './AddRecordPopup';
// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { UPSERT_DOMAIN } from 'src/services/http/EndPoints'


const CategoryTab = props => {
  // ** Props
  const { domainTranslate, setPage, categories, setCategories, domainFormDetails, createOrUpdateDomain } = props

  // ** States
  const [loading, setLoading] = useState(false)

  const actionsTranslation = domainTranslate?.[MODULE.domain]?.action
  const sectionTranslation = domainTranslate?.[MODULE.domain]?.upsert?.section

  const [openModal, setOpenModal] = useState(false)

  const [isEditMode, setIsEditMode] = useState(false)
  const [workingIndex, setWorkingIndex] = useState([])

  const handleOpenModal = (index = []) => {
    setOpenModal(true)
    setWorkingIndex(index)
  }

  const handleCloseModal = () => {
    setOpenModal(false)
    setWorkingIndex([])
  }

  const handleAddRecord = recordName => {
    const updatedRecords = [...categories]
    let indexs = workingIndex
    if (indexs?.length == 0) {
      updatedRecords.push(recordName)
    } else if (indexs?.length == 1) {
      updatedRecords[indexs[0]]?.subCategory.push(recordName)
    } else if (indexs?.length == 2) {
      updatedRecords[indexs[0]]?.subCategory[indexs[1]]?.subCategory.push(recordName)
    } else if (indexs?.length == 3) {
      updatedRecords[indexs[0]]?.subCategory[indexs[1]]?.subCategory[indexs[2]]?.subCategory.push(recordName)
    }
    setCategories(updatedRecords)
  }

  const handleRemoveRecord = indexs => {
    const updatedRecords = [...categories]

    if (updatedRecords[indexs[0]] && indexs.length == 1) {
      updatedRecords.splice(indexs[0], 1)
    } else if (updatedRecords[indexs[0]].subCategory[indexs[1]] && indexs.length == 2) {
      updatedRecords[indexs[0]].subCategory.splice(indexs[1], 1)
    } else if (updatedRecords[indexs[0]].subCategory[indexs[1]].subCategory[indexs[2]] && indexs.length == 3) {
      updatedRecords[indexs[0]].subCategory[indexs[1]].subCategory.splice(indexs[2], 1)
    } else {
    }
    setCategories(updatedRecords)
  }

  const handleSavePage = formData => {
    handleAddRecord(formData)
    handleCloseModal()
  }

  const nextPage = () => {
    createOrupdateCategriesAndContinue(categories)
  }

  const createOrupdateCategriesAndContinue = async formData => {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        if (response.status) {
          setCategories([])
          setPage(DOMAINE_CREATION_STEP.FOURTH)
        }
        setLoading(false)
      },
      onResponseFailed() {
        setLoading(false)
      },
      onResponseError() {
        setLoading(false)
      }
    }
    const requestBody = { categories: formData, domainId: domainFormDetails?._id }
    createOrUpdateDomain({
      endpoint: UPSERT_DOMAIN('step3'),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading,
      customSaveMode: SAVE_MODE.CREATE
    })
  }

  const list = (record, index, allParentIndex) => {
    return (
      <>
        <Accordion key={index} sx={{ margin: '10px' }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ width: '20%', color: 'text.primary' }}>{record?.name}</Typography>

            <Typography sx={{ width: '20%' }}> Category Slug : </Typography>
            <Typography sx={{ width: '20%', color: 'text.primary' }}>{record?.slug}</Typography>

            <Box marginLeft='auto'>
              <IconButton onClick={() => handleRemoveRecord(allParentIndex)}>
                <RemoveIcon />
              </IconButton>
              {allParentIndex.length < 4 && (
                <IconButton onClick={() => handleOpenModal(allParentIndex)}>
                  <AddIcon />
                </IconButton>
              )}
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container xs={12}>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <Typography>Frontend Name:</Typography>
                  </Grid>
                  <Grid item xs={9}>
                    <Typography>{record?.frontend_name}</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={3}>
                    <Typography>description:</Typography>
                  </Grid>
                  <Grid item xs={9}>
                    <Typography>{record?.description}</Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid item xs={12}>
                <Grid container>
                  <Grid item xs={12}>
                    <Typography>Child Category:</Typography>
                  </Grid>
                  <Grid item xs={12}>
                    {record?.subCategory?.map((subRecord, index) => (
                      <div key={index}>{list(subRecord, index, [...allParentIndex, index])}</div>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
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
                    {sectionTranslation?.category}
                  </Typography>
                }
              />
              <CardContent>
                <Grid item xs={12}>
                  <Grid container>
                    <Grid item xs={12} display={'flex'} justifyContent={'end'}>
                      <Button
                        size='small'
                        variant='contained'
                        startIcon={<Icon icon={'mdi:plus'} fontSize={20} />}
                        onClick={() => {
                          handleOpenModal()
                        }}
                      >
                        Add Category
                      </Button>
                    </Grid>
                  </Grid>
                </Grid>
                <Grid item xs={12}>
                  {categories.map((record, index) => list(record, index, [index]))}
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
                          setPage(DOMAINE_CREATION_STEP.SECOND)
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
                          setPage(DOMAINE_CREATION_STEP.FOURTH)
                        }}
                      >
                        {actionsTranslation?.skip}
                      </Button>
                    </Grid>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>
      <RepublicSpinner open={loading} />
      <CategoryUpsertModel open={openModal} handleClose={handleCloseModal} handleSavePage={handleSavePage} />
    </>
  )
}

export default CategoryTab
