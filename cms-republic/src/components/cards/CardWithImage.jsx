// ** MUI Imports
import Card from '@mui/material/Card';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';

// ** Icon Imports
import { CardMedia, Checkbox, Grid } from '@mui/material';
import { setTypographyLineLimit } from 'src/utils';
import { useTranslation } from 'src/translations/useTranslate';
import { MODULE } from 'src/translations/constants';
import moment from 'moment';

export const flexCenter = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
};

export const flexColCenter = {
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '10px',
  position: 'relative'  // To allow loader overlay
};

const CardWithImage = (props) => {
  const { title, image, handleClick, isSelective = false, checked, handleCheckboxOnChange, versionsAvailable, timestamp, videoId, isInProgress } = props;

  const commonFieldsTranslation = useTranslation(MODULE.commonEntities);

  return (
    <Card sx={flexColCenter}>
      {isSelective && <Checkbox sx={{ alignSelf: 'end' }} checked={checked} onChange={handleCheckboxOnChange} />}
      <CardMedia sx={{ position: 'relative', height: 150, width: '100%' }} image={image}>
        {versionsAvailable && (<Typography
          variant="body2"
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            color: 'white',
            padding: '2px 6px',
            borderRadius: '4px'
          }}
        >
          {versionsAvailable}
        </Typography>)}
        {isInProgress && (
        <Grid style={{
          position: 'absolute',
          top: 4,
          left: 4,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 2
        }}>
          <CircularProgress color='secondary' />
        </Grid>
      )}
      </CardMedia>
      <Grid sx={{ p: 3, display: 'flex', alignItems: 'center', gap: '5px' }}>
        <Typography variant='subtitle2' sx={setTypographyLineLimit(1)}>
          {title}
        </Typography>
        {timestamp && <Typography variant='caption'>
          ({moment(timestamp).format("ddd, hA")})
        </Typography>}
      </Grid>
      <Button
        size='medium'
        color='secondary'
        sx={{ width: '100%', borderTopRightRadius: 10, borderTopLeftRadius: 10 }}
        onClick={handleClick}
      >
        {commonFieldsTranslation?.viewDetails}
      </Button>
    </Card>
  );
};

export default CardWithImage;
