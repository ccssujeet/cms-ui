import {
  Button,
  Card,
  CardContent,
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
  Stack
} from '@mui/material'
import { Controller } from 'react-hook-form'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import usePollWidgetModal from './usePollWidgetModal'
import _ from 'lodash'
import CommonFields from '../commonFields'
import { getTextFromHtml } from 'src/utils'

const PollWidgetModal = props => {
  const { open, mode, pollDetails, handleClose } = props

  const { control, errors, handleSubmit, onSubmit, polls, formFields, pollTranslation } = usePollWidgetModal(props)

  return (
    <Dialog open={open} maxWidth='lg' fullWidth>
      <DialogTitle>
        <Stack direction={'row'} gap={5}>
          {`${pollTranslation?.upsert?.[mode?.key]?.title} ${_.startCase(pollDetails?.title)}`}
        </Stack>
        <IconButton size='small' onClick={handleClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
          <Icon icon='mdi:close' />
        </IconButton>
      </DialogTitle>
      <DialogContent>
        <Card>
          <CardContent>
            <form noValidate>
              <Grid container spacing={5}>
                <CommonFields control={control} errors={errors} formFields={formFields} visibility={pollDetails} />

                <Grid item xs={6}>
                  <FormControl fullWidth>
                    <InputLabel error={Boolean(errors.author)}>{formFields.poll.display}</InputLabel>
                    <Controller
                      name={formFields.poll.name}
                      control={control}
                      rules={formFields.poll.rules}
                      render={({ field: { value, onChange } }) => (
                        <Select
                          label={formFields.poll.display}
                          value={value}
                          error={Boolean(errors.pinnedStoryId)}
                          onChange={event => {
                            onChange(event)
                          }}
                        >
                          {polls ? (
                            polls?.map(poll => (
                              <MenuItem key={poll._id} value={poll._id}>
                                {getTextFromHtml(poll.question)}
                              </MenuItem>
                            ))
                          ) : (
                            <MenuItem value=''>No Poll Found</MenuItem>
                          )}
                        </Select>
                      )}
                    />
                    {errors[formFields.poll.name] && (
                      <FormHelperText sx={{ color: 'error.main' }}>
                        {errors[formFields.poll.name]?.message}
                      </FormHelperText>
                    )}
                  </FormControl>
                </Grid>
              </Grid>
            </form>
          </CardContent>
        </Card>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleSubmit(onSubmit)} type='submit' variant='contained' sx={{ mt: 5 }}>
          {pollTranslation?.action?.[mode?.key]}
        </Button>
      </DialogActions>
    </Dialog>
  )
}

export default PollWidgetModal
