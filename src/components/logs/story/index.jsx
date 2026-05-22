import { Card, CardContent, CardHeader, CardActions, Grid, Pagination, Button } from "@mui/material"
import useStoryLogs from "./useStoryLogs"
import Filter from "src/components/common/filter/Filter";
import RepublicSpinner from "src/components/common/spinner";
import { Icon } from "@iconify/react";
import StoryBody from "./StoryBody";

const StoryLogs = () => {

    // ** Custom hooks
    const { loading, message, storyLogTranslation, storyLogsResponse, searchValue, setSearchValue, setPage } = useStoryLogs()

    return (
        <>
            <Card>
                <CardHeader title={storyLogTranslation?.title} />
                <CardContent>

                    <Grid container>
                        <Grid item xs={12}>
                            <Filter
                                searchValue={searchValue}
                                setSearchValue={setSearchValue}
                                filter={{
                                    storyType: { visibility: false },
                                    dateRange: { visibility: false },
                                    user: { visibility: false },
                                    category: { visibility: false },
                                    createdBy: { visibility: false },
                                    deviceType: { visibility: false },
                                    statusCode: { visibility: false },
                                    dateTimeRange: { visibility: false },
                                }}
                                properties={{
                                }}
                            />
                        </Grid>

                        {
                            !searchValue || ((storyLogsResponse?.data?.length ?? 0) < 1) ?
                                <Grid item xs={12} style={{
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    fontSize: 20,
                                    fontWeight: 700,
                                    height: '60vh',
                                    gap: 5
                                }}>
                                    {loading && <Icon fontSize={30} icon={'line-md:loading-twotone-loop'} />}{message}
                                </Grid> :

                                <>
                                    {
                                        storyLogsResponse?.data?.map((eachStory, index) => {

                                            return <Grid key={index} item xs={12} sx={{ my: 3, border: 2 }}>
                                                <StoryBody storyInfo={eachStory} />
                                            </Grid>
                                        })
                                    }


                                    <Grid item xs={12}>
                                        <CardActions style={{ justifyContent: 'flex-end' }}>
                                            <Pagination
                                                defaultPage={1}
                                                siblingCount={1}
                                                count={storyLogsResponse?.totalPages}
                                                onChange={(_, page) => {
                                                    setPage(page - 1)
                                                }} />
                                        </CardActions>
                                    </Grid>
                                </>
                        }
                    </Grid>
                </CardContent>

            </Card>
            <RepublicSpinner open={loading} />
        </>
    )
}

export default StoryLogs