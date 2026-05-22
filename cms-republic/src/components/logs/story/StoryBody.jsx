import { Button, Card, CardContent, Grid } from "@mui/material";
import { useState } from "react";
import { getFormatedDate } from "src/utils/Date";

const StoryBody = (props) => {

    // ** Props
    const { storyInfo } = props

    const [copyBodyBttnText, setCopyBodyBttnText] = useState('Copy Body Source');

    const copyBody = (text) => {

        navigator.clipboard
            .writeText(text)
            .then(() => {
                setCopyBodyBttnText("Copied");
                setTimeout(() => {
                    setCopyBodyBttnText("Copy Body Source");
                }, 3000);
            })
            .catch((err) => {
                console.log(err.message);
            });
    };

    const storyMetaData = [{
        name: 'Complete Slug',
        value: storyInfo?.document?.completeSlug
    },
    {
        name: 'Updated At',
        value: `${getFormatedDate(storyInfo?.updatedAt)} / ${storyInfo?.document?.updatedBy?.firstName} ${storyInfo?.document?.updatedBy?.lastName}`
    }]


    return (
        <Card>
            <CardContent sx={{ height: '100%', maxHeight: '50vh', overflow: 'auto' }}>
                {
                    <Grid container>
                        {
                            storyMetaData.map((eachItem, index) => {

                                return <>
                                    <Grid item xs={12} md={2} sx={{ fontWeight: 700 }}>
                                        {eachItem?.name} -
                                    </Grid>
                                    <Grid item xs={12} md={8} sx={{ fontWeight: 600 }}>
                                        <label>{eachItem?.value}</label>
                                    </Grid>
                                    {
                                        index === 0 &&
                                        <Grid item xs={12} md={2} sx={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'flex-end'
                                        }}>
                                            <Button variant="contained" color={copyBodyBttnText === 'Copied' ? 'success' : 'secondary'} onClick={() => copyBody((storyInfo?.document?.description))}>{copyBodyBttnText}</Button>
                                        </Grid>
                                    }
                                </>
                            })
                        }
                        <Grid item xs={12}>
                            <hr />

                        </Grid>
                        {
                            storyInfo?.document?.description ?
                                <Grid item xs={12}>
                                    <div dangerouslySetInnerHTML={{ __html: storyInfo?.document?.description }} style={{
                                        height: '100%'
                                    }}></div>
                                </Grid> :
                                <label style={{ color: 'red', fontWeight: 700 }}>** Oops! Story Body Log Missing **</label>
                        }
                    </Grid>
                }
            </CardContent>
        </Card>
    )
}

export default StoryBody
