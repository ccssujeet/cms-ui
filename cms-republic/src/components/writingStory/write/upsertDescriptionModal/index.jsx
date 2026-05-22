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
  Stack,
  TextField,
  Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { useUpsertDescriptionModal } from './useUpsertDescriptionModal'
import { SAVE_MODE } from 'src/utils/Constants'
import { RepublicEditor } from 'src/components/common/ckEditor/RepublicEditor'
import { getTextFromHtml } from 'src/utils'

const UpsertDescriptionModal = props => {
  const {
    mode,
    type,

    handleClose = () => { },

    keywordDensities,
    setKeywordDensities,
    watch,

    calculateKeywordDensities = () => { }
  } = props

  const { control, errors, handleSubmit, onSubmit, resetValues, setEditorDescription } =
    useUpsertDescriptionModal(props)

  return (
    <>
      <Dialog
        open={type !== (undefined || false)}
        maxWidth='xl'
        fullWidth
        onClose={() => {
          resetValues()
          handleClose()
        }}
        disableEnforceFocus
      >
        <DialogTitle>
          {`${mode?.display ?? ''} Section`}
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
        <DialogContent>
          <form noValidate>
            <Grid
              container
              spacing={5}
              style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', marginTop: 1 }}
            >
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Controller
                    name='descriptionTitle'
                    control={control}
                    rules={{ required: 'Title is required' }}
                    render={({ field: { value, onChange } }) => (
                      <TextField
                        required
                        fullWidth
                        label='Title'
                        value={value}
                        onChange={onChange}
                        error={Boolean(errors.descriptionTitle)}
                      />
                    )}
                  />
                  {errors.descriptionTitle && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.descriptionTitle.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <Grid container spacing={3}>
                  {keywordDensities &&
                    Object.entries(keywordDensities)?.map((eachKeyword, index) => {
                      const [keyword, keywordInfo] = eachKeyword

                      const style = (keywordDensity = 0, fontWeight = 600) => {
                        return {
                          color: keywordDensity < 1 ? 'red' : 'green',
                          fontWeight: fontWeight
                        }
                      }

                      return (
                        <Grid key={index} item xs={1.5}>
                          <Stack>
                            <Typography style={style(keywordInfo?.density, 600)}>{`${index + 1
                              }) ${keyword}`}</Typography>
                            <Typography
                              style={style(keywordInfo?.density, 700)}
                            >{`Density: ${keywordInfo?.density}%`}</Typography>
                            <Typography
                              style={style(keywordInfo?.density, 700)}
                            >{`Count: ${keywordInfo?.count}`}</Typography>
                          </Stack>
                        </Grid>
                      )
                    })}
                </Grid>
              </Grid>

              <Grid item xs={12}>
                <FormControl fullWidth>
                  <Controller
                    name='descriptionBody'
                    control={control}
                    rules={{ required: 'Description body is required' }}
                    render={({ field: { value, onChange } }) => (
                      <div class='ck-body-wrapper'>
                        <RepublicEditor
                          value={value}
                          onChange={data => {
                            onChange(data)
                            setEditorDescription(data)

                            setKeywordDensities(
                              calculateKeywordDensities(getTextFromHtml(data), watch('keywords') ?? [])
                            )
                          }}
                          error={Boolean(errors.descriptionBody)}
                        />
                      </div>
                    )}
                  />
                  {errors.descriptionBody && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.descriptionBody.message}</FormHelperText>
                  )}
                </FormControl>
              </Grid>
            </Grid>
          </form>
        </DialogContent>
        <DialogActions>
          <Grid container spacing={5} pt={3} display={'flex'} justifyContent={'end'}>
            <Grid item xs={1.5}>
              <Button
                fullWidth
                type='reset'
                onClick={() => {
                  resetValues()
                }}
                variant='outlined'
              >
                Reset
              </Button>
            </Grid>
            <Grid item xs={1.5}>
              <Button fullWidth variant='contained' color='secondary' onClick={handleSubmit(onSubmit)}>
                {mode === SAVE_MODE.CREATE ? `Create` : mode === SAVE_MODE.UPDATE ? 'Update' : ' '}
              </Button>
            </Grid>
          </Grid>
        </DialogActions>
      </Dialog>
    </>
  )
}

export default UpsertDescriptionModal
