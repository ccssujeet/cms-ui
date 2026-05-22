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
import { Controller } from 'react-hook-form'
import Icon from '../../../@core/components/icon'
import { usePageManagerCreateModal } from './usePageManagerCreateModal'
import React, { useState } from 'react'
import RSelectField from 'src/components/common/input/RSelectField'
import RColorPicker from 'src/components/common/input/RColorPicker'
import { SAVE_MODE } from 'src/utils/Constants'
import SelectCategory from 'src/components/common/selectCategory'

const PageManagerCreateModal = props => {
  const { mode } = props



  const { control, errors, handleSubmit, onSubmit, pageModalCloseHandler, templateList, watch, reset, catConfig, selectedCategories,
    setSelectedCategories } = usePageManagerCreateModal(props)

  return (
    <Dialog open={mode !== undefined} maxWidth='lg' fullWidth onClose={pageModalCloseHandler}>
      <DialogTitle>
        {mode?.display} Page
        <IconButton
          size='small'
          onClick={pageModalCloseHandler}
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
                <FormControl fullWidth>
                  <Controller
                    name='title'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <TextField label='Title*' value={value} onChange={onChange} error={Boolean(errors.title)} />
                    )}
                  />
                  {errors.title && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
                </FormControl>
              </Grid>
              <Grid item xs={3} sm={3}>
                <FormControl fullWidth>
                  <InputLabel>Platform Type</InputLabel>
                  <Controller
                    name='platform'
                    control={control}
                    rules={{ required: true }}
                    render={({ field: { value, onChange } }) => (
                      <Select
                        label='Platform Type'
                        value={value}
                        error={Boolean(errors.platform)}
                        onChange={event => {
                          onChange(event)
                        }}
                      >
                        <MenuItem value='WEB'>Web</MenuItem>
                        <MenuItem value='TV-APP'>TV-APP</MenuItem>
                      </Select>
                    )}
                  />
                  {errors.platform && (
                    <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={3} sm={3}>
                <RColorPicker
                  name='bgColor'
                  label='Background Color'
                  control={control}
                  errors={errors}
                  rules={{ required: false }}
                />
              </Grid>

              {(mode === SAVE_MODE.CREATE) && (
                <Grid item xs={12} sm={6}>

                  <FormControl fullWidth>
                    <Controller
                      name='slug'
                      control={control}
                      rules={{ required: false }}
                      render={({ field: { value, onChange } }) => (
                        <TextField label='Custom-slug*' value={value} onChange={onChange} error={Boolean(errors.slug)} />
                      )}
                    />
                    {errors.slug && <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>}
                  </FormControl>
                </Grid>
              )}


              <Grid item xs={12} sm={6}>
                <RSelectField
                  name={'template'}
                  label={'Template'}
                  control={control}
                  rules={{ required: 'Template is required' }}
                  error={!!errors.template}
                  errorMessage={errors.template?.message}
                  options={templateList.map(item => ({ value: item._id, label: item.name }))}
                />
              </Grid>
              <Grid item xs={6}>
                <InputLabel error={Boolean(errors.ispublish)}>Status</InputLabel>
                <FormControl>
                  <Controller
                    name='status'
                    control={control}
                    rules={{ required: false }}
                    render={({ field: { value, onChange } }) => (
                      <Switch
                        checked={value}
                        onChange={event => {
                          onChange(event)
                        }}
                      />
                    )}
                  />
                  {errors.status && (
                    <FormHelperText sx={{ color: 'error.main' }}>This field is required</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              {(mode === SAVE_MODE.CREATE) && (
                <>
                  <Grid item xs={12}> </Grid>
                  <Grid item xs={2}>
                    <Typography textTransform={'uppercase'} fontWeight={600} fontSize={16}>
                      Select Category :
                    </Typography>
                  </Grid>
                  <Grid item xs={10}>
                    <SelectCategory
                      categoryFieldConfig={catConfig}
                      setSelectedCategories={setSelectedCategories}
                      control={control}
                      watch={watch}
                      errors={errors}
                      reset={reset}
                      handleSubmit={() => { }}
                    />
                  </Grid>
                </>
              )}



            </Grid>
          </form>
        </CardContent>


      </DialogContent>

      <DialogActions>
        <Button onClick={handleSubmit(onSubmit)} variant='contained' color='primary'>
          {mode?.display}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default PageManagerCreateModal
