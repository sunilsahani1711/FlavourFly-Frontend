import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { outletsData } from "../utils/OutletsData";
import styled from "styled-components";
import {
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Box,
    useTheme,
    useMediaQuery,
} from "@mui/material";

const Container = styled.div`
  padding: 40px 20px 110px 20px;
  max-width: 1200px;
  margin: 0 auto;

  @media (max-width: 768px) {
    padding: 24px 16px 80px 16px;
  }
`;

const Title = styled(Typography)`
  font-size: clamp(24px, 5vw, 36px);
  font-weight: 600;
  text-align: center;
  margin-bottom: 32px;
  color: #404040;
`;

const StyledCard = styled(Card)`
  height: 100%;
  background-color: #ffffff;
  border-radius: 12px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  &:hover {
    transform: scale(1.02);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }

  @media (max-width: 600px) {
    &:hover {
      transform: none;
    }
  }
`;

const OutletCity = () => {
    const { cityName } = useParams();
    const cityOutlets = outletsData.filter(
        (outlet) => outlet.city.toLowerCase() === cityName.toLowerCase()
    );

    const theme = useTheme();
    const navigate=useNavigate();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <Container>
            <Title style={{ fontSize: '28px', fontWeight: 600, paddingBottom: '30px', color: '#404040', letterSpacing: '0.2px' }}>Outlets in {cityName}</Title>

            {cityOutlets.length > 0 ? (
                <Grid container spacing={3}>
                    {cityOutlets.map((outlet) => (
                        <Grid item xs={12} sm={6} md={4} lg={3} key={outlet.id}>
                            <StyledCard>
                                <CardMedia
                                    component="img"
                                    height="180"
                                    image={outlet.image}
                                    alt={outlet.name}
                                    style={{ objectFit: "cover" }}
                                />
                                <CardContent>
                                    <Typography
                                    style={{
                                        cursor: "pointer",
                                        width: "100%",
                                      }}
                                        variant="h6"  
                                        gutterBottom
                                        color="primary"
                                        fontWeight={600}
                                        onClick={() => navigate( `/outlets/${outlet.city.toLowerCase()}/${outlet.name
                                            .toLowerCase()
                                            .replace(/\s+/g, "")
                                            .replace(/[^a-z0-9\-]/g, "")}`)}
                                    >
                                        {outlet.name}
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Address: {outlet.address}
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        📞Phone: {outlet.phone}
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        🕒Timing: {outlet.timing}
                                    </Typography>
                                </CardContent>
                            </StyledCard>
                        </Grid>
                    ))}
                </Grid>
            ) : (
                <Box textAlign="center" mt={5}>
                    <Typography variant="h6" color="textSecondary">
                        No outlets found in <strong>{cityName}</strong>.
                    </Typography>
                </Box>
            )}
        </Container>
    );
};

export default OutletCity;
