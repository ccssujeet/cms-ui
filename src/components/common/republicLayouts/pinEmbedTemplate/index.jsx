import { Card, CardContent, Grid, Stack } from '@mui/material'
import { isValidJSON } from 'src/utils'

const PinEmbedCodeTemplate = props => {
  const { details, gridXs = 4 } = props

  return (
    <>
      <Grid container flexWrap={'nowrap'} overflow={'auto'} spacing={5}>
        {details?.info?.map((eachComment, index) => {
          return (
            <Grid key={index} item xs={gridXs} minWidth={'30%'} overflow={'auto'}>
              <Card sx={{ height: '100%' }}>
                <CardContent sx={{ height: '100%' }}>
                  <Stack justifyContent={'space-between'} height={'100%'} spacing={5}>
                    {isValidJSON(eachComment?.embedded_code) ? <pre>
                      <div style={{ maxHeight: "400px", overflow: 'auto' }} dangerouslySetInnerHTML={{ __html: eachComment?.embedded_code }} />
                    </pre> : <div style={{ maxHeight: "400px", overflow: 'auto' }} dangerouslySetInnerHTML={{ __html: eachComment?.embedded_code }} />}

                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          )
        })}
      </Grid>
    </>
  )
}

export default PinEmbedCodeTemplate
