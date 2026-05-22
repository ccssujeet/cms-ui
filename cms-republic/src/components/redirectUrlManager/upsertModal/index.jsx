import { Icon } from "@iconify/react"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormHelperText, Grid, IconButton, MenuItem, TextField } from "@mui/material"
import { Controller } from "react-hook-form"
import { formFields, statusCodeOptions } from "./constants"  // Import statusCodeOptions
import RepublicSpinner from "src/components/common/spinner"
import useRedirectUrlModal from "./useRedirectUrlModal"

const UpsertRedirectUrlModal = (props) => {

    // ** Props
    const { mode } = props

    // ** Custom hooks
    const {
        loading,
        control,
        errors,
        handleSubmit,
        performUpsertRedirectUrl,
        handleCloseModal,
    } = useRedirectUrlModal(props)

    return (
        <Dialog fullWidth maxWidth={'lg'} open={mode !== undefined}>
            <DialogTitle>
                {mode?.display || ''}
                <IconButton size='small' onClick={handleCloseModal} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
                    <Icon icon='mdi:close' />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <form noValidate>
                    <Grid container sx={{ pt: 2 }} spacing={5}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <Controller
                                    name={formFields.srcUrl.name}
                                    control={control}
                                    rules={formFields.srcUrl.rules}
                                    render={({ field: { value, onChange } }) => (
                                        <TextField
                                            required
                                            value={value}
                                            label={formFields.srcUrl?.display}
                                            onChange={onChange}
                                            error={Boolean(errors?.[formFields.srcUrl.name])}
                                        />
                                    )}
                                />
                                {errors?.[formFields.srcUrl.name] && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                        {errors?.[formFields.srcUrl.name]?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <Controller
                                    name={formFields.targetUrl.name}
                                    control={control}
                                    rules={formFields.targetUrl.rules}
                                    render={({ field: { value, onChange } }) => (
                                        <TextField
                                            required
                                            value={value}
                                            label={formFields.targetUrl?.display}
                                            onChange={onChange}
                                            error={Boolean(errors?.[formFields.targetUrl.name])}
                                        />
                                    )}
                                />
                                {errors?.[formFields.targetUrl.name] && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                        {errors?.[formFields.targetUrl.name]?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <Controller
                                    name="statusCode"
                                    control={control}
                                    defaultValue={statusCodeOptions[0].value} 
                                    rules={{ required: 'Status Code is required' }}
                                    render={({ field: { value, onChange } }) => (
                                        <TextField
                                            select
                                            fullWidth
                                            variant="outlined" 
                                            value={value}
                                            label="Status Code"
                                            onChange={onChange}
                                            error={Boolean(errors.statusCode)}
                                        >
                                            {statusCodeOptions.map((option) => (
                                                <MenuItem key={option.value} value={option.value}>
                                                    {option.label}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    )}
                                />
                                {errors.statusCode && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                        {errors.statusCode.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>


                    </Grid>
                </form>
            </DialogContent>
            <DialogActions>
                <Button variant='contained' color='secondary' onClick={handleSubmit(performUpsertRedirectUrl)}>
                    {mode?.display}
                </Button>
            </DialogActions>

            <RepublicSpinner open={loading} />
        </Dialog>
    )
}

export default UpsertRedirectUrlModal
