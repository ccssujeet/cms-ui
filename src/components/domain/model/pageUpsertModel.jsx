import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  FormHelperText,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import Icon from 'src/@core/components/icon'
import RSelectField from 'src/components/common/input/RSelectField'
import RTextField from 'src/components/common/input/RTextField'
import { GET_DOMAIN, TEMPLATE } from 'src/services/http/EndPoints'
import { getApiCall } from 'src/services/http/HttpClient'

const PageUpsertModel = props => {
  const { open, handleClose, handleSavePage, initialData, isEditMode } = props

  const [templateList, setTemplateList] = useState([])

  const values = {
    title: initialData?.title || '',
    slug: initialData?.slug || '',
    template: initialData?.template || ''
  }

  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
    getValues
  } = useForm({ values, mode: 'onChange' })

  const resetValues = () => {
    reset({ title: '', slug: '', template: '' })
  }

  // GET API CALL
  const getLemplateList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setTemplateList(response?.data)
      }
    }
    getApiCall(TEMPLATE({}), responseHandler)
  }

  useEffect(() => {
    getLemplateList()
  }, [])

  return (
    <>
      {/* Modal */}
      <Dialog
        fullWidth={true}
        open={open}
        maxWidth='md'
        onClose={() => {
          resetValues()
          handleClose()
        }}
      >
        <DialogTitle>
          {isEditMode ? 'Edit Page' : 'Add Page'}
          <IconButton
            size='small'
            onClick={() => {
              resetValues()
              handleClose()
            }}
            sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent
          style={{
            paddingTop: 10
          }}
        >
          <form>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <RTextField
                  name='title'
                  label='title'
                  control={control}
                  errors={errors}
                  rules={{ required: 'title is required' }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RTextField
                  name='slug'
                  label='slug'
                  control={control}
                  errors={errors}
                  rules={{ required: 'slug is required' }}
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <RSelectField
                  name='template'
                  label='Template'
                  control={control}
                  rules={{ required: 'Template is required' }}
                  error={!!errors.template}
                  errorMessage={errors.template?.message}
                  options={templateList.map(item => ({ value: item._id, label: item.name }))}
                />
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions>
          <Grid
            container
            style={{
              display: 'flex',
              alignItems: 'end',
              justifyContent: 'end',
              paddingTop: 10,
              gap: 20
            }}
          >
            <Grid item xs={2}>
              <Button
                fullWidth
                variant={'contained'}
                color={'primary'}
                onClick={() => {
                  handleSubmit(handleSavePage)()
                }}
              >
                {isEditMode ? 'Save' : 'Add'}
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
        {/* <RepublicSpinner open={loading} /> */}
      </Dialog>
    </>
  )
}

export default PageUpsertModel
