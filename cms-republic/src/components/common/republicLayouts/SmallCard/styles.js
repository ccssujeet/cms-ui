import { Grid, styled } from '@mui/material'

// Styled Grid component
export const StyledGrid1 = styled(Grid)(({ theme }) => ({
  [theme.breakpoints.down('md')]: {
    paddingTop: '0 !important'
  },
  '& .MuiCardContent-root': {
    padding: theme.spacing(3, 4.75),
    [theme.breakpoints.down('md')]: {
      paddingTop: 0
    }
  }
}))

// Styled component for the image
export const Img = styled('img')(({ theme }) => ({
  height: '9rem',
  borderRadius: theme.shape.borderRadius
}))
