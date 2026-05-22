import { Card, CardContent, CardHeader, Grid, Stack } from "@mui/material"

const AdCard = (props) => {

    const { sectionInfo } = props

    const AdBlock = ({ title, id, size, slot }) => {
        return <Card>
            <CardHeader title={title} />
            <CardContent>
                <Grid container>
                    <Grid item xs={2} fontWeight={600}>Id: </Grid>
                    <Grid item xs={10}>{id}</Grid>
                    <Grid item xs={2} fontWeight={600}>Size: </Grid>
                    <Grid item xs={10}>{size}</Grid>
                    <Grid item xs={2} fontWeight={600}>Slot: </Grid>
                    <Grid item xs={10}>{slot}</Grid>
                </Grid>
            </CardContent>
        </Card>
    }

    return (
        <Stack width={"100%"}>
            {sectionInfo?.webAds?.webAdId?.length > 0 && <AdBlock title={'Web Ad Details'} id={sectionInfo?.webAds?.webAdId} size={sectionInfo?.webAds?.webAdSize} slot={sectionInfo?.webAds?.webAdSlot} />}
            {sectionInfo?.appAds?.appAdId?.length > 0 && <AdBlock title={'App Ad Details'} id={sectionInfo?.appAds?.appAdId} size={sectionInfo?.appAds?.appAdSize} slot={sectionInfo?.appAds?.appAdSlot} />}
            {sectionInfo?.mAds?.mAdId?.length > 0 && <AdBlock title={'M-Web Ad Details'} id={sectionInfo?.mAds?.mAdId} size={sectionInfo?.mAds?.mAdSize} slot={sectionInfo?.mAds?.mAdSlot} />}
        </Stack>
    )
}

export default AdCard