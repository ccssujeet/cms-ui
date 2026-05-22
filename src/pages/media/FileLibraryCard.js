import React from 'react';
import Card from '@mui/material/Card';
import CardMedia from '@mui/material/CardMedia';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

const FileLibraryCard = props => {
  const { image } = props;

  return (
    <Card>
      <CardMedia
        component="img"
        height="200"
        image={image.imageUrl} // Replace with the appropriate image URL property
        alt={image.title} // Replace with the appropriate image title property
      />
      <CardContent>
        <Typography variant="h6" component="div">
          {image.title} {/* Replace with the appropriate image title property */}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {image.description} {/* Replace with the appropriate image description property */}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default FileLibraryCard;
