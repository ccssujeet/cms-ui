import React from 'react'

import {
  Button,
  Card,
  CardContent,
  CardHeader,
  FormControl,
  FormHelperText,
  Grid,
  TextField,
  Typography
} from '@mui/material'
import { Controller } from 'react-hook-form'
import useDomainTab from './useDomainTab'
import RepublicSpinner from 'src/components/common/spinner'
import RTextField from 'src/components/common/input/RTextField'
import { DOMAINE_CREATION_STEP, SAVE_MODE } from '../../utils/Constants'
import RColorPicker from 'src/components/common/input/RColorPicker'
import RFileUpload from 'src/components/common/input/RFileUpload'

const DomainTab = props => {
  const {
    control,
    errors,
    actionsTranslation,
    sectionTranslation,
    loading,
    handleSubmit,
    nextPage,
    setPage,
    domainTabConfig,
    saveMode,
    setValue
  } = useDomainTab(props)

  return (
    <>
      <Grid container spacing={5}>
        <Grid item xs={12}>
          <Grid item xs={12}>
            <Card sx={{ borderRadius: '10px' }}>
              <CardHeader
                title={
                  <Typography color={'red'} textTransform={'uppercase'} fontWeight={600} fontSize={21}>
                    {sectionTranslation?.domain}
                  </Typography>
                }
              />
              <CardContent>
                <form>
                  <Grid container spacing={5}>
                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.name.name}
                        label={domainTabConfig.name.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.name.rules}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.domainName.name}
                        label={domainTabConfig.domainName.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.domainName.rules}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.language.name}
                        label={domainTabConfig.language.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.language.rules}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.prefix.name}
                        label={domainTabConfig.prefix.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.prefix.rules}
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <Typography variant='body2' sx={{ fontWeight: 600 }}>
                        Site Settings :
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={4}>
                      <RFileUpload
                        name={domainTabConfig.siteLogo.name}
                        label={domainTabConfig.siteLogo.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.siteLogo.rules}
                        setValue={setValue}
                      />
                    </Grid>              

                    <Grid item xs={12} sm={4}>
                      <RFileUpload
                        name={domainTabConfig.siteIcon.name}
                        label={domainTabConfig.siteIcon.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.siteIcon.rules}
                        setValue={setValue}
                      />
                    </Grid>

                    {/* <Grid item xs={12} sm={4}>
                      <RFileUpload
                        name={domainTabConfig.siteLogo.name}
                        label={domainTabConfig.siteLogo.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.siteLogo.rules}
                        setValue={setValue}
                      />
                    </Grid> */}


                    <Grid item xs={12}>
                      <Typography variant='body2' sx={{ fontWeight: 600 }}>
                        Color Settings :
                      </Typography>
                    </Grid>

                    <Grid item xs={12} sm={3}>
                      <RColorPicker
                        name={domainTabConfig.textColor.name}
                        label={domainTabConfig.textColor.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.textColor.rules}
                      />
                    </Grid>


                    <Grid item xs={12} sm={3}>
                      <RColorPicker
                        name={domainTabConfig.bgColor.name}
                        label={domainTabConfig.bgColor.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.bgColor.rules}
                      />
                    </Grid>


                    <Grid item xs={12} sm={3}>
                      <RColorPicker
                        name={domainTabConfig.footerBgColor.name}
                        label={domainTabConfig.footerBgColor.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.footerBgColor.rules}
                      />
                    </Grid>



                    <Grid item xs={12} sm={3}>
                      <RColorPicker
                        name={domainTabConfig.navBarTextColor.name}
                        label={domainTabConfig.navBarTextColor.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.navBarTextColor.rules}
                      />
                    </Grid>


                    <Grid item xs={12} sm={3}>
                      <RColorPicker
                        name={domainTabConfig.navBarBgColor.name}
                        label={domainTabConfig.navBarBgColor.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.navBarBgColor.rules}
                      />
                    </Grid>





                    <Grid item xs={12}>
                      <Typography variant='body2' sx={{ fontWeight: 600 }}>
                        Third Party Script :
                      </Typography>
                    </Grid>


                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.facebookAccessToken.name}
                        label={domainTabConfig.facebookAccessToken.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.facebookAccessToken.rules}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.facebookPageId.name}
                        label={domainTabConfig.facebookPageId.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.facebookPageId.rules}
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <RTextField
                        name={domainTabConfig.gaCode.name}
                        label={domainTabConfig.gaCode.display}
                        control={control}
                        errors={errors}
                        rules={domainTabConfig.gaCode.rules}

                      />
                    </Grid>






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
                              handleSubmit(nextPage)()
                            }}
                          >
                            {actionsTranslation?.next}
                          </Button>
                        </Grid>
                        {saveMode == SAVE_MODE.UPDATE && (
                          <Grid item xs={2}>
                            <Button
                              fullWidth
                              type='button'
                              color='success'
                              variant='contained'
                              onClick={() => {
                                setPage(DOMAINE_CREATION_STEP.SECOND)
                              }}
                            >
                              {actionsTranslation?.skip}
                            </Button>
                          </Grid>
                        )}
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

export default DomainTab
