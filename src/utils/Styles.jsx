import { makeStyles } from '@mui/styles'

export const disableHeaderCheckbox = makeStyles(theme => ({
  disable: {
    '& .MuiDataGrid-columnHeaderCheckbox .MuiDataGrid-columnHeaderTitleContainer': {
      display: 'none'
    }
  }
}))

export const dialogStyles = {
  dialogPaper: {
    borderRadius: '10px'
  }
}
