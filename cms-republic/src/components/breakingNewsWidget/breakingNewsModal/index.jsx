import {
  Card,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  Typography
} from '@mui/material'
import Icon from 'src/@core/components/icon'
import { useBreakingNewsModal } from './useBreakingNewsModal'
import { dialogStyles } from 'src/utils/Styles'

const BreakingNewsComponent = props => {
  const {  breakingNewsType } = props

  const {
    isModalOpen,

    handleCloseModal
  } = useBreakingNewsModal(props)

  return (
    <Card sx={{ backgroundColor: '#C03D29' }}>
      <Dialog
        open={isModalOpen}
        onClose={handleCloseModal}
        classes={{ paper: 'custom-dialog-paper' }}
        PaperProps={{
          style: dialogStyles.dialogPaper
        }}
      >
        <DialogTitle sx={{ backgroundColor: '#f38979', color: 'white' }}>
          {breakingNewsType?.display}
          <IconButton
            size='small'
            onClick={handleCloseModal}
            sx={{ color: 'white', position: 'absolute', right: '1rem', top: '1rem' }}
          >
            <Icon icon='mdi:close' />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Grid item xs={6} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img src='30-minutes-svgrepo-com.svg' alt={'warning'} height={134} />
          </Grid>
          <Typography variant='h5'>You have not updated any breakingnews from the last 30 minutes</Typography>
        </DialogContent>
      </Dialog>
    </Card>
  )
}

export default BreakingNewsComponent
