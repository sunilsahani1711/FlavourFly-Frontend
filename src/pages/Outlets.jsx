import React, { useState } from "react";
import styled from "styled-components";
import Footer from "../components/Footer";
import { Typography, Card, CardContent, CardMedia, Grid } from "@mui/material";
import { outletsData } from "../utils/OutletsData";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 40px 20px 110px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled(Typography)`
  font-size: 52px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
`;

const OutletCard = styled(Card)`
  background-color: #f5f5f5;
  transition: 0.3s;
  &:hover {
    transform: scale(1.02);
  }
`;

const Outlets = () => {
  const [outlets] = useState(outletsData);
  const navigate = useNavigate();

  return (
    <>
      <Container>
        <Title style={{ fontSize: '28px', fontWeight: 600, paddingBottom: '30px', color: '#404040', letterSpacing: '0.2px' }}>Our Franchise Outlets</Title>
        <Grid container spacing={4}>
          {outlets.map((outlet) => (
            <Grid item xs={12} sm={6} md={3} key={outlet.id}>
              <OutletCard style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={outlet.image}
                  alt={outlet.name}
                />
                <CardContent style={{
                  flexGrow: 1,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "16px",
                  height: "80px",
                }}>
                  {/* <Typography variant="h6" gutterBottom >
                    {outlet.name}
                  </Typography> */}
                  <Typography
                    variant="h6"
                    style={{
                      cursor: "pointer",
                      color: "#d32f2f",
                      fontWeight: 600,
                      textAlign: "center",
                      width: "100%",
                    }}
                    onClick={() => navigate(`/outlets/${outlet.city.toLowerCase()}`)}
                  >
                    {outlet.city}
                  </Typography>
                  {/* <Typography variant="body2" color="textSecondary">
                    Address: {outlet.address}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Phone: {outlet.phone}
                  </Typography>
                  <Typography variant="body2" color="textSecondary">
                    Timing: {outlet.timing}
                  </Typography> */}
                </CardContent>
              </OutletCard>
            </Grid>
          ))}
        </Grid>
      </Container>
      <Footer />
    </>
  );
};

export default Outlets;
