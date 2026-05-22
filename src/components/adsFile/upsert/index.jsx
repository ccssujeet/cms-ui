import {
    Button,
    Card,
    CardContent,
    CardHeader,
    Checkbox,
    FormControl,
    FormControlLabel,
    FormHelperText,
    Grid,
    TextField,
    Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'

import { HEADING_STYLE, SAVE_MODE } from 'src/utils/Constants'


import useUpsertAdsFile from './useUpsertAdsFile';
import RepublicSpinner from 'src/components/common/spinner';
import RTextField from 'src/components/common/input/RTextField';
import { formFields } from './Constants';
import RMultilineTextField from 'src/components/common/input/RMultilineTextField';


const UpsertAdsFile = props => {
    const { mode } = props

    const isCreateMode = mode === SAVE_MODE.CREATE

    const { control, errors, translation, loading, resetValues, handleSubmit, handleSaveAdsFile } = useUpsertAdsFile(props)


    return (
        <Card style={{ height: '100%' }}>
            <CardHeader title={translation.upsert[mode?.key].title} />
            <CardContent >

                <form noValidate onSubmit={handleSubmit(handleSaveAdsFile)} >
                    <Grid container spacing={10}>
                        <Grid item xs={12} sm={6}>
                            <RTextField
                                name={formFields.name.name}
                                label={formFields.name.display}
                                control={control}
                                errors={errors}
                                rules={formFields.name.rules}
                                disabled={!isCreateMode}
                            />
                        </Grid>
                        <Grid item xs={12} sm={12}>
                            <RMultilineTextField
                                name={formFields.content.name}
                                label={formFields.content.display}
                                control={control}
                                rules={formFields.content.rules}
                                errors={errors}
                                rows={30}
                            />
                        </Grid>

                        {/* Actions */}
                        <Grid item xs={12} alignItems='flex-end'>
                            <Grid container spacing={5} direction='row' justifyContent='flex-end' alignItems='flex-end'>'
                                {isCreateMode && (
                                    <Grid item xs={2}>
                                        <Button
                                            fullWidth
                                            type='reset'
                                            onClick={() => {
                                                resetValues()
                                            }}
                                            variant='outlined'
                                        >
                                            {translation.action?.reset}
                                        </Button>
                                    </Grid>
                                )}
                                <Grid item xs={2}>
                                    <Button fullWidth disabled={loading} type='submit' variant='contained'>
                                        {translation.action[mode?.key]}
                                    </Button>
                                </Grid>
                            </Grid>
                        </Grid>

                    </Grid>
                </form>

            </CardContent>
            <RepublicSpinner open={loading} />
        </Card>
    )
}

export default UpsertAdsFile
