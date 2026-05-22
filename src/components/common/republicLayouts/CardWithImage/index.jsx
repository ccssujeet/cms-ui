import { Box, Card, CardContent, CardHeader, Grid, IconButton, Typography } from '@mui/material'
import { StyledGrid1, StyledGrid2 } from './styles'
import { setTypographyLineLimit } from 'src/utils'
import { REPUBLIC_LOGO_PATH } from 'src/utils/Constants'
import CancelIcon from '@mui/icons-material/Cancel'
import Image from 'next/image'

const CardWithImage = props => {
  const {
    title,
    imgSrc = REPUBLIC_LOGO_PATH,
    categoryLabel = 'Category Label',
    time = '1 hr ago',
    style = {},
    onCloseHandler
  } = props
  const defaultTitle = `'India achieved it': ISRO successfully conducts ‘Reusable Launch Vehicle'`
  const blurryEffect = { color: 'transparent', textShadow: '0 0 5px rgba(0,0,0,0.5)' }

  const checkIfDefault = () => {
    return title ? {} : blurryEffect
  }

  return (
    <Card style={style}>
      {onCloseHandler && (
        <CardHeader
          action={
            <>
              <IconButton aria-label='settings'>
                <CancelIcon onClick={onCloseHandler} />
              </IconButton>
            </>
          }
        />
      )}
      <Grid container spacing={1}>
        <StyledGrid1 item xs={12} md={6} lg={7}>
          <CardContent sx={{ p: theme => `${theme.spacing(5)} !important` }}>
            <Typography
              fontSize={17}
              fontWeight={600}
              sx={{ ...{ mb: 2 }, ...checkIfDefault(), ...setTypographyLineLimit(2) }}
            >
              {title ?? defaultTitle}
            </Typography>

            <Box sx={{ py: 1, mb: 2, display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
              <Typography variant='body2' sx={{ ...{}, ...checkIfDefault() }}>
                {categoryLabel} {categoryLabel ? '|' : ''} {time}
              </Typography>
            </Box>
          </CardContent>
        </StyledGrid1>
        <StyledGrid2 item xs={12} md={6} lg={5}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Image
              width={140}
              height={80}
              loading='lazy'
              quality={50}
              blurDataURL={imgSrc}
              placeholder='blur'
              alt='storyImage'
              src={imgSrc}
              style={{ userSelect: 'none', pointerEvents: 'none', borderRadius: '8px', objectFit: 'cover' }}
            />
          </CardContent>
        </StyledGrid2>
      </Grid>
    </Card>
  )
}

export default CardWithImage
