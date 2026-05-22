// ** React Imports
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Slide
} from '@mui/material'
import { forwardRef, Fragment } from 'react'

// ** Icon Imports
import Icon from 'src/@core/components/icon'

const Transition = forwardRef(function Transition(props, ref) {
  return <Slide direction='up' ref={ref} {...props} />
})

export const RepublicDialog = props => {
  // ** Props
  const {
    open = false,

    title = 'Dialog Title',
    description = 'Dialog Description',

    handleClose = () => null,

    positiveLabel = 'Ok',
    handlePositive = () => null,
    positiveProperties = { disabled: false },

    neutralLabel = '',
    handleNeutral = () => null,

    negativeLabel = 'Cancel',
    handleNegative = () => null,

    ...restProps
  } = props

  // ** State
  return (
    <Fragment>
      <Dialog fullWidth maxWidth='sm' open={open} TransitionComponent={Transition}  {...restProps}>
        <DialogTitle>
          {title}
          <IconButton size='small' onClick={handleClose} sx={{ position: 'absolute', right: '1rem', top: '1rem' }}>
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <DialogContentText>{description}</DialogContentText>
        </DialogContent>
        <DialogActions>
          {negativeLabel && (
            <Button variant='outlined' onClick={handleNegative}>
              {negativeLabel}
            </Button>
          )}
          {neutralLabel && <Button onClick={handleNeutral}>{neutralLabel}</Button>}
          {positiveLabel && (
            <Button disabled={positiveProperties.disabled} variant='contained' onClick={handlePositive}>
              {positiveLabel}
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Fragment>
  )
}
