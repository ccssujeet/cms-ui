import React, { useEffect, useState } from 'react';
import {
  Badge, IconButton, Drawer, List, ListItem, ListItemText, ListItemAvatar,
  Avatar, Dialog, DialogTitle, DialogContent, Card, CardMedia, CardContent, Typography, Tooltip, Grid
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { getFullImageUrl } from 'src/utils';

const NewFeaturesBadge = ({ features }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  // Open the Drawer
  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  // Close the Drawer
  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  // Handle feature click - close Drawer and open Dialog
  const handleFeatureClick = (feature) => {
    setSelectedFeature(feature);
    setDrawerOpen(false);  // Close the drawer
    setDialogOpen(true);   // Open the dialog
  };

  // Close the Dialog
  const handleDialogClose = () => {
    setDialogOpen(false);
  };

  return (
    <>
      {/* Badge with notification icon */}
      <Tooltip title="Check out new features!">
        <IconButton color="inherit" onClick={handleDrawerOpen}>
          <Badge badgeContent={features.length} color="error">
            <NotificationsIcon />
          </Badge>
        </IconButton>
      </Tooltip>

      {/* Drawer to show list of new features */}
      <Drawer
        anchor="top"  // Open drawer from the top
        open={drawerOpen}
        onClose={handleDrawerClose}
      >
        <List>
          {features.map((feature, index) => (
            <ListItem button key={index} onClick={() => handleFeatureClick(feature)}>
              <ListItemAvatar>
                <Avatar src={feature?.media?.[0]?.url} alt={feature.question} />
              </ListItemAvatar>
              <ListItemText primary={feature?.question} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Dialog to show selected feature details */}
      <Dialog open={dialogOpen} onClose={handleDialogClose} maxWidth="lg" fullWidth>
        {selectedFeature && (
          <>
            <DialogTitle>{selectedFeature.question}</DialogTitle>
            <DialogContent>
              <Typography variant="body1" dangerouslySetInnerHTML={{ __html: selectedFeature.answer }} width={'100%'} />
              
              {/* Display media images */}
              <Grid container spacing={2} style={{ marginTop: '20px' }}>
                {selectedFeature.media.map((mediaItem, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Card>
                      <CardMedia
                        component="img"
                        image={getFullImageUrl(mediaItem.url, true)}
                        alt={mediaItem.name}
                        title={mediaItem.name}
                      />
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </DialogContent>
          </>
        )}
      </Dialog>
    </>
  );
};

export default NewFeaturesBadge;
