// ** Next Import
import Link from 'next/link'

import { Grid, Button, Card, Divider, CardHeader, CardContent } from '@mui/material'

// ** Custom Components Imports
import dynamic from 'next/dynamic'
import { useTranslation } from 'src/translations/useTranslate'
import { MODULE } from 'src/translations/constants'
import { PATH } from 'src/router/Path'

const StepperLinearWithValidation = dynamic(() => import('../formComponent/newForm'), {
  ssr: false
})

const Index = () => {
  const upsert = useTranslation(MODULE.userManagement)?.upsert

  return (
    <Grid container spacing={6}>
      <Grid item xs={12}>
        <Card>
          <CardHeader
            title={upsert.create?.title}
            action={
              <>
                <Button component={Link} href={PATH.USER_LIST} variant='contained'>
                  {upsert.action?.back}
                </Button>
              </>
            }
          />

          <CardContent>
            <Divider />
            <Grid item xs={12}>
              <StepperLinearWithValidation />
            </Grid>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  )
}

export default Index
