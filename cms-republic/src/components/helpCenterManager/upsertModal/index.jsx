import { Icon } from "@iconify/react"
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormControlLabel, FormHelperText, Grid, IconButton, Switch, TextField } from "@mui/material"
import { Controller } from "react-hook-form"
import useUpsertHelpCenterModal from "./useUpsertHelpCenterModal"
import { formFields } from "./constants"
import RepublicSpinner from "src/components/common/spinner"
import { RepublicEditor } from "src/components/common/ckEditor/RepublicEditor"

const UpsertHelpCenterModal = (props) => {

    // ** Props
    const { mode } = props

    // ** Custom hooks
    const {
        loading,

        control,
        errors,
        handleSubmit,

        performUpsertQnA,

        handleCloseModal,

        mediaPreviews,
        handleFileChange,
        renderMediaPreview
    } = useUpsertHelpCenterModal(props)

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
                                    name={formFields.question.name}
                                    control={control}
                                    rules={formFields.question.rules}
                                    render={({ field: { value, onChange } }) => {
                                        return (
                                            <TextField
                                                inputProps={{ maxLength: 100 }}
                                                required
                                                value={value}
                                                label={formFields.question?.display}
                                                onChange={onChange}
                                                helperText={`${value?.length || 0}/100`}
                                                error={Boolean(errors?.[formFields.question.name])}
                                            />
                                        )
                                    }}
                                />
                                {errors?.[formFields.question.name] && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                        {errors?.[formFields.question.name]?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <Controller
                                    name={formFields.answer.name}
                                    control={control}
                                    rules={formFields.answer.rules}
                                    render={({ field: { value, onChange } }) => {
                                        return (
                                            <RepublicEditor
                                                placeholder={formFields?.answer?.display}
                                                height={'200px'}
                                                value={value}
                                                onChange={data => {
                                                    onChange(data)

                                                    // setEditorDescription(data)
                                                }}
                                                error={Boolean(errors?.[formFields.answer?.name])}
                                            />
                                        )
                                    }}
                                />
                                {errors?.[formFields.answer.name] && (
                                    <FormHelperText sx={{ color: 'error.main' }}>
                                        {errors?.[formFields.answer.name]?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid item xs={12}>
                            {/* Show toggle for isActive */}
                            <FormControl fullWidth>
                                <Controller
                                    name={formFields.isActive.name}
                                    control={control}
                                    render={({ field: { value, onChange } }) => {
                                        return (
                                            <FormControlLabel
                                                control={<Switch checked={value} onChange={onChange} />}
                                                label={formFields.isActive.display}
                                            />
                                        )
                                    }}
                                />
                            </FormControl>
                        </Grid>

                        {/* Media Upload Field */}
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <Controller
                                    name={formFields.media.name}
                                    control={control}
                                    rules={formFields.media.rules}
                                    render={({ field: { onChange } }) => (
                                        <input
                                            type="file"
                                            accept="image/*, video/*, application/pdf, .doc, .docx"
                                            multiple
                                            onChange={(e) => {
                                                const files = Array.from(e.target.files);
                                                handleFileChange(files);
                                                onChange([...mediaPreviews, ...files]);
                                            }}
                                        />
                                    )}
                                />
                                {errors?.[formFields.media.name] && (
                                    <FormHelperText sx={{ color: "error.main" }}>
                                        {errors?.[formFields.media.name]?.message}
                                    </FormHelperText>
                                )}
                            </FormControl>
                        </Grid>

                        <Grid item xs={12} flexDirection={'column'}>
                            <h3>Media Preview:</h3>
                            {mediaPreviews?.length > 0 && (
                                <Grid container spacing={5}>
                                    {mediaPreviews?.map((file, index) => (
                                        <Grid key={index} item xs={6}>
                                            {renderMediaPreview(file)}
                                        </Grid>
                                    ))}
                                </Grid>
                            )}
                        </Grid>
                    </Grid>
                </form>
            </DialogContent>
            <DialogActions>
                <Button variant='contained' color='secondary' onClick={handleSubmit(performUpsertQnA)}>
                    {mode?.display}
                </Button>
            </DialogActions>

            <RepublicSpinner open={loading} />
        </Dialog>
    )
}

export default UpsertHelpCenterModal