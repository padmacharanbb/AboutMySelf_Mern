import { Button, Card, CardActions, CardContent, Grid, Typography } from '@mui/material';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Post = () => {
  const navigate = useNavigate();

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={12}>
        <Card
          sx={{
            backgroundImage:
              'url(http://localhost:3000/static/media/winning%20photo.af317c8773f51ea554a4.jpg)',
            color: 'white',
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            padding: 2,
          }}
        >
          <CardContent>
            <Typography variant="h3" color="#222">
              My Journey in Agricultural Innovation – Padmacharan B
            </Typography>
            <Typography sx={{ textAlign: 'justify', color: '#222' }}>
              I’m Padmacharan B, a passionate B.Tech Agricultural Engineering student driven to merge
              technology with sustainable farming. With hands-on experience in designing agri-machines,
              smart hydroponics systems, and eco-friendly innovations, I’ve showcased my work in
              national-level competitions like TIFAN, AAKRUTI, and Sustainathon, earning recognition for
              both technical excellence and leadership. As the Secretary of the GEO Club, I also organize
              major technical events, aiming to inspire innovation in agriculture and create solutions that
              truly make a difference for farmers and the environment.
            </Typography>
          </CardContent>
          <CardActions>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/myselfblog')} 
            >
              Read More
            </Button>
          </CardActions>
        </Card>
      </Grid>
    </Grid>
  );
};

export default Post;
