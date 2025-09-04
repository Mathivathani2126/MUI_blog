// src/components/Techblog.js
import React from "react";
import { Box, Card, CardMedia, CardContent, Typography } from "@mui/material";

const Techblog = () => {
  return (
    <Box
      sx={{
        backgroundColor: "lavenderblush",
        py: 6,                  
        px: 2,
        display: "flex",
        justifyContent: "center",
        backgroundImage: 'url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeX4Ig-bEsCh8edu0LRKyf_66t_sUih8Ib0874sz_o9U_qjrdtiStmfmhjwQnZOSCZLaI&usqp=CAU")',
      }}
    >
      <Card
        sx={{
          width: "100%",
          maxWidth: 900,
          borderRadius: 3,
          boxShadow: 4,
          overflow: "hidden",
        }}
      >
        {/* Image at top */}
        <CardMedia
          component="img"
          height="320"
          image="https://www.technewsworld.com/wp-content/uploads/sites/3/2025/07/Insane-AI.jpg"
          alt="Techblog Hero"
          sx={{ objectFit: "cover" }}
        />

        {/* Content inside the box */}
        <CardContent sx={{ background: "rgba(255,255,255,0.9)" }}>
          <Typography
            variant="h4"
            component="h1"
            align="center"
            sx={{ fontWeight: "700", mb: 2, textTransform: "uppercase" }}
          >
            The State of Modern Computing
          </Typography>

          <Typography variant="body1" paragraph>
            There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
          </Typography>

          <Typography variant="body1" paragraph>
           There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. If you are going to use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden in the middle of text. All the Lorem Ipsum generators on the Internet tend to repeat predefined chunks as necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with a handful of model sentence structures, to generate Lorem Ipsum which looks reasonable. The generated Lorem Ipsum is therefore always free from repetition, injected humour, or non-characteristic words etc.
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Published: August 2025
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Techblog;
