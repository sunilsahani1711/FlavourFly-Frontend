import React from "react";
import { useParams } from "react-router-dom";
import { AllProductsData } from "../utils/AllProductsData";
import { outletsData } from "../utils/OutletsData";
import styled from "styled-components";
import { Card, CardContent, CardMedia, Typography, Grid } from "@mui/material";

const Container = styled.div`
  padding: 40px 20px 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Heading = styled.h2`
  text-align: center;
  font-size: 28px;
  color: #d32f2f;
  margin-bottom: 30px;
`;

const OutletInfo = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const ProductCard = styled(Card)`
  background-color: #fafafa;
  transition: 0.3s;
  &:hover {
    transform: scale(1.02);
  }
`;

const OutletMenu = () => {
  const { city, outletName } = useParams();

  // Find the clicked outlet
  const selectedOutlet = outletsData.find(
    (outlet) =>
      outlet.name.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9\-]/g, "") === outletName
  );

  // For now, show all products. Later you can filter if needed.
  const productsToShow = AllProductsData;

  if (!selectedOutlet) {
    return <Heading>Outlet not found</Heading>;
  }

  return (
    <Container>
      <Heading>{selectedOutlet.name} Menu</Heading>

      <OutletInfo>
        <Typography variant="subtitle1">{selectedOutlet.address}</Typography>
        <Typography variant="subtitle2">📞 {selectedOutlet.phone}</Typography>
        <Typography variant="subtitle2">🕒 {selectedOutlet.timing}</Typography>
      </OutletInfo>

      <Grid container spacing={4}>
        {productsToShow.map((item) => (
          <Grid item xs={12} sm={6} md={3} key={item._id}>
            <ProductCard>
              <CardMedia
                component="img"
                height="180"
                image={item.img}
                alt={item.name}
              />
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  {item.name}
                </Typography>
                <Typography variant="body2">{item.desc}</Typography>
                <Typography variant="subtitle1" color="primary">
                  ₹{item.price}
                </Typography>
              </CardContent>
            </ProductCard>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default OutletMenu;
