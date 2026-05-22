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
  DialogActions
} from '@mui/material'
import { useForm } from 'react-hook-form'
import Icon from '../../../@core/components/icon'
import React from 'react'
import RTextField from 'src/components/common/input/RTextField'
import { formFields } from '../Constants'
import RSelectField from 'src/components/common/input/RSelectField'
import { postApiCall, putApiCall } from 'src/services/http/HttpClient'
import { CREATE_TEMPLATE, UPDATE_TEMPLATE } from 'src/services/http/EndPoints'
import { SAVE_MODE } from 'src/utils/Constants'

const TemplateCreateModel = props => {
  const { mode, handleModalClose, pageDetails, getTamplateList } = props

  const defaultValues = {
    name: pageDetails?.name || '',
    status: pageDetails?.status || ''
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
    getTamplateList()
    handleModalClose()
  }

  function onSubmit(formData) {
    const responseHandler = {
      onResponseSuccess(_) {
        resetValuesAndRefreshList()
      }
    }
    if (mode === SAVE_MODE.UPDATE) {
      // Calling section story pinning update API of home and category pages
      putApiCall(UPDATE_TEMPLATE(pageDetails?._id), formData, responseHandler)
    } else if (mode === SAVE_MODE.CREATE) {
      postApiCall(CREATE_TEMPLATE, formData, responseHandler)
    }
  }

  return (
    <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={() => {}}>
      <DialogTitle>
        {mode?.display} Page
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
          <form noValidate>
            <Grid container spacing={5}>
              <Grid item xs={12} sm={6}>
                <RTextField
                  name={formFields?.name.name}
                  label={formFields?.name.display}
                  control={control}
                  errors={errors}
                  rules={formFields?.name?.rules}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <RSelectField
                  name={formFields?.status.name}
                  label={formFields?.status.display}
                  control={control}
                  rules={{}}
                  error={!!errors.status}
                  errorMessage={errors.status?.message}
                  options={formFields.status.value.map(item => ({ value: item.value, label: item.display }))}
                />
              </Grid>
              <Grid item xs={4}></Grid>
            </Grid>
          </form>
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
          {mode?.display}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default TemplateCreateModel
