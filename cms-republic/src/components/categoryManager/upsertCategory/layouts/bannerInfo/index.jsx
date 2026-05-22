import {
    Card,
    CardContent,
    Grid,
    FormControl,
    FormHelperText,
    Button,
    CardHeader,
    Typography,
    TextField,
} from '@mui/material'
import { Controller } from 'react-hook-form'
import { formField } from '../../Constants'
import { generateSlug, getFullImageUrl } from 'src/utils'
import { MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import { Icon } from '@iconify/react'
import { HEADING_STYLE, SAVE_MODE } from 'src/utils/Constants'

const BannerInfo = props => {
    const {
        formFieldsTranslation,

        control,
        errors,
        watch,
        setValue,

        setMediaModalType,

        setActiveImage,
        sectionTranslation,
    } = props

    return (
        <Card>
            <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.bannerInfo}</Typography>} />

            <CardContent>
                <Grid container spacing={5}>
                    <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            sx={{ borderRadius: '7px' }}
                            component='label'
                            color='primary'
                            variant='outlined'
                            onClick={() => {
                                setActiveImage(formField.image.name)
                                setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                        >
                            {formFieldsTranslation?.uploadTitleImage}
                        </Button>
                    </Grid>

                    <Grid item xs={3}>
                        {
                            formField.image.visibility && watch(formField.image.name)?.filePath?.length > 0 && (
                                <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                                    <Controller
                                        name={formField.image.name}
                                        control={control}
                                        rules={formField.image.rules}
                                        render={({ field }) => (
                                            <div style={{ position: "relative" }}>
                                                <Icon
                                                    icon={"mingcute:close-circle-fill"}
                                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                                    onClick={() => {
                                                        setValue(formField.image.name, null)
                                                    }}
                                                />
                                                <img
                                                    src={getFullImageUrl(watch(formField.image.name)?.filePath)}
                                                    alt='Title_image'
                                                    style={{ width: '50%', height: 'auto' }}
                                                />

                                            </div>
                                        )}
                                    />
                                    {errors[formField.image.name] && (
                                        <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[formField.image.name].message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )
                        }
                    </Grid>

                    <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            sx={{ borderRadius: '7px' }}
                            component='label'
                            color='primary'
                            variant='outlined'
                            onClick={() => {
                                setActiveImage(formField.bannerImage.name)
                                setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                        >
                            {formFieldsTranslation?.uploadBannerImage}
                        </Button>
                    </Grid>
                    <Grid item xs={3}>
                        {
                            formField.bannerImage.visibility && watch(formField.bannerImage.name)?.filePath?.length > 0 && (
                                <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                                    <Controller
                                        name={formField.bannerImage.name}
                                        control={control}
                                        rules={formField.bannerImage.rules}
                                        render={({ field: { value } }) => (
                                            <div style={{ position: "relative" }}>
                                                <Icon
                                                    icon={"mingcute:close-circle-fill"}
                                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                                    onClick={() => {
                                                        setValue(formField.bannerImage.name, null)
                                                    }}
                                                />
                                                <img
                                                    src={getFullImageUrl(watch(formField.bannerImage.name)?.filePath)}
                                                    alt='Banner_image'
                                                    style={{ width: '50%', height: 'auto' }}
                                                />
                                            </div>
                                        )}
                                    />
                                    {errors[formField.bannerImage.name] && (
                                        <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[formField?.bannerImage?.name]?.message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )
                        }
                    </Grid>

                    <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            sx={{ borderRadius: '7px' }}
                            component='label'
                            color='primary'
                            variant='outlined'
                            onClick={() => {
                                setActiveImage(formField.mobileBannerImage.name)
                                setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                        >
                            {formFieldsTranslation?.uploadMobileBannerImage}
                        </Button>
                    </Grid>
                    <Grid item xs={3}>
                        {
                            formField.mobileBannerImage.visibility && watch(formField.mobileBannerImage?.name)?.filePath?.length > 0 && (
                                <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                                    <Controller
                                        name={formField.mobileBannerImage.name}
                                        control={control}
                                        rules={formField.mobileBannerImage.rules}
                                        render={({ field }) => (
                                            <div style={{ position: "relative" }}>
                                                <Icon
                                                    icon={"mingcute:close-circle-fill"}
                                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                                    onClick={() => {
                                                        setValue(formField.mobileBannerImage.name, null)
                                                    }}
                                                />
                                                <img
                                                    src={getFullImageUrl(watch(formField.mobileBannerImage.name)?.filePath)}
                                                    alt='Title_image'
                                                    style={{ width: '50%', height: 'auto' }}
                                                />
                                            </div>
                                        )}
                                    />
                                    {errors[formField.mobileBannerImage.name] && (
                                        <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[formField.mobileBannerImage.name].message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )
                        }
                    </Grid>

                    <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            sx={{ borderRadius: '7px' }}
                            component='label'
                            color='primary'
                            variant='outlined'
                            onClick={() => {
                                setActiveImage(formField.titleImage.name)
                                setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                        >
                            {formFieldsTranslation?.uploadMobileTitleImage}
                        </Button>
                    </Grid>
                    <Grid item xs={3}>
                        {
                            formField.titleImage.visibility && watch(formField.titleImage.name)?.filePath?.length > 0 && (
                                <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                                    <Controller
                                        name={formField.titleImage.name}
                                        control={control}
                                        rules={formField.titleImage.rules}
                                        render={({ field }) => (
                                            <div style={{ position: "relative" }}>
                                                <Icon
                                                    icon={"mingcute:close-circle-fill"}
                                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                                    onClick={() => {
                                                        setValue(formField.titleImage.name, null)
                                                    }}
                                                />
                                                <img
                                                    src={getFullImageUrl(watch(formField.titleImage.name)?.filePath)}
                                                    alt='Title_image'
                                                    style={{ width: '50%', height: 'auto' }}
                                                />
                                            </div>
                                        )}
                                    />
                                    {errors[formField.titleImage.name] && (
                                        <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[formField.titleImage.name].message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )
                        }
                    </Grid>

                {/* Add appBannerImage */}
                <Grid item xs={12} sm={3}>
                        <Button
                            fullWidth
                            sx={{ borderRadius: '7px' }}
                            component='label'
                            color='primary'
                            variant='outlined'
                            onClick={() => {
                                setActiveImage(formField.appBannerImage.name)
                                setMediaModalType(MediaModalModeType.IMAGE)
                            }}
                        >
                            {formFieldsTranslation?.uploadAppBannerImage}
                        </Button>
                    </Grid>
                    
                    <Grid item xs={3}>
                        {
                            formField.appBannerImage.visibility && watch(formField.appBannerImage.name)?.filePath?.length > 0 && (
                                <FormControl fullWidth sx={{ display: 'flex', flexWrap: 'nowrap', justifyContent: 'space-between' }}>
                                    <Controller
                                        name={formField.appBannerImage.name}
                                        control={control}
                                        rules={formField.appBannerImage.rules}
                                        render={({ field }) => (
                                            <div style={{ position: "relative" }}>
                                                <Icon
                                                    icon={"mingcute:close-circle-fill"}
                                                    style={{ position: "absolute", top: "-10px", right: "-10px", color: "red", fontSize: "30px ", cursor: "pointer" }}
                                                    onClick={() => {
                                                        setValue(formField.appBannerImage.name, null)
                                                    }}
                                                />
                                                <img
                                                    src={getFullImageUrl(watch(formField.appBannerImage.name)?.filePath)}
                                                    alt='app_banner_image'
                                                    style={{ width: '50%', height: 'auto' }}
                                                />
                                            </div>
                                        )}
                                    />
                                    {errors[formField.appBannerImage.name] && (
                                        <FormHelperText sx={{ color: 'error.main' }}>
                                            {errors[formField.appBannerImage.name].message}
                                        </FormHelperText>
                                    )}
                                </FormControl>
                            )
                        }
                    </Grid>
                        

                    <Grid item xs={12}>
                        <FormControl fullWidth>
                            <Controller
                                name={formField.bannerRedirectUrl.name}
                                control={control}
                                rules={formField.bannerRedirectUrl.rules}
                                render={({ field: { value, onChange } }) => (
                                    <TextField
                                        value={value}
                                        label={formFieldsTranslation?.bannerRedirectUrl}
                                        onChange={onChange}
                                        error={Boolean(errors[formField.bannerRedirectUrl.name])}
                                    />
                                )}
                            />
                            {errors?.[formField?.bannerRedirectUrl?.name] && (
                                <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors[formField.bannerRedirectUrl.name].message}
                                </FormHelperText>
                            )}
                        </FormControl>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default BannerInfo
