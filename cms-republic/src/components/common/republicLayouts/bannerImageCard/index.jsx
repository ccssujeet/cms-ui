import { Card, CardContent, CardHeader, CardMedia, IconButton, Typography } from '@mui/material'
import { BORDER_RADIUS, REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import CancelIcon from '@mui/icons-material/Cancel'
import EditIcon from '@mui/icons-material/Edit'
import { setTypographyLineLimit } from 'src/utils'

const BannerImageCard = props => {
  const {
    imgSrc = REPUBLIC_LOGO_PATH,
    title,
    categoryLabel = 'Category Label',
    time = '1 hr ago',
    style = {},
    onCloseHandler,
    onEditHandler
  } = props

  // Variables
  const defaultTitle = `'India achieved it': ISRO successfully conducts ‘Reusable Launch Vehicle'`
  const blurryEffect = { color: 'transparent', textShadow: '0 0 5px rgba(0,0,0,0.5)' }

  // Methods
  const checkIfDefault = () => {
    return title ? {} : blurryEffect
  }

  return (
    <Card sx={style}>
      <CardHeader
        action={
          <>
            {onCloseHandler ? (
              <IconButton aria-label='settings'>
                <CancelIcon onClick={onCloseHandler} />
              </IconButton>
            ) : null}
            {onEditHandler ? (
              <IconButton aria-label='settings'>
                <EditIcon onClick={onEditHandler} />
              </IconButton>
            ) : null}
          </>
        }
        title={
          <Typography variant='h6' sx={{ ...{ mb: 2 }, ...checkIfDefault(), ...setTypographyLineLimit(1) }}>
            {title ?? defaultTitle}
          </Typography>
        }
      />
      <CardMedia
        image={imgSrc}
        sx={{ height: 201, borderRadius: BORDER_RADIUS }}
        style={{ userSelect: 'none', pointerEvents: 'none' }}
      />
      <CardContent sx={{ pt: 4 }}>
        <Typography variant='subtitle1' sx={{ ...{ mb: 2 }, ...checkIfDefault(), ...setTypographyLineLimit(2) }}>
          {title ?? defaultTitle}
        </Typography>
        {/* TODO unused props are present */}
        {/* <Box sx={{ py: 1, mb: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
          <Typography variant='body2' sx={{ ...{}, ...checkIfDefault() }}>
            {categoryLabel} | {time}
          </Typography>
        </Box> */}
      </CardContent>
    </Card>
  )
}

export default BannerImageCard
