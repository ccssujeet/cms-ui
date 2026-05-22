import { Backdrop, CircularProgress, Typography, styled } from '@mui/material'

const SpinnerContainer = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1rem' // Adjust the gap as needed
})

const RepublicSpinner = props => {
  const { text, open, handleClose = () => { } } = props

  return (
    <Backdrop
      sx={{
        color: '#fff',
        zIndex: theme => theme.zIndex.modal + 100
      }}
      open={open}
      onClick={handleClose}
    >
      <SpinnerContainer>
        <CircularProgress color='error' />
        <Typography>{text}</Typography>
      </SpinnerContainer>
    </Backdrop>
  )
}

export default RepublicSpinner
