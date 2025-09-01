import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { category } from "../utils/data";
import HeaderImage from "../utils/Images/Header.png";
import ProductCategoryCard from "../components/cards/ProductCategoryCard";
import ProductsCard from "../components/cards/ProductsCard";
// import { getAllProducts } from "../api";
import { getAllProducts } from "../api/mockApi";  //This is for the offline development
import { CircularProgress } from "@mui/material";
import Footer from "../components/Footer";
import OurServices from "../components/OurServices";
import WhatTheySay from "../components/WhatTheySay";
import { AllProductsData } from "../utils/AllProductsData"; 
import Banner from "../components/Banner"; 
import CategoryCarousel from "../components/CategoryCarousel";

const Container = styled.div`
  width: 100%;
  padding: 20px 30px 70px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 30px;
  background: ${({ theme }) => theme.bg};

  @media (max-width: 768px) {
    padding: 20px 12px 60px;
  }
`;

const Section = styled.div`
  width: 100%;
  max-width: 1300px;
  margin: 0 auto;
  padding: 32px 16px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Img = styled.img`
  width: 100%;
  max-width: 1200px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 600;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #1c1c1c;

  @media (max-width: 768px) {
    font-size: 22px;
    text-align: center;
  }
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: center;

  @media (max-width: 760px) {
    gap: 16px;
  }
`;

const Home = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);

  const getProducts = async () => {
    setLoading(true);
    await getAllProducts().then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Banner />
      <Container>
        <Section>
          <Title>Food Categories</Title>
          <CategoryCarousel />
        </Section>

        <Section>
          <Title>Most Popular</Title>
          {loading ? (
            <CircularProgress />
          ) : (
            <CardWrapper>
              {AllProductsData.map((product) => (
                <ProductsCard product={product} />
              ))}
            </CardWrapper>
          )}
        </Section>
        <OurServices />
        <WhatTheySay />
      </Container>
      <Footer />
    </>
  );
};

export default Home;
