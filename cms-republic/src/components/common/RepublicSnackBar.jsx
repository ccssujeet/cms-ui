import { Snackbar } from '@mui/material'
import React from 'react'
import MuiAlert from '@mui/material/Alert'

export const RepublicSnackBar = props => {
  const {
    open = false,
    severity = 'success',
    message = '',
    autoHideDuration = 5000,
    handleClose = () => {},
    sx = {},
    position = { vertical: 'top', horizontal: 'right' }
  } = props

  const Alert = React.forwardRef(function Alert(props, ref) {
    return <MuiAlert elevation={6} ref={ref} variant='filled' {...props} />
  })

  return (
    <Snackbar open={open} autoHideDuration={autoHideDuration} onClose={handleClose} anchorOrigin={position}>
      <Alert onClose={handleClose} severity={severity} sx={{ ...sx, width: '100%' }}>
        {message}
      </Alert>
    </Snackbar>
  )
}
