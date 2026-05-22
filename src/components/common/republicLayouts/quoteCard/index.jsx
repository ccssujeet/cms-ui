import { Button, Card, CardContent, Grid, Stack, Tooltip, Typography } from '@mui/material'

const QuoteCard = props => {
  const { details } = props

  return (
    <>
      <Grid container flexWrap={'nowrap'} overflow={'auto'} spacing={5}>
        {details?.commentInfo?.map((eachComment, index) => {
          return (
            <Grid key={index} item xs={4} minWidth={'30%'}>
              <Card sx={{ height: '100%', textAlign: 'center' }}>
                <CardContent sx={{ height: '100%' }}>
                  <Stack justifyContent={'space-between'} height={'100%'} spacing={5}>
                    <Typography
                      fontFamily={'Noto Serif'}
                      color={'black'}
                      fontWeight={900}
                      fontSize={25}
                      textAlign={'center'}
                    >
                      {eachComment?.comment}
                    </Typography>
                    <Stack spacing={2}>
                      <Typography
                        fontFamily={'Noto Sans'}
                        fontWeight={500}
                        fontSize={20}
                        color={'black'}
                        textAlign={'center'}
                        variant='h6'
                      >
                        {eachComment?.comment_by}
                      </Typography>
                      <Typography color={'black'} textAlign={'center'}>
                        {eachComment?.location}
                      </Typography>
                    </Stack>
                    <Tooltip title={eachComment?.url}>
                      {eachComment?.url ? (
                        <Button href={eachComment?.url} target='_blank' variant='outlined'>{`View Full Story`}</Button>
                      ) : (
                        <Button sx={{ cursor: 'not-allowed' }} variant='outlined'>{`No Story Linked`}</Button>
                      )}
                    </Tooltip>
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

export default QuoteCard
