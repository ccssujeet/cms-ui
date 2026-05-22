import { Autocomplete, FormControl, Grid, TextField, Typography } from "@mui/material";
import { RepublicDialog } from "src/components/common/republicDialog";
import { STORY_ACTION } from "src/components/writingStory/utils";

const RedirectModal = (props) => {

    // ** Props
    const {
        selectedStoryForUnpublish,
        redirectUrl,
        redirectUrlErrorMsg,
        performUnpublishStory,
        statusCodeList,
        selectedStatusCode,
        setSelectedStatusCode,
        resetUnpublishModalStates,
        handleRedirectUrlChange
    } = props;

    return (
        <RepublicDialog
            title={'Redirect Story'}
            open={selectedStoryForUnpublish}
            positiveLabel='Add Redirection'
            handlePositive={() => {
                performUnpublishStory(selectedStoryForUnpublish)
            }}
            positiveProperties={{ disabled: (redirectUrl === "remove" ? false : (!redirectUrl || redirectUrlErrorMsg)) || !selectedStatusCode }
            }
            handleNegative={() => {
                resetUnpublishModalStates()
            }}
            handleClose={() => {
                resetUnpublishModalStates()
            }}
            description={
                <Grid container spacing={5} pt={1}>
                    <Grid item xs={12}>
                        <Typography>
                            {STORY_ACTION.REDIRECTION.dialogMessage}
                        </Typography>
                    </Grid>
                    <Grid item xs={8}>
                        <FormControl fullWidth>
                            <TextField
                                required
                                value={redirectUrl}
                                label={'Redirect URL (Complete URL with https)'}
                                onChange={handleRedirectUrlChange}
                                error={!!redirectUrlErrorMsg}
                                helperText={redirectUrlErrorMsg}
                            />
                        </FormControl>
                    </Grid>
                    <Grid item xs={4}>
                        <Autocomplete
                            value={selectedStatusCode || null}
                            options={statusCodeList?.map(eachCode => eachCode?.value)}
                            getOptionLabel={(code) => statusCodeList?.find(eachCode => eachCode?.value == code)?.label}
                            onChange={(_, code) => {
                                setSelectedStatusCode(code);
                            }}
                            renderInput={(params) => <TextField required {...params} label="Select HTTP Status" variant="outlined" />}
                        />
                    </Grid>
                </Grid>
            }
        />
    )
}

export default RedirectModal