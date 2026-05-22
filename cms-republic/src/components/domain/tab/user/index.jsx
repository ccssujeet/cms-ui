import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  FormHelperText,
  Grid,
  Typography,
  styled
} from '@mui/material'
import React, { useEffect, useState } from 'react'
import RepublicSpinner from 'src/components/common/spinner'
import { MODULE } from 'src/translations/constants'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../../utils/Constants'
import { useTranslation } from 'react-i18next'
import RTextField from 'src/components/common/input/RTextField'
import RMultilineTextField from 'src/components/common/input/RMultilineTextField'
import { Controller, useForm } from 'react-hook-form'
import { ACCOUNT_TYPE, USER_ROLE } from 'src/utils/Constants'
import RSelectField from 'src/components/common/input/RSelectField'
import { getFullImageUrl } from 'src/utils'
import { MediaModal, MediaModalModeType } from 'src/components/writingStory/media/mediaModal'
import RImageUpload from 'src/components/common/input/RImageUpload'
import { CREATE_USERS, UPSERT_DOMAIN } from 'src/services/http/EndPoints'
import { permissionsList } from 'src/helper/constant'

const UserTab = props => {
  // ** Props

  const { domainTranslate, domainFormDetails, setUserDetails, userDetails, setPage, createOrUpdateDomain } = props

  const actionsTranslation = domainTranslate?.[MODULE.domain]?.action
  const sectionTranslation = domainTranslate?.[MODULE.domain]?.upsert?.section

  const [loading, setLoading] = useState(false)

  const fullPermissionList = () => {
    const convertedModules = []
    let modules = permissionsList
    for (const key in modules) {
      if (modules.hasOwnProperty(key)) {

        let moduleSection = modules[key]

        if (moduleSection.visibility) {
          convertedModules.push({
            resource: moduleSection.key,
            actions: ['read']
          })
        }
      }
    }

    return convertedModules
  }

  // ** Variables
  const defaultValues = {
    firstName: '',
    lastName: '',
    email: '',
    description: '',
    accessType: 'ADMIN',
    accountType: 'ADMIN',
    domain: [domainFormDetails?.language],
    status: 'ACTIVE',
    designation: '',
    permissions: fullPermissionList(),
    profilePicture: '',
    type: 'ADMIN'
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

  const createOrupdateUserDetailsAndContinue = formData => {

    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        setLoading(false)
        setPage(DOMAINE_CREATION_STEP.FIFTY)
      },
      onResponseFailed(errors) {
        if (errors) {
          let errorsInfo = Object.entries(errors)?.map((error, index) => {

            const [name, message] = error

            return {
              type: 'manual',
              name: name,
              message: message
            }
          })
          errorsInfo.forEach(({ name, type, message }) => {
            setError(name, { type, message })
          })
        }

        setLoading(false)
      },
      onResponseError(response) {
        setLoading(false)
      }
    }
    const requestBody = formData
    createOrUpdateDomain({
      endpoint: CREATE_USERS,
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading,
      customSaveMode: SAVE_MODE.CREATE
    })
  }

  const nextPage = formData => {
    createOrupdateUserDetailsAndContinue(formData)
  }

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: '10px' }}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.user}
                  </Typography>
                }
              />
              <CardContent>
                <form>
                  <Grid container spacing={5}>
                    {/* <Grid item xs={12} sm={12}>
                      <RImageUpload
                        setValue={setValue}
                        name={'profilePicture'}
                        label={'Profile Picture'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'profilePicture is required' }}
                      />
                    </Grid> */}

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={'firstName'}
                        label={'First Name'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'firstName is required' }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={'lastName'}
                        label={'Last Name'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'lastName is required' }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={'email'}
                        label={'Email'}
                        type='email'
                        control={control}
                        errors={errors}
                        rules={{ required: 'Email is required' }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <RSelectField
                        name='accessType'
                        label='Access Type'
                        control={control}
                        rules={{ required: 'Access Type is required' }}
                        error={!!errors.accessType}
                        errorMessage={errors.accessType?.message}
                        options={Object.values(USER_ROLE).map(item => ({ value: item.key, label: item.display }))}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RSelectField
                        name='status'
                        label='Status'
                        control={control}
                        rules={{ required: 'Status is required' }}
                        error={!!errors.status}
                        errorMessage={errors.status?.message}
                        options={['ACTIVE', 'INACTIVE'].map(item => ({ value: item, label: item }))}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={'designation'}
                        label={'Designation'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'Designation is required' }}
                      />
                    </Grid>

                    <Grid item xs={12} sm={12}>
                      <RMultilineTextField
                        name='description'
                        label='Bio'
                        control={control}
                        rules={{ required: 'Description is required' }}
                        errors={errors}
                        maxLength={250}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RSelectField
                        name='type'
                        label='Account Type'
                        control={control}
                        rules={{ required: 'Access Type is required' }}
                        error={!!errors.type}
                        errorMessage={errors.type?.message}
                        options={Object.values(ACCOUNT_TYPE).map(item => ({ value: item.value, label: item.display }))}
                      />
                    </Grid>

                    {/* Actions */}
                    <Grid item xs={12} alignItems='flex-end'>
                      <Grid container spacing={5} direction='row' justifyContent='flex-end' alignItems='flex-end'>
                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            type='button'
                            color='info'
                            variant='contained'
                            onClick={() => {
                              setPage(DOMAINE_CREATION_STEP.THRID)
                            }}
                          >
                            {actionsTranslation?.previous}
                          </Button>
                        </Grid>

                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            type='button'
                            color='primary'
                            variant='contained'
                            disabled={domainFormDetails?.processComplete}
                            onClick={() => {
                              handleSubmit(nextPage)()
                            }}
                          >
                            {actionsTranslation?.next}
                          </Button>
                        </Grid>

                        <Grid item xs={2}>
                          <Button
                            fullWidth
                            type='button'
                            color='success'
                            variant='contained'
                            onClick={() => {
                              setPage(DOMAINE_CREATION_STEP.FIFTY)
                            }}
                          >
                            {actionsTranslation?.skip}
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
      </Grid>
      <RepublicSpinner open={loading} />
    </>
  )
}

export default UserTab
