import { Icon } from "@iconify/react"
import { AppBar, Button, Card, CardContent, CardHeader, Dialog, DialogActions, DialogContent, DialogTitle, FormControl, FormHelperText, Grid, IconButton, Stack, Toolbar, Typography } from "@mui/material"
import { Transition } from "src/components/writingStory/utils"
import useUpsertPlayerModal from "./useUpsertPlayerModal"
import { HEADING_STYLE, SAVE_MODE, VAST_ADS_TYPE } from "src/utils/Constants"
import RTextField from "src/components/common/input/RTextField"
import RSelectField from "src/components/common/input/RSelectField"
import SwitchesCustomized from "src/components/common/switcher"
import { Controller } from "react-hook-form"

const UpsertPlayerModal = (props) => {

    // ** Props
    const { mode } = props

    // ** Custom Hooks
    const {
        createPlayer,
        updatePlayer,

        vastAds,
        addVastAd,
        removeVastAd,

        onValueChange,

        handleSubmit,
        control,
        errors,
        setValue,

        getAdsCount,

        onModalClose
    } = useUpsertPlayerModal(props)

    return (
        <Dialog fullScreen open={mode !== undefined} onClose={onModalClose} TransitionComponent={Transition}>
            <AppBar sx={{ position: 'relative' }}>
                <Toolbar>
                    <DialogTitle sx={{ color: 'white' }}>
                        {`${mode?.display} Player`}
                        <IconButton
                            size='small'
                            onClick={onModalClose}
                            sx={{ position: 'absolute', right: '1rem', top: '1rem', color: 'white' }}
                        >
                            <Icon icon='mdi:close' />
                        </IconButton>
                    </DialogTitle>
                </Toolbar>
            </AppBar>

            <DialogContent>
                <Grid container>
                    <Grid item xs={12}>
                        <Card>
                            <CardHeader
                                title={<Stack gap={2}>

                                    <Typography sx={HEADING_STYLE}>{`VastAds`}</Typography>
                                    <Typography variant="button">{`PreRoll - ${getAdsCount(VAST_ADS_TYPE.PRE_ROLL.value)}, MidRoll - ${getAdsCount(VAST_ADS_TYPE.MID_ROLL.value)}, PostRoll - ${getAdsCount(VAST_ADS_TYPE.POST_ROLL.value)}`}</Typography>

                                </Stack>
                                }
                            />
                            <CardContent>
                                <Stack direction={'column'} gap={5}>

                                    {vastAds?.map((eachItem, index) => {
                                        const countFromOne = index + 1
                                        
                                        return <Card key={index}>
                                            <CardContent>
                                                <Grid container spacing={5}>
                                                    <Grid item xs={11}>
                                                        <RTextField
                                                            name={`tagURL${countFromOne}`}
                                                            label={"Tag URL"}
                                                            control={control}
                                                            errors={errors}
                                                            value={eachItem?.tagURL}
                                                            onValueChange={event => {
                                                                onValueChange('tagURL', event?.target?.value, index)
                                                            }}
                                                            rules={{ required: 'Tag URL is required' }}
                                                        />
                                                    </Grid>
                                                    <Grid item xs={1} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                                                        <Icon
                                                            icon='mdi:close'
                                                            style={{ cursor: 'pointer' }}
                                                            onClick={() => {
                                                                removeVastAd(index)
                                                            }}
                                                            fontSize={20}
                                                        />
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        <RTextField
                                                            name={`timeOffset${countFromOne}`}
                                                            label={"Time Offset"}
                                                            control={control}
                                                            errors={errors}
                                                            value={eachItem?.timeOffset}
                                                            onValueChange={event => {
                                                                onValueChange('timeOffset', event?.target?.value, index)
                                                            }}
                                                            rules={{ required: 'Time Offset is required' }}

                                                        />
                                                    </Grid>
                                                    <Grid item xs={6}>
                                                        <RSelectField
                                                            name={`type${countFromOne}`}
                                                            label='Type'
                                                            control={control}
                                                            rules={{ required: 'Type is required' }}
                                                            error={errors?.[`type${countFromOne}`]}
                                                            errorMessage={errors?.[`type${countFromOne}`]?.message}
                                                            options={Object?.values(VAST_ADS_TYPE)?.map(eachType => ({ value: eachType?.value, label: eachType?.display }))}
                                                            value={eachItem?.type}
                                                            onValueChange={(event) => {
                                                                onValueChange("type", event?.target?.value, index)
                                                            }}
                                                        />
                                                    </Grid>
                                                </Grid>
                                            </CardContent>
                                        </Card>

                                    })}


                                    <Button
                                        variant="contained"
                                        color="error"
                                        style={{ width: 'fit-content' }}
                                        onClick={() => {
                                            addVastAd()
                                        }}
                                    >
                                        Add more
                                    </Button>
                                </Stack>
                            </CardContent>
                        </Card>
                    </Grid>
                    <Grid item xs={12}>
                        <Card>
                            <CardHeader
                                title={<Typography sx={HEADING_STYLE}>{'Controls'}</Typography>}
                            />
                            <CardContent>
                                <Grid container spacing={5}>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth>
                                            <Controller
                                                name={"isMute"}
                                                control={control}
                                                rules={{}}
                                                render={({ field: { value } }) => (
                                                    <SwitchesCustomized
                                                        label="Mute"
                                                        checked={value}
                                                        handleOnChange={checked => {
                                                            setValue("isMute", checked)
                                                        }}
                                                    />
                                                )}
                                            />
                                            {errors['isMute'] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{errors['isMute'].message || 'This field is required'}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth>
                                            <Controller
                                                name={"isAdsEnabled"}
                                                control={control}
                                                rules={{}}
                                                render={({ field: { value } }) => (
                                                    <SwitchesCustomized
                                                        label="Enable Ads"
                                                        checked={value}
                                                        handleOnChange={checked => {
                                                            setValue("isAdsEnabled", checked)
                                                        }}
                                                    />
                                                )}
                                            />
                                            {errors['isAdsEnabled'] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{errors['isAdsEnabled'].message || 'This field is required'}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    {/* <Grid item xs={6}>
                                        <FormControl fullWidth>
                                            <Controller
                                                name={"isAdsSkipped"}
                                                control={control}
                                                rules={{}}
                                                render={({ field: { value } }) => (
                                                    <SwitchesCustomized
                                                        label="Skip Ads"
                                                        checked={value}
                                                        handleOnChange={checked => {
                                                            setValue("isAdsSkipped", checked)
                                                        }}
                                                    />
                                                )}
                                            />
                                            {errors['isAdsSkipped'] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{errors['isAdsSkipped'].message || 'This field is required'}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid> */}
                                    <Grid item xs={6}>
                                        <FormControl fullWidth>
                                            <Controller
                                                name={"isAutoPlay"}
                                                control={control}
                                                rules={{}}
                                                render={({ field: { value } }) => (
                                                    <SwitchesCustomized
                                                        label="Auto Play"
                                                        checked={value}
                                                        handleOnChange={checked => {
                                                            setValue("isAutoPlay", checked)
                                                        }}
                                                    />
                                                )}
                                            />
                                            {errors['isAutoPlay'] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{errors['isAutoPlay'].message || 'This field is required'}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                    <Grid item xs={6}>
                                        <FormControl fullWidth>
                                            <Controller
                                                name={"pauseAds"}
                                                control={control}
                                                rules={{}}
                                                render={({ field: { value } }) => (
                                                    <SwitchesCustomized
                                                        label="Pause Ads"
                                                        checked={value}
                                                        handleOnChange={checked => {
                                                            setValue("pauseAds", checked)
                                                        }}
                                                    />
                                                )}
                                            />
                                            {errors['pauseAds'] && (
                                                <FormHelperText sx={{ color: 'error.main' }}>{errors['pauseAds'].message || 'This field is required'}</FormHelperText>
                                            )}
                                        </FormControl>
                                    </Grid>
                                </Grid>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>
            </DialogContent>

            <DialogActions>
                <Button variant='contained' onClick={() => {
                    if (mode === SAVE_MODE.CREATE) {
                        handleSubmit(createPlayer)()
                    } else if (mode === SAVE_MODE.UPDATE) {
                        handleSubmit(updatePlayer)()
                    }
                }}>
                    {mode?.display}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default UpsertPlayerModal