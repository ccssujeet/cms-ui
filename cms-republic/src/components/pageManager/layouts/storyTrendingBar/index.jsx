import { Stack, Grid, Card, Tooltip, CardHeader, Typography } from '@mui/material'
import { isNonEmptyArray } from 'src/utils'

const StoryTrendingBar = props => {
  // ** Props
  const { list = [], onClick = () => {} } = props

  return (
    <Stack direction={'row'} padding={3} overflow={'auto'} justifyContent={'start'} gap={4}>
      {isNonEmptyArray(list) &&
        list?.map((trendingBar, index) => {
          return (
            <Grid container key={trendingBar?._id} sx={{ width: '20%', cursor: 'pointer', aspectRatio: '16/9' }}>
              <Grid item xs={12}>
                <Tooltip title={'Click to Edit'} placement='top'>
                  <Card
                    sx={{
                      height: '100%',
                      width: '100%',
                      backgroundColor: '#FFE4E4'
                    }}
                    onClick={() => {
                      onClick(trendingBar)
                    }}
                  >
                    <CardHeader
                      title={
                        <Typography
                          sx={{
                            fontWeight: 600,
                            display: 'inline-block',
                            whiteSpace: 'pre-line',
                            color: 'red',
                            wordBreak: 'break-word'
                          }}
                          display={'flex'}
                        >
                          {`${index === 0 ? 'Trending ' : ''}${index + 1}`}

                          {trendingBar?.headline ? ` / ${trendingBar?.headline}` : ''}
                        </Typography>
                      }
                      titleTypographyProps={{ color: '#D10014' }}
                    />
                  </Card>
                </Tooltip>
              </Grid>
            </Grid>
          )
        })}
    </Stack>
  )
}

export default StoryTrendingBar
