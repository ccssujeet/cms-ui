import {
    TextField,
    Button,
    FormControl,
    InputLabel,
    Switch,
    FormHelperText,
    Grid,
    CardContent,
    DialogTitle,
    IconButton,
    DialogContent,
    Dialog,
    Select,
    MenuItem,
    DialogActions
} from '@mui/material'
import { useForm } from "react-hook-form"
import Icon from '../../../@core/components/icon'
import RMultilineTextField from 'src/components/common/input/RMultilineTextField'
import { CREATE_PAGE_SECTION } from 'src/services/http/EndPoints'
import { de } from 'date-fns/locale'
import { WIDGET_TYPE } from 'src/utils/Constants'
import { postApiCall } from 'src/services/http/HttpClient'












const CopySection = props => {

    const { mode, handleModalClose, pageDetails, getPageDetails, type } = props

    const defaultValues = {
        section: '',
    }



    const resetValuesAndRefreshList = () => {
        reset(defaultValues)
        getPageDetails()
        handleModalClose()
    }

    // ** Hooks
    const {
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
        watch,
        getValues
    } = useForm({ defaultValues, mode: 'onChange' })

    function generateRequestBody(formData) {
        formData = JSON.parse(formData.section)
        
        // Modify the formData as per the API request
        formData.groupPin = formData?.groupPin?.map((eachGroup) => {
            if (eachGroup.widgetType == WIDGET_TYPE.PIN_STORIES.type) {
                eachGroup.pinStories = []
            }
            delete eachGroup._id
            delete eachGroup.id
            delete eachGroup?.sectionUnicode
            delete eachGroup?.sectionId
            delete eachGroup?.groupId

            return eachGroup
        })
        delete formData._id
        delete formData.id
        delete formData?.sectionUnicode
        delete formData?.sectionId
        delete formData?.groupId

        formData.widgetType = formData.widgetType.type

        return {
            ...formData,
        }
    }

    function onSubmit(formData) {

        // Api Call for Adding  section
        const responseHandler = {
            onResponseSuccess(response) {
                handleClose()
                getTamplateList()
            }
        }

        if (type === 'PAGE') {
            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, null), generateRequestBody(formData), responseHandler)
        } else {
            postApiCall(CREATE_PAGE_SECTION(pageDetails?._id, null, 'template'), generateRequestBody(formData), responseHandler)
        }

    }

    return (<>
        <Dialog open={mode} maxWidth='lg' fullWidth onClose={() => { reset(defaultValues) }}>
            <DialogTitle>
                Section Data :
                <IconButton
                    size='small'
                    onClick={() => {
                        reset(defaultValues)
                        resetValuesAndRefreshList()
                    }}
                    sx={{ position: 'absolute', right: '1rem', top: '1rem' }}
                >
                    <Icon icon='mdi:close' />
                </IconButton>
            </DialogTitle>
            <DialogContent>
                <CardContent>
                    <form noValidate>
                        <Grid container >
                            <Grid item xs={12} sm={12}>
                                <Grid item xs={12} sm={12}>
                                    <RMultilineTextField
                                        name='section'
                                        label='section'
                                        control={control}
                                        rules={{ required: 'Section is required' }}
                                        errors={errors}
                                        rows={40}
                                    />
                                </Grid>
                            </Grid>
                        </Grid>
                    </form>
                </CardContent>
            </DialogContent>



            <DialogActions>
                <Button
                    variant='contained'
                    color='primary'
                    onClick={() => {
                        handleSubmit(onSubmit)().then(() => {
                            resetValuesAndRefreshList()
                        })
                    }}
                >
                    Add Section
                </Button>
            </DialogActions>

        </Dialog>
    </>)
}



export default CopySection