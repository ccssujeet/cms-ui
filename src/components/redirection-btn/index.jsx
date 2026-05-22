import { Grid, Typography } from "@mui/material";

const RedirectionButton = ({ storyUrl }) => {
  const handleRedirect = () => {
    if (storyUrl) {
      window.open(storyUrl, "_blank");
    }
  };

  return (
    <Grid item xs={12} textAlign="left">
      <Typography
        sx={{
          width: "fit-content",
          backgroundColor: "#e86e30",
          color: "white",
          fontWeight: 700,
          p: 2,
          borderRadius: "5px",
          cursor: "pointer",
        }}
        onClick={handleRedirect}
      >
        View Story
      </Typography>
    </Grid>
  );
};

export default RedirectionButton;