import { Button, Card, CardContent, CardHeader, Grid, Typography } from '@mui/material'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import RSelectField from 'src/components/common/input/RSelectField'
import RTextField from 'src/components/common/input/RTextField'
import { DOMAIN, UPSERT_DOMAIN } from 'src/services/http/EndPoints'
import { getApiCall, postApiCall } from 'src/services/http/HttpClient'
import { MODULE } from 'src/translations/constants'
import { DOMAINE_CREATION_STEP } from '../../utils/Constants'
import RepublicSpinner from 'src/components/common/spinner'
import { successMsg } from 'src/helper/alert-message'
import SelectCategory from 'src/components/common/selectCategory'

const StoryGeneration = props => {
  const { domainFormDetails, domainTranslate, page, setPage } = props

  const actionsTranslation = domainTranslate?.[MODULE.domain]?.action
  const router = useRouter()
  const [domainResponse, setDomainResponse] = useState([])
  const [loading, setLoading] = useState(0)
  const [selectedCategories, setSelectedCategories] = useState()
  
  const catConfig = {
    categoryL1: {
      required: true,
      visibility: true
    },
    categoryL2: {
      required: false,
      visibility: true
    },
    categoryL3: {
      required: false,
      visibility: true
    },
    categoryL4: {
      required: false,
      visibility: true
    }
  }



  const defaultValues = {
    language: 'ENGLISH',
    storyCount: 1,
    storySkip: 0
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

  const getDomainList = () => {
    const responseHandler = {
      onResponseSuccess(response) {
        setDomainResponse(response?.data || [])
      }
    }

    getApiCall(DOMAIN({}), responseHandler)
  }

  useEffect(() => {
    getDomainList()
  }, [])

  const submit = data => {
    generateStories(data)
  }

  const generateStories = async formData => {

    setLoading(true)
    
    const responseHandler = {
      onResponseSuccess(response) {
        let insertedStoriesCount = response?.data
        successMsg(`Successfully Created ${insertedStoriesCount?.nUpserted} Stories`)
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

    postApiCall(UPSERT_DOMAIN('story-generator'), requestBody, responseHandler)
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
                    Genrate Stories
                  </Typography>
                }
              />
              <CardContent>
                <form>
                  <Grid
                    container
                    direction='row'
                    justifyContent='space-evenly'
                    alignItems='center'
                    xs={6}
                    columnSpacing={5}
                    rowSpacing={5}
                  >
                    <Grid item xs={4}>
                      <Typography textTransform={'uppercase'} fontWeight={600} fontSize={16}>
                        Select Language :
                      </Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <RSelectField
                        name='language'
                        label='Language'
                        control={control}
                        rules={{ required: 'Template is required' }}
                        error={!!errors.language}
                        errorMessage={errors.language?.message}
                        options={domainResponse.map(item => ({ value: item.name, label: item.name }))}
                      />
                    </Grid>

                    <Grid item xs={4}>
                      <Typography textTransform={'uppercase'} fontWeight={600} fontSize={16}>
                        No Of Stories:
                      </Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <RTextField
                        name={'storyCount'}
                        label={'Story Count'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'Story Count is required' }}
                      />
                    </Grid>

                    <Grid item xs={4}>
                      <Typography textTransform={'uppercase'} fontWeight={600} fontSize={16}>
                        Skip Stories :
                      </Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <RTextField
                        name={'storySkip'}
                        label={'Story Skip'}
                        control={control}
                        errors={errors}
                        rules={{ required: 'Story Skip is required' }}
                      />
                    </Grid>


                    <Grid item xs={4}>
                      <Typography textTransform={'uppercase'} fontWeight={600} fontSize={16}>
                        Select Category :
                      </Typography>
                    </Grid>
                    <Grid item xs={8}>
                      <SelectCategory
                        categoryFieldConfig={catConfig}
                        setSelectedCategories={setSelectedCategories}
                        control={control}
                        watch={watch}
                        errors={errors}
                        reset={reset}
                        handleSubmit={()=>{}}
                      />
                    </Grid>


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
                            setPage(DOMAINE_CREATION_STEP.FIFTY)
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
                          onClick={() => {
                            handleSubmit(submit)()
                          }}
                        >
                          {actionsTranslation?.submit}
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
      <RepublicSpinner open={loading} />
    </>
  )
}

export default StoryGeneration
