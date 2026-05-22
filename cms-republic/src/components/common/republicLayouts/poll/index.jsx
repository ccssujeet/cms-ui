import { Box, Button, Card, CardHeader, Grid, Stack, Typography } from '@mui/material'
import { getTextFromHtml } from 'src/utils'

const Poll = props => {
  const { title = 'Arnab’s Poll', hashtag = '#VadraCongComedy', question, options = ['Yes', 'No', 'Nothing'] } = props

  const defaultQuestion = `We are excited about this product , Are you?`
  const blurryEffect = { color: 'transparent', textShadow: '0 0 5px rgba(0,0,0,0.5)' }

  const checkIfDefault = () => {
    return question ? {} : blurryEffect
  }

  return (
    <Card style={{ width: '100%' }} sx={{ m: 4 }}>
      <CardHeader title={title} sx={{ ...checkIfDefault() }} />
      <Stack sx={{ p: 4 }}>
        <Typography variant='h5' sx={{ ...{ color: '#d10014', mb: 2 }, ...checkIfDefault() }}>
          {hashtag}
        </Typography>
        <Box>
          <Typography
            fontSize={'17'}
            fontWeight={'600'}
            style={{
              ...{
                fontWeight: '800',
                color: '#000'
              },
              ...checkIfDefault()
            }}
          >
            {getTextFromHtml(question ?? defaultQuestion)}
          </Typography>
        </Box>
      </Stack>
      {options.map((option, index) => (
        <Grid sx={{ m: 4 }} key={index}>
          <Button
            variant='outlined'
            style={{
              ...{
                width: '250px',
                borderRadius: '4px',
                borderTop: '0.75px solid #A20010',
                borderRight: '0.75px solid #A20010',
                borderBottom: '0.75px solid #A20010',
                borderLeft: '6px solid #A20010',
                color: '#A20010'
              },
              ...checkIfDefault()
            }}
          >
            {option?.title}
          </Button>
        </Grid>
      ))}
    </Card>
  )
}

export default Poll
