import {
  TextField,
  Button,
  FormControl,
  InputLabel,
  Switch,
  FormHelperText,
  Grid,
  CardContent,
  DialogTitle,
  IconButton,
  DialogContent,
  Dialog,
  Select,
  MenuItem,
  DialogActions,
  Typography
} from '@mui/material'
import { Controller, useForm } from 'react-hook-form'
import React, { useEffect, useState } from 'react'
import RTextField from 'src/components/common/input/RTextField'
import RSelectField from 'src/components/common/input/RSelectField'
import { getApiCall, postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CHANGE_PAGE_TEMPALTE, CREATE_TEMPLATE, TEMPLATE, UPDATE_TEMPLATE } from 'src/services/http/EndPoints'
import { PAGE_TYPE, SAVE_MODE } from 'src/utils/Constants'
import Icon from 'src/@core/components/icon'

const ChangeTemplateModal = props => {
  const {
    mode,
    handleModalClose,
    pageDetails,
    getPageList,
    changeTemplateModel,
    setChangeTemplateModel
  } = props

  const [templateList, setTemplateList] = useState([])

  const defaultValues = {
    template: pageDetails?.template || '',
    reset: true,
    type: pageDetails?.type || PAGE_TYPE.PAGE.value
  }

  // ** Hooks
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    watch,
    getValues
  } = useForm({ defaultValues, mode: 'onChange' })

  const resetValuesAndRefreshList = () => {
    reset(defaultValues)
    handleModalClose()
  }

  // GET API CALL
  const getTemplateList = () => {
    const responseHandler = {
      onResponseSuccess(response) {

        setTemplateList(response?.data)

      }
    }
    getApiCall(TEMPLATE({}), responseHandler)
  }

  useEffect(() => {
    getTemplateList()
  }, [])

  useEffect(() => {

    reset(defaultValues)
  }, [pageDetails])

  function onSubmit(formData) {

    const responseHandler = {
      onResponseSuccess(_) {
        getPageList()
        resetValuesAndRefreshList()
      }
    }

    if (mode) {
      putApiCall(CHANGE_PAGE_TEMPALTE(pageDetails?._id), formData, responseHandler)
    }
  }

  return (
    <Dialog open={mode !== undefined} maxWidth='sm' fullWidth onClose={() => { }}>
      <DialogTitle>
        Change Template
        <IconButton
          size='small'
          onClick={() => {
            reset(defaultValues)
            handleModalClose()
          }}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <CardContent>
          <Grid container justifyContent='center' alignItems='center'>
            <Grid xs={4} item>
              <Typography>Template :</Typography>
            </Grid>
            <Grid xs={8} item>
              <RSelectField
                name='template'
                label='Template'
                control={control}
                rules={{ required: 'Template is required' }}
                error={!!errors.template}
                errorMessage={errors.template?.message}
                options={templateList.map(item => ({ value: item._id, label: item.name }))}
              ></RSelectField>
            </Grid>
          </Grid>
        </CardContent>
      </DialogContent>

      <DialogActions>
        <Button
          variant='contained'
          color='primary'
          onClick={() => {
            handleSubmit(onSubmit)().then(() => {
              resetValuesAndRefreshList()
            })
          }}
        >
          Change
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default ChangeTemplateModal
