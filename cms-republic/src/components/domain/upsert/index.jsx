import { Card, CardContent, Grid, Step, StepLabel, Stepper } from '@mui/material'
import React, { useState } from 'react'
import useUpsertDomain from './useUpsertDomain'
import { MODULE } from 'src/translations/constants'


const UpsertDomain = () => {

  const { domainTranslate, TAB, page, setPage } = useUpsertDomain()
  const domainTranslateStep = domainTranslate?.[MODULE.domain]

  return (
    <Grid container spacing={5}>
      <Grid item xs={12}>
        <Card>
          <CardContent>
            <Stepper activeStep={page} alternativeLabel>
              {domainTranslateStep?.steps &&
                Object.values(domainTranslateStep?.steps)?.map((step, index) => (
                  <Step key={index}>
                    <StepLabel>{step?.title}</StepLabel>
                  </Step>
                ))}
            </Stepper>
          </CardContent>
        </Card>
      </Grid>
      <Grid item xs={12}>
        <TAB />
      </Grid>
    </Grid>
  )
}

export default UpsertDomain
