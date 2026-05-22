import { Icon } from "@iconify/react";
import { Button, Card, CardActionArea, CardContent, CardHeader, CardMedia, Checkbox, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, FormControlLabel, FormGroup, Grid, IconButton, Typography } from "@mui/material";
import { MODULE } from "src/translations/constants";
import { useTranslation } from "src/translations/useTranslate";
import { getDomainFromUrl } from "src/utils";
import { REPUBLIC_LOGO_PATH, SOCIAL_SHARING_PLATFORM } from "src/utils/Constants";

const PreviewDialog = (props) => {

    // ** Props
    const {
        open,
        onClose,
        title,
        description,
        previewData,
        positiveLabel,
        positiveProperties,
        onPositive,
        negativeLabel,
        onNegative,
        neutralLabel,
        onNeutral
    } = props

    // ** Hooks
    const storyWritingTranslation = useTranslation(MODULE.storyWriting)

    // ** Variables
    const sectionTranslation = storyWritingTranslation?.section

    return (
        <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
            <DialogTitle>
                {title}
                <IconButton
                    size="small"
                    onClick={onClose}
                    sx={{ position: "absolute", right: "1rem", top: "1rem" }}
                >
                    <Icon icon="mdi:close" />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                {description && <DialogContentText sx={{ mb: 2 }}>{description}</DialogContentText>}
                <div>
                    <h2 style={{ display: 'flex', gap: 8, marginTop: '0px' }}>
                        <span>{sectionTranslation?.socialSharing?.title}</span>
                        <img
                            alt='logo'
                            width={30}
                            style={{ aspectRatio: '16/9' }}
                            src={REPUBLIC_LOGO_PATH}
                        />
                    </h2>
                    <p>
                        See how your website will look on social media platforms. This live preview ensures your metadata aligns with your content and branding.
                    </p>
                    <h3>PREVIEW</h3>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                        <Card sx={{ width: '90%', minWidth: 345, border: '1px solid #dadde1' }}>
                            <CardActionArea>
                                {previewData?.images.map((img, index) => (
                                    <CardMedia
                                        key={index}
                                        component="img"
                                        image={img}
                                        alt="Preview Image"
                                    />
                                ))}
                                <CardContent sx={{ backgroundColor: '#f2f3f5', px: '12px', py: '10px', border: '1px solid #dadde1' }}>
                                    <Typography gutterBottom variant="body2" sx={{ color: '#606770', mb: '0px' }}>
                                        {getDomainFromUrl(previewData?.siteUrl)?.toUpperCase()}
                                    </Typography>

                                    <Typography gutterBottom variant="h6" component="div" sx={{
                                        mb: '2px',
                                        overflow: "hidden",
                                        whiteSpace: "nowrap",
                                        textOverflow: "ellipsis",
                                        color: '#1d2129'
                                    }}>
                                        {previewData?.title}
                                    </Typography>

                                    <Typography variant="subtitle2" sx={{
                                        color: "#60677",
                                        overflow: "hidden",
                                        whiteSpace: "nowrap",
                                        textOverflow: "ellipsis"
                                    }}>
                                        {previewData?.description}
                                    </Typography>
                                </CardContent>
                            </CardActionArea>
                        </Card>

                        <Card sx={{ width: '10%', minWidth: 100, border: '1px solid #dadde1' }}>
                            <CardContent>
                                <FormGroup>
                                    {previewData?.sharingPlatforms?.map((eachPlatform, index) => {
                                        const storyAlreadyShared = previewData?.socialSharing?.[eachPlatform?.key]?.identification?.length > 0

                                        return (
                                            <Grid key={index} container>
                                                <Grid item xs={12} key={index}>
                                                    <FormControlLabel
                                                        control={
                                                            <Checkbox
                                                                color='info'
                                                                disabled={storyAlreadyShared}
                                                                checked={eachPlatform.checked}
                                                                onChange={event => {
                                                                    const updatedPlatform = {
                                                                        ...eachPlatform,
                                                                        checked: event.target.checked
                                                                    }

                                                                    if (previewData?.setSocialSharingPlatform) {

                                                                        previewData?.setSocialSharingPlatform({
                                                                            ...previewData?.socialSharingPlatform,
                                                                            [eachPlatform.value]: updatedPlatform
                                                                        })
                                                                    }
                                                                }}
                                                            />
                                                        }
                                                        label={
                                                            <Typography sx={eachPlatform?.checkboxStyle}>
                                                                {/* {eachPlatform?.display(sectionTranslation) ?? ''} */}
                                                                {eachPlatform?.icon ?? <></>}
                                                            </Typography>
                                                        }
                                                    />
                                                </Grid>
                                                {
                                                    storyAlreadyShared &&
                                                    <Grid item xs={12}>
                                                        <Typography variant="body2" sx={{ color: 'black', fontWeight: 'bold' }}>
                                                            SHARED
                                                        </Typography>
                                                    </Grid>
                                                }
                                            </Grid>
                                        )
                                    })}
                                </FormGroup>
                            </CardContent>
                        </Card>
                    </div>
                    <div>

                    </div>
                </div>
            </DialogContent>
            <DialogActions>
                {negativeLabel && (
                    <Button variant="outlined" onClick={onNegative}>
                        {negativeLabel}
                    </Button>
                )}
                {neutralLabel && <Button onClick={onNeutral}>{neutralLabel}</Button>}
                {positiveLabel && (
                    <Button disabled={positiveProperties?.disabled} variant="contained" onClick={onPositive}>
                        {positiveLabel}
                    </Button>
                )}
            </DialogActions>
        </Dialog>
    );
};

export default PreviewDialog;
