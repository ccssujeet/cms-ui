import { Button, Card, CardContent, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Stack, Typography } from '@mui/material'
import Icon from 'src/@core/components/icon'
import React from 'react'
import useWidgetMultiSection from './useWidgetMultiSection'
import CommonFields from 'src/components/templateManager/modals/commonFields'
import DynamicFormFields from '../utils/dynamicFormFields'

export const WidgetMultiSection = (props) => {

  const { open, mode, widgetDetails } = props

  const {
    formTranslator,
    control,
    handleSubmit,
    errors,
    formFields,
    resetFormFieldsCloseModal,
    onSubmit } = useWidgetMultiSection(props)


  return (
    <Dialog open={open} maxWidth='lg' fullWidth>
      <DialogTitle>
        <Stack direction={'row'} gap={5}>
          {`${formTranslator?.upsert?.[mode?.key]?.title} ${_.startCase(formTranslator?.title)}`}
        </Stack>
        <IconButton
          size='small'
          onClick={() => { resetFormFieldsCloseModal() }}
          sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
        >
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Card>
          <CardContent>
            <form noValidate>
              <Grid container spacing={5}>
                <CommonFields
                  control={control}
                  errors={errors}
                  formFields={formFields}
                  visibility={widgetDetails}
                />
                <DynamicFormFields
                  control={control}
                  errors={errors}
                  formFields={Object.keys(formFields).reduce((result, key) => {
                    if (formFields[key].group == 1) {
                      result[key] = formFields[key];
                    }
                    
                    return result;
                  }, {})}
                />
              </Grid>
            </form>
          </CardContent>
        </Card>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
          {formTranslator?.action?.[mode?.key]}
        </Button>
      </DialogActions>
    </Dialog>
  )
}
