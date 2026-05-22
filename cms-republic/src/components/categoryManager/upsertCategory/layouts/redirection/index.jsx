import { Autocomplete, Card, CardContent, CardHeader, FormControl, FormHelperText, Grid, TextField, Typography } from "@mui/material"
import { HEADING_STYLE } from "src/utils/Constants"
import { formField } from "../../Constants"
import { Controller } from "react-hook-form"

const Redirection = (props) => {
    const { formFieldsTranslation, sectionTranslation, control, errors, statusCodeList } = props

    return (
        <Card>
            <CardHeader title={<Typography sx={HEADING_STYLE}>{sectionTranslation?.redirection}</Typography>}></CardHeader>
            <CardContent>
                <Grid container spacing={5}>
                    <Grid item xs={12} sm={8}>
                        <FormControl fullWidth>
                            <Controller
                                name={formField.redirect_url.name}
                                control={control}
                                rules={formField.redirect_url.rules}
                                render={({ field: { value, onChange } }) => (
                                    <TextField
                                        value={value}
                                        label={formFieldsTranslation?.redirectUrl}
                                        onChange={onChange}
                                        error={Boolean(errors[formField.redirect_url.name])}
                                    />
                                )}
                            />
                            {errors[formField.redirect_url.name] && (
                                <FormHelperText sx={{ color: 'error.main' }}>
                                    {errors[formField.redirect_url.name].message}
                                </FormHelperText>
                            )}
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth>
                            <Controller
                                name={formField.status_code.name}
                                control={control}
                                rules={{ required: formField.status_code.rules.required }}
                                render={({ field: { value, onChange } }) => (
                                    <FormControl fullWidth>
                                        <Autocomplete
                                            value={value || null}
                                            options={statusCodeList?.map(eachCode => eachCode?.value)}
                                            getOptionLabel={(code) => statusCodeList?.find(eachCode => eachCode?.value == code)?.label}
                                            onChange={(_, code) => {
                                                onChange(code);
                                            }}
                                            renderInput={(params) => <TextField {...params} label="Select HTTP Status" variant="outlined" />}
                                        />
                                    </FormControl>
                                )}
                            />
                            {errors.statusCode && (
                                <FormHelperText sx={{ color: 'error.main' }}>{errors.statusCode.message}</FormHelperText>
                            )}
                        </FormControl>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    )
}

export default Redirection