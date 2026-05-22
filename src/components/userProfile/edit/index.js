import { Button, Card, CardContent, CardHeader, Grid, TextField, Typography, FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import RMultilineTextField from 'src/components/common/input/RMultilineTextField'
import RTextField from 'src/components/common/input/RTextField'
import RepublicSpinner from 'src/components/common/spinner'
import { formField } from '../constants'
import { useAuth } from 'src/hooks/useAuth'
import { getApiCall, postApiCall } from 'src/services/http/HttpClient'
import { UPDATE_USER, USERS_APROVAL } from 'src/services/http/EndPoints'
import { successMsg } from 'src/helper/alert-message'

const UserProfileUpdate = () => {

    // --------- States ---------
    const [loading, setLoading] = useState(false)

    // ------- Get Current Log User -----
    const userId = useAuth()?.user.id

    // ** Variables
    const defaultValues = {
        firstName: '',
        lastName: '',
        description: '',
        designation: '',
        assignedTo: '',
        gender: 'Male',
        dob: '',
        facebook: '',
        twitter: '',
        linkedin: '',
        instagram: '',
        threads: '',
        pinterest: '',
        youtube: '',
        wikipedia: '',
    }

    // ** Hooks
    const {
        control,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
        watch,
        getValues,
        setError
    } = useForm({ defaultValues, mode: 'onChange' })

    // ** Functions

    const getUserProfile = async () => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setFormData(response.data)
            },
            onResponseFailed() {
                setLoading(false)
            },
            onResponseError() {
                setLoading(false)
            }
        }
        getApiCall(UPDATE_USER(userId), responseHandler)
    }

    const setFormData = (userData) => {
        setLoading(false);
        setValue(formField.firstName.name, userData?.firstName);
        setValue(formField.lastName.name, userData?.lastName);
        setValue(formField.designation.name, userData?.designation);
        setValue(formField.description.name, userData?.description);
        setValue(formField.gender.name, userData?.gender);
        setValue(
          formField.dob.name,
          userData?.dob ? new Date(userData.dob).toISOString().split("T")[0] : ""
        );
        setValue(formField.facebook.name, userData?.facebook);
        setValue(formField.twitter.name, userData?.twitter);
        setValue(formField.linkedin.name, userData?.linkedin);
        setValue(formField.instagram.name, userData?.instagram);
        setValue(formField.threads.name, userData?.threads);
        setValue(formField.pinterest.name, userData?.pinterest);
        setValue(formField.youtube.name, userData?.youtube);
        setValue(formField.wikipedia.name, userData?.wikipedia);
      };
      
    
    
    const submitRequest = async (formData) => {
        setLoading(true)

        const responseHandler = {
            onResponseSuccess(response) {
                setLoading(false)
                successMsg(`Request Submitted Successfully`)
            },
            onResponseFailed(response) {
                setLoading(false)
            },
            onResponseError(response) {
                setLoading(false)
            }
        }
        postApiCall(USERS_APROVAL(), formData, responseHandler)
    }

    useEffect(() => {
        getUserProfile();
    }, [])

    const onSubmitHandler = (formData) => {
        submitRequest(formData)
    }

    return (
        <>
            <Grid container spacing={5}>
                <Grid item xs={12}>
                    <Card sx={{ borderRadius: '10px' }}>
                        <CardHeader
                            title={
                                <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                                    User Profile
                                </Typography>
                            }
                        />
                        <CardContent>
                            <form>
                                <Grid container spacing={5}>
                                    {formField.firstName.visibility && (
                                        <Grid item xs={12} sm={6}>
                                            <RTextField
                                                name={formField.firstName.name}
                                                label={formField.firstName.display}
                                                control={control}
                                                errors={errors}
                                                rules={formField.firstName.rules}
                                            />
                                        </Grid>
                                    )}
                                    {formField.lastName.visibility && (
                                        <Grid item xs={12} sm={6}>
                                            <RTextField
                                                name={formField.lastName.name}
                                                label={formField.lastName.display}
                                                control={control}
                                                errors={errors}
                                                rules={formField.lastName.rules}
                                            />
                                        </Grid>
                                    )}
                                    {formField.designation.visibility && (
                                        <Grid item xs={12} sm={6}>
                                            <RTextField
                                                name={formField.designation.name}
                                                label={formField.designation.display}
                                                control={control}
                                                errors={errors}
                                                rules={formField.designation.rules}
                                            />
                                        </Grid>
                                    )}

                                    {formField.description.visibility && (
                                       <Grid item xs={6}>
                                       <Controller
                                         name="dob"
                                         control={control}
                                         rules={{
                                           required: 'Date of birth is required',
                                           validate: (value) => {
                                             const birthDate = new Date(value);
                                             const today = new Date();
                                     
                                             let age = today.getFullYear() - birthDate.getFullYear();
                                             const monthDifference = today.getMonth() - birthDate.getMonth();
                                     
                                             if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
                                               age--;
                                             }
                                     
                                             return age >= 18 || "You are not eligible for this!";
                                           },
                                         }}
                                         render={({ field, fieldState: { error } }) => (
                                           <TextField
                                             {...field}
                                             id="date"
                                             label="Date of Birth"
                                             type="date"
                                             sx={{ width: 220 }}
                                             InputLabelProps={{
                                               shrink: true,
                                             }}
                                             error={Boolean(error)}
                                             helperText={error ? error.message : ""}
                                           />
                                         )}
                                       />
                                     </Grid>
                                     
                                    )}

                                    {formField.description.visibility && (
                                        <Grid item xs={12} sm={12}>
                                            <RMultilineTextField
                                                name={formField.description.name}
                                                label={formField.description.display}
                                                control={control}
                                                rules={formField.description.rules}
                                                errors={errors}
                                                maxLength={250}
                                            />
                                        </Grid>
                                    )}

                                    {formField.gender.visibility && (
                                        <Grid item xs={12} sm={6}>
                                            <FormControl fullWidth required error={Boolean(errors.gender)}>
                                                <InputLabel>Gender</InputLabel>
                                                <Controller
                                                    name={formField.gender.name}
                                                    control={control}
                                                    defaultValue={'Male'}
                                                    rules={{ required: 'Please select gender' }}
                                                    render={({ field: { value, onChange } }) => (
                                                        <Select label="Gender" value={value} onChange={onChange}>
                                                            {['Male', 'Female', 'Other'].map((eachGender, index) => (
                                                                <MenuItem key={index} value={eachGender}>
                                                                    {eachGender}
                                                                </MenuItem>
                                                            ))}
                                                        </Select>
                                                    )}
                                                />
                                                {errors.gender && (
                                                    <FormHelperText sx={{ color: 'error.main' }}>
                                                        {errors.gender.message}
                                                    </FormHelperText>
                                                )}
                                            </FormControl>
                                        </Grid>
                                    )}

                                    {formField.facebook.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.facebook.name}
                                            label={formField.facebook.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.twitter.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.twitter.name}
                                            label={formField.twitter.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.linkedin.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.linkedin.name}
                                            label={formField.linkedin.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.instagram.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.instagram.name}
                                            label={formField.instagram.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.threads.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.threads.name}
                                            label={formField.threads.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.pinterest.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.pinterest.name}
                                            label={formField.pinterest.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {formField.youtube.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.youtube.name}
                                            label={formField.youtube.display}
                                            control={control}
                                            errors={errors}
                                            />
                                           
                                            
                                        </Grid>
                                    )}

                                    {formField.wikipedia.visibility && (
                                        <Grid item xs={6}>
                                            <RTextField
                                            name={formField.wikipedia.name}
                                            label={formField.wikipedia.display}
                                            control={control}
                                            errors={errors}
                                            />
                                        </Grid>
                                    )}

                                    {/* Actions */}
                                    <Grid item xs={12} alignItems='flex-end'>
                                        <Grid container spacing={5} direction='row' justifyContent='flex-end' alignItems='flex-end'>
                                            <Grid item xs={2}>
                                                <Button
                                                    fullWidth
                                                    type='button'
                                                    color='primary'
                                                    variant='contained'
                                                    onClick={() => {
                                                        handleSubmit(onSubmitHandler)()
                                                    }}
                                                >
                                                    Submit Approval Request
                                                </Button>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </Grid>
                            </form>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
            <RepublicSpinner open={loading} />
        </>
    )
}

export default UserProfileUpdate;
