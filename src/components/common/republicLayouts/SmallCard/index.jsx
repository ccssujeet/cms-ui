import { Box, Card, CardContent, Stack, Typography } from '@mui/material'

const SmallCard = props => {
  const { title, categoryLabel = 'Category Label', time = '1 hr ago', index, style = {} } = props

  const defaultTitle = `'India achieved it': ISRO successfully conducts ‘Reusable Launch Vehicle'`
  const blurryEffect = { color: 'transparent', textShadow: '0 0 5px rgba(0,0,0,0.5)' }

  const checkIfDefault = () => {
    return title ? {} : blurryEffect
  }

  return (
    <Card sx={style}>
      <CardContent sx={{ p: theme => `${theme.spacing(3.25, 5, 4.5)} !important` }}>
        <Stack direction={'row'} alignItems={'center'} gap={4}>
          <Typography variant={'h6'} fontWeight={'800'} sx={{ ...{ m: 2 }, ...checkIfDefault() }}>
            {index}
          </Typography>

          <Stack direction={'column'} gap={0}>
            <Typography fontSize={19} sx={{ ...{ mb: 3 }, ...checkIfDefault() }}>
              {title ?? defaultTitle}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
              <Box sx={{ mr: 2, display: 'flex', alignItems: 'center' }}>
                <Typography variant='body2' sx={{ ...checkIfDefault() }}>
                  {categoryLabel} | {time}
                </Typography>
              </Box>
            </Box>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  )
}

export default SmallCard
