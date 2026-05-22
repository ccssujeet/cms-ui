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
    TextField,
} from '@mui/material'
import { Controller } from 'react-hook-form'

// ** Icon Imports
import Icon from 'src/@core/components/icon'
import { SAVE_MODE } from 'src/utils/Constants'
import { useUpsertAISummaryModal } from './useUpsertInshortModal'

const UpsertAISummaryModal = props => {

    // ** Props
    const { open, mode, handleClose = () => { } } = props

    // ** Custom hook
    const { control, errors, handleSubmit, onSubmit, resetValues } = useUpsertAISummaryModal(props)

    return (
        <>
            <Dialog
                open={open}
                maxWidth='xl'
                fullWidth
                onClose={() => {
                    resetValues()
                    handleClose()
                }}
                disableEnforceFocus
            >
                <DialogTitle>
                    {`${mode?.display ?? ''} AI Summary Point`}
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
                                        name='aiSummaryPoint'
                                        control={control}
                                        rules={{ required: 'Point is required', maxLength: { value: 400, message: 'AI Summary point cannot have more than 400 characters' } }}
                                        render={({ field: { value, onChange } }) => (
                                            <TextField
                                                required
                                                fullWidth
                                                label='Point'
                                                value={value}
                                                onChange={onChange}
                                                helperText={`${value?.length || 0}/400`}
                                                rows={3}
                                                error={Boolean(errors.aiSummaryPoint)}
                                                multiline
                                            />
                                        )}
                                    />
                                    {errors.aiSummaryPoint && (
                                        <FormHelperText sx={{ color: 'error.main' }}>{errors.aiSummaryPoint.message}</FormHelperText>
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

export default UpsertAISummaryModal
