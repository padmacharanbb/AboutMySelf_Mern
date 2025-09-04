import { Container, Divider, Grid, Typography } from '@mui/material';
import React from 'react';
import tifan2025 from '../images/winning photo.jpg';
import astra2024 from '../images/astra.jpeg';
import certificate1 from '../images/cerificate1.jpeg'

const Myselfblog = () => {
return (
<Container>
  <Typography variant='h4'>
    🌾 My Journey in Agricultural Innovation – Padmacharan B
  </Typography>

  <Typography variant="subtitle2" color="text.secondary" gutterBottom>
    By Padmacharan B | Published on August 10, 2025
  </Typography>

  <img src={tifan2025} alt='tifan2025' style={{ width: '100%', borderRadius: '8px', marginBottom: '20px' }} />

  <Typography variant="h6">🎓 Education</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    My academic journey began at Adharsh Vidhyalaya Matriculation Higher Secondary School, Anthiyur,
    where I completed my Higher Secondary Certificate in 2023 with 85% marks. Before that, I passed
    my SSLC from Government Higher Secondary School, Mylambadi, Erode in 2020. These formative years
    shaped my interest in science, problem-solving, and agriculture, leading me toward the path of
    agricultural engineering.
  </Typography>
  <Divider />

  <Typography variant="h6">🚀 Projects & Technical Work</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    One of my most ambitious undertakings has been the Automated Multi-Vegetable Transplanter, developed
    over 170 days with a team of 25 for TIFAN 2025. As part of the design and electronics domain, I worked
    on creating a strong, stable mechanical structure and designing the automated transplanting mechanism
    to plant multiple vegetable seedlings efficiently and accurately. This innovation will be showcased
    at SAE INDIA’s TIFAN 2025, where we aim for the Best Innovation Award. I also worked on the Semi-Automated
    Multi-Purpose Agri Bot, a 55-day project with a four-member team.
    This agricultural robot acts as a farmer’s assistant, capable of measuring pH, Electrical Conductivity (EC),
    and Total Dissolved Solids (TDS) in soil, while also performing seed sowing and spraying. Its semi-automated
    operation helps farmers save time and improves decision-making for crop management. In the field of controlled
    environment agriculture, I contributed to building an Automated Hydroponics
    Nutrient Supplier System in just 30 days with a team of four. I worked on integrating sensors and automating
    the nutrient delivery system, ensuring optimal nutrient balance in hydroponic setups to boost plant growth
    and minimize wastage.
  </Typography>
  <Divider />

  <Typography variant="h6">🏆 Competitions & Achievements</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    I have had the privilege of participating in several prestigious competitions. At TIFAN 2024, our team
    won the Best Sales & Marketing Award for effectively pitching and marketing our agricultural innovation
    to industry experts. In AAKRUTI 2024, a national-level product design challenge by Dassault Systèmes,
    we reached the semi-final stage, gaining valuable exposure to advanced CAD design and prototype development.
  </Typography>
  <Divider />
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    At Sustainathon 2024, organized by the Indian Oil Corporation Ltd, our team presented a renewable
    energy-integrated farming system aimed at sustainable agriculture. In SATWA 2025, I presented
    eco-friendly biopesticide formulations and precision farming equipment designed for horticulture.
    During the Food Hackathon, I introduced a biodegradable food packaging solution made from cotton
    cellulose-based biofilm as an alternative to plastic. At the Startup Ideathon, I pitched a scalable
    agricultural automation business model tailored for small and marginal farmers.
  </Typography>
  <Divider />

  <Typography variant="h6">💻 Skills & Technical Expertise</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    My technical toolkit includes SolidWorks and UI/UX design at an intermediate level, C, Python, and Java
    at a basic programming level, and AutoCAD for engineering drawings. I have also completed an online
    Python programming course via Coursera. My areas of interest include agricultural machinery design,
    hydroponics farming, and landscape gardening.
  </Typography>
  <Divider />

  <Typography variant="h6">🤝 Leadership, Event Organization & Club Coordination</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    My journey is not limited to technical work; I have also taken on significant leadership and
    organizational roles. I currently serve as the Secretary of the GEO Club, where I coordinate
    activities and initiatives to promote environmental awareness and technical innovation among students.
  </Typography>

  <Grid container spacing={1} sx={{ textAlign:'center'}}>
    <Grid item xs={6} md={12}>
      <img src={astra2024} alt='ASTRA 2024 Event' style={{ width: '100%', borderRadius: '8px' }} />
    </Grid>
    <Grid item xs={6} md={6}>
      <img src={certificate1} alt='ASTRA 2024 Event' style={{ width: '100%', borderRadius: '8px' }} />
    </Grid>
  </Grid>

  <Divider />
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    I was the Overall Incharge for two major events organized by the Department of Agricultural
    Engineering — SYNERGY 2025, a national-level symposium, and ASTRA 2024, an international paper
    conference. These experiences involved managing teams, handling event logistics, coordinating with
    speakers and participants, and ensuring the smooth execution of large-scale academic gatherings.
    They have strengthened my skills in time management, effective communication, critical thinking,
    and leadership.
  </Typography>
  <Divider />

  <Typography variant="h6">🎯 Personal Skills & Hobbies</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    I value teamwork, leadership, and adaptability as much as technical proficiency. My hobbies —
    chess, home gardening, and traveling — not only keep me balanced but also fuel my creativity and
    problem-solving mindset.
  </Typography>
  <Divider />

  <Typography variant="h6">📜 Patents & Future Goals</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    Currently, I am developing and refining innovations such as the Automated Multi-Vegetable Transplanter
    and the Semi-Automated Multi-Purpose Agri Bot, with the goal of patenting and eventually commercializing them.
    My long-term vision is to contribute meaningfully to agricultural research and development, focusing on
    affordable, sustainable technologies that directly benefit farmers and the environment.
  </Typography>
  <Divider />

  <Typography variant="h6">🌟 Closing Note</Typography>
  <Typography sx={{ fontFamily:'times new roman', textAlign:'justify' }}>
    From designing agri-machines and smart farming systems to leading clubs and organizing high-impact events,
    every step of my journey has been aimed at creating a positive change in agriculture. This blog will be my
    space to share my experiences, insights, and ideas, and to inspire others who share the dream of transforming
    agriculture through innovation. If you are passionate about agri-tech and sustainability, you’re in the right
    place — because the next big agricultural breakthrough might just start here. 🌱
  </Typography>
  <Divider />
</Container>
);
};

export default Myselfblog;