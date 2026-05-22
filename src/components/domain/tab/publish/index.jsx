import React, { useState } from 'react'
import { Button, Card, CardContent, CardHeader, Grid, Typography } from '@mui/material'
import { DOMAINE_CREATION_STEP, DOMAIN_STEP, SAVE_MODE, domainFormField } from '../../utils/Constants'
import RTextField from 'src/components/common/input/RTextField'
import RepublicSpinner from 'src/components/common/spinner'
import { UPSERT_DOMAIN } from 'src/services/http/EndPoints'
import { useForm } from 'react-hook-form'
import RSelectField from 'src/components/common/input/RSelectField'
import toast from 'react-hot-toast'
import { successMsg, successMsgWithRedirect } from 'src/helper/alert-message'
import { useRouter } from 'next/router'
import { PATH } from 'src/router/Path'

const PublishTab = props => {
  const router = useRouter()

  const { setPage, domainFormDetails, createOrUpdateDomain } = props

  const domainTabConfig = domainFormField[DOMAIN_STEP.DOMAIN]

  const defaultValues = {
    status: domainFormDetails?.status || false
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

  // ** States
  const [loading, setLoading] = useState(false)

  const submit = data => {
    changeDomainStatus(data)
  }

  const changeDomainStatus = async formData => {
    setLoading(true)

    const responseHandler = {
      onResponseSuccess(response) {
        successMsg('Successfully Updated')
        setLoading(false)
      },
      onResponseFailed(response) {
        setLoading(false)
      },
      onResponseError(response) {
        setLoading(false)
      }
    }
    const requestBody = { ...formData, domainId: domainFormDetails?._id }
    createOrUpdateDomain({
      endpoint: UPSERT_DOMAIN('submit'),
      requestBody: requestBody,
      customResponseHandler: responseHandler,
      setLoading: setLoading,
      customSaveMode: SAVE_MODE.CREATE
    })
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
                    Publish Domain
                  </Typography>
                }
              />

              <CardContent>
                <form>
                  <Grid container spacing={5}>
                    <Grid item xs={12} sm={6}>
                      <RSelectField
                        name={domainTabConfig.status.name}
                        label={domainTabConfig.status.display}
                        control={control}
                        rules={{}}
                        error={!!errors.status}
                        errorMessage={errors.status?.message}
                        options={[
                          { value: false, display: 'Disable' },
                          { value: true, display: 'Enable' }
                        ].map(item => ({ value: item.value, label: item.display }))}
                      />
                    </Grid>
                  </Grid>
                </form>
              </CardContent>

              <CardContent>
                <form>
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
                            setPage(DOMAINE_CREATION_STEP.FOURTH)
                          }}
                        >
                          Previous
                        </Button>
                      </Grid>

                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          type='button'
                          color='primary'
                          variant='contained'
                          onClick={() => {
                            handleSubmit(submit)()
                          }}
                        >
                          Submit
                        </Button>
                      </Grid>

                      <Grid item xs={2}>
                        <Button
                          fullWidth
                          type='button'
                          color='success'
                          variant='contained'
                          onClick={() => {
                            setPage(DOMAINE_CREATION_STEP.SIXTY)
                          }}
                        >
                          Skip
                        </Button>
                      </Grid>
                    </Grid>
                  </Grid>
                </form>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Grid>
      <RepublicSpinner open={loading}  />
    </>
  )
}

export default PublishTab
