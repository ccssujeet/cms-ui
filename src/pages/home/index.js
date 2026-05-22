import { Box, Card, CardContent } from '@mui/material'
import { makeStyles } from '@mui/styles'
import { BORDER_RADIUS, DEFAULT_IMAGE_STYLE, REPUBLIC_LOGO_PATH } from 'src/utils/Constants'

const useStyles = makeStyles(theme => ({
  main: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '67%'
  },
  mainHeading: {
    color: '#777',
    textTransform: 'uppercase'
  },
  mainHeadingPrimary: {
    width: '100%',
    fontSize: '5.0rem',
    fontWeight: 700,
    color: '#d10014',
    letterSpacing: '35px',
    animation: '$moveInLeft 1s ease-out',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  mainHeadingSecondary: {
    fontFamily: 'sans-serif',
    display: 'block',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    textAlign: 'center',
    letterSpacing: '20px',
    color: '#d10014',
    animation: '$moveInRight 1s ease-out'
  },
  '@keyframes moveInLeft': {
    '0%': {
      opacity: 0,
      transform: 'translateX(-100px)'
    },
    '80%': {
      transform: 'translateX(10px)'
    },
    '100%': {
      opacity: 1,
      transform: 'translate(0)'
    }
  },
  '@keyframes moveInRight': {
    '0%': {
      opacity: 0,
      transform: 'translateX(100px)'
    },
    '80%': {
      transform: 'translateX(-10px)'
    },
    '100%': {
      opacity: 1,
      transform: 'translate(0)'
    }
  }
}))

function MyComponent() {
  const classes = useStyles()

  return (
    <Card
      style={{
        borderRadius: BORDER_RADIUS,
        height: '80vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}
    >
      <CardContent>
        <h1 className={classes.mainHeading}>
          <Box display={'flex'} alignItems={'center'} justifyContent={'center'}>
            <img src={REPUBLIC_LOGO_PATH} style={{ ...DEFAULT_IMAGE_STYLE.square, width: '180px' }} />
          </Box>
          <span className={classes.mainHeadingPrimary}>REPUBLIC DIGITAL</span>
          <span className={classes.mainHeadingSecondary}>The Largest Media Network!</span>
        </h1>
      </CardContent>
    </Card>
  )
}


export default MyComponent
