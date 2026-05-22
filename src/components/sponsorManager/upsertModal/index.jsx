import { Button, Card, CardContent, CardHeader, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormHelperText, Grid, IconButton, InputLabel, Switch, TextField, Typography } from "@mui/material"
import useSponsorUpsertModal from "./useSponsorUpsertModal"
import { Icon } from "@iconify/react"
import { formFields } from "./constants"
import { Controller } from "react-hook-form"
import RepublicSpinner from "src/components/common/spinner"
import { HEADING_STYLE } from "src/utils/Constants"
import { MediaModal, MediaModalModeType } from "src/components/writingStory/media/mediaModal"
import { generateAspectRatioImageURL, normalizeUrl } from "src/utils"
import { IMAGE_BANK_ACTIONS, IMAGE_TYPE_OPTIONS } from "src/components/ImageBankManager/constants"

const SponsorUpsertModal = (props) => {

    // ** Props
    const { mode } = props

    // ** Custom Hooks
    const {
        loading,

        handleSubmit,
        control,
        errors,
        onSubmit,

        sponsorTransaltion,

        sponsors,

        mediaModalType,
        setMediaModalType,

        pickedMedia,
        setPickedMedia,

        handleMediaUpload,
        handleMediaModalClose,

        handleAddSponsor,
        handleRemoveSponsor,

        dragToEndRef,

        handleModalClose,

        setPickedSponsorIndex
    } = useSponsorUpsertModal(props)

    const upsertSponsorTransaltion = sponsorTransaltion?.upsert

    return (
        <Dialog fullWidth maxWidth={'lg'} open={mode !== undefined}>
            <DialogTitle>
                {upsertSponsorTransaltion?.[mode?.key]?.title}
                <IconButton size='small' onClick={handleModalClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
                    <Icon icon='mdi:close' />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <form noValidate>
                    <Grid container sx={{ pt: 2 }} spacing={5}>
                        <Grid item xs={12}>
                            <Card>
                                <CardHeader
                                    title={<Typography sx={HEADING_STYLE}>{sponsorTransaltion?.upsert?.section?.sponsorInfo}</Typography>}
                                ></CardHeader>
                                <CardContent>
                                    <Grid container spacing={2}>
                                        <Grid item xs={6}>
                                            <FormControl fullWidth>
                                                <Controller
                                                    name={formFields.title.name}
                                                    control={control}
                                                    rules={formFields.title.rules}
                                                    render={({ field: { value, onChange } }) => {
                                                        return (
                                                            <TextField
                                                                inputProps={{ maxLength: 30 }}
                                                                required
                                                                value={value}
                                                                label={sponsorTransaltion?.upsert?.formFields?.title}
                                                                onChange={onChange}
                                                                helperText={`${value?.length || 0}/30`}
                                                                error={Boolean(errors?.[formFields.title.name])}
                                                            />
                                                        )
                                                    }}
                                                />
                                                {errors?.[formFields.title.name] && (
                                                    <FormHelperText sx={{ color: 'error.main' }}>
                                                        {errors?.[formFields.title.name]?.message}
                                                    </FormHelperText>
                                                )}
                                            </FormControl>
                                        </Grid>

                                        <Grid item xs={6}>
                                            <InputLabel error={Boolean(errors?.[formFields.status.name])}>
                                                {sponsorTransaltion?.upsert?.formFields?.status}
                                            </InputLabel>
                                            <FormControl>
                                                <Controller
                                                    name={formFields.status.name}
                                                    control={control}
                                                    rules={{ required: true }}
                                                    render={({ field: { value, onChange } }) => (
                                                        <Switch
                                                            checked={value}
                                                            onChange={event => {
                                                                onChange(event)
                                                            }}
                                                        />
                                                    )}
                                                />
                                                {errors?.[formFields.status.name] && (
                                                    <FormHelperText sx={{ color: 'error.main' }}>
                                                        {errors?.[formFields.status.name]?.message}
                                                    </FormHelperText>
                                                )}
                                            </FormControl>
                                        </Grid>
                                    </Grid>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid item xs={12}>
                            <Card>
                                <CardHeader
                                    title={<Typography sx={HEADING_STYLE}>{sponsorTransaltion?.upsert?.section?.sponsorList}</Typography>}
                                ></CardHeader>
                                <CardContent>
                                    {
                                        sponsors?.map((sponsor, index) => {

                                            return (
                                                <Card key={index} sx={{ mt: 5 }}>
                                                    <CardHeader
                                                        title={'Sponsor ' + (index + 1)}
                                                        action={sponsors?.length > 1 && (
                                                            <IconButton
                                                                onClick={() => {
                                                                    handleRemoveSponsor(index)
                                                                }}
                                                            >
                                                                <Icon icon='mdi:close' />
                                                            </IconButton>
                                                        )}
                                                    >

                                                    </CardHeader>
                                                    <CardContent>
                                                        <Grid container spacing={2}>
                                                            <Grid item xs={6}>
                                                                <FormControl fullWidth>
                                                                    <Controller
                                                                        name={formFields.sponsors.field.sponsoredName.name + index}
                                                                        control={control}
                                                                        rules={formFields.sponsors.field.sponsoredName.rules}
                                                                        render={({ field: { value, onChange } }) => {
                                                                            return (
                                                                                <TextField
                                                                                    inputProps={{ maxLength: 30 }}
                                                                                    required
                                                                                    value={value}
                                                                                    label={sponsorTransaltion?.upsert?.formFields?.sponsors?.title}
                                                                                    onChange={onChange}
                                                                                    helperText={`${value?.length || 0}/30`}
                                                                                    error={Boolean(errors?.[formFields.sponsors.field.sponsoredName.name + index])}
                                                                                />
                                                                            )
                                                                        }}
                                                                    />
                                                                    {errors?.[formFields.sponsors.field.sponsoredName.name + index] && (
                                                                        <FormHelperText sx={{ color: 'error.main' }}>
                                                                            {errors?.[formFields.sponsors.field.sponsoredName.name + index]?.message}
                                                                        </FormHelperText>
                                                                    )}
                                                                </FormControl>

                                                            </Grid>
                                                            <Grid item xs={6}>
                                                                <InputLabel error={Boolean(errors?.[formFields.sponsors.field.status.name + index])}>
                                                                    {sponsorTransaltion?.upsert?.formFields?.sponsors?.status}
                                                                </InputLabel>
                                                                <FormControl>
                                                                    <Controller
                                                                        name={formFields.sponsors.field.status.name + index}
                                                                        control={control}
                                                                        rules={formFields.sponsors.field.status.rules}
                                                                        render={({ field: { value, onChange } }) => (
                                                                            <Switch
                                                                                checked={value}
                                                                                onChange={event => {
                                                                                    onChange(event)
                                                                                }}
                                                                            />
                                                                        )}
                                                                    />
                                                                    {errors?.[formFields.sponsors.field.status.name + index] && (
                                                                        <FormHelperText sx={{ color: 'error.main' }}>
                                                                            {errors?.[formFields.sponsors.field.status.name + index]?.message}
                                                                        </FormHelperText>
                                                                    )}
                                                                </FormControl>
                                                            </Grid>
                                                            <Grid item xs={12}>
                                                                <FormControl fullWidth>
                                                                    <Controller
                                                                        name={formFields.sponsors.field.link.name + index}
                                                                        control={control}
                                                                        rules={formFields.sponsors.field.link.rules}
                                                                        render={({ field: { value, onChange } }) => {
                                                                            return (
                                                                                <TextField
                                                                                    inputProps={{ maxLength: 80 }}
                                                                                    required
                                                                                    value={value}
                                                                                    label={sponsorTransaltion?.upsert?.formFields?.sponsors?.link}
                                                                                    onChange={onChange}
                                                                                    helperText={`${value?.length || 0}/80`}
                                                                                    error={Boolean(errors?.[formFields.sponsors.field.link.name + index])}
                                                                                />
                                                                            )
                                                                        }}
                                                                    />
                                                                    {errors?.[formFields.sponsors.field.link.name + index] && (
                                                                        <FormHelperText sx={{ color: 'error.main' }}>
                                                                            {errors?.[formFields.sponsors.field.link.name + index]?.message}
                                                                        </FormHelperText>
                                                                    )}
                                                                </FormControl>
                                                            </Grid>
                                                            <Grid item xs={3}>
                                                                <FormControl>
                                                                    <Controller
                                                                        name={formFields.sponsors.field.filepath.name + index}
                                                                        control={control}
                                                                        rules={formFields.sponsors.field.filepath.rules}
                                                                        render={() => {
                                                                            return <Button
                                                                                name={formFields.sponsors.field.filepath.name + index}
                                                                                rules={formFields.sponsors.field.filepath.rules}
                                                                                component='label'
                                                                                color='primary'
                                                                                variant='outlined'
                                                                                onClick={() => {
                                                                                    setPickedSponsorIndex(index)
                                                                                    setMediaModalType(MediaModalModeType.IMAGE)
                                                                                }}
                                                                            >
                                                                                {sponsorTransaltion?.upsert?.formFields?.sponsors?.logo}
                                                                            </Button>
                                                                        }}
                                                                    />
                                                                    {errors?.[formFields.sponsors.field.filepath.name + index] &&
                                                                        <FormHelperText sx={{ color: 'error.main' }}>
                                                                            {errors?.[formFields.sponsors.field.filepath.name + index]?.message}
                                                                        </FormHelperText>}
                                                                </FormControl>
                                                            </Grid>
                                                            {
                                                                sponsor?.filepath?.length > 0 &&
                                                                <Grid item xs={3}>
                                                                    <img
                                                                        src={normalizeUrl(generateAspectRatioImageURL(sponsor?.filepath))}
                                                                        alt='sponsor-logo'
                                                                        style={{ width: '100%', height: 'auto' }}
                                                                    />
                                                                </Grid>
                                                            }
                                                        </Grid>
                                                    </CardContent>
                                                </Card>
                                            )
                                        })
                                    }
                                    <div ref={dragToEndRef} />
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>
                </form>

                <MediaModal
                    mode={mediaModalType}
                    handleUpload={handleMediaUpload}
                    handleClose={handleMediaModalClose}
                    pickedMedia={pickedMedia}
                    setPickedMedia={setPickedMedia}
                    imageTypeOptions={[IMAGE_TYPE_OPTIONS.SINGLE]}
                    allowedAction={[IMAGE_BANK_ACTIONS.ADD_SINGLE_IMAGE]}
                />
            </DialogContent>
            <DialogActions>
                <Grid container spacing={4} justifyContent={'end'}>
                    <Grid item xs={2}>
                        <Button
                            fullWidth
                            color="secondary"
                            variant='contained'
                            style={{ marginTop: 10 }}
                            onClick={handleAddSponsor}
                        >
                            {sponsorTransaltion?.upsert?.addSponsor}
                        </Button>
                    </Grid>
                    <Grid item xs={2}>
                        <Button
                            fullWidth
                            variant='contained'
                            color="success"
                            style={{ marginTop: 10 }}
                            onClick={handleSubmit(onSubmit)}
                        >
                            {sponsorTransaltion?.upsert?.[mode?.key]?.title}
                        </Button>
                    </Grid>
                </Grid>
            </DialogActions>

            <RepublicSpinner open={loading} />
        </Dialog>
    )
}

export default SponsorUpsertModal