import React from "react";
import styled from "styled-components";
import { useParams } from "react-router-dom";
import { AllProductsData } from "../utils/AllProductsData";
import ProductsCard from "../components/cards/ProductsCard";

// Styled Components
const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 130px;
  background: ${({ theme }) => theme.bg};
  min-height: 100vh;

  @media (max-width: 768px) {
    padding: 16px 12px;
  }
`;

const Heading = styled.h4`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  padding-left:50px;
  display:flex;
  align-items: center;
  text-transform: capitalize;
  color: ${({ theme }) => theme.text_primary};

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

const CardWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  justify-content: center;

  @media (max-width: 768px) {
    gap: 20px;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: center;
  }
`;

const NoResult = styled.p`
  font-size: 18px;
  color: #888;
  margin-top: 40px;
  text-align: center;
`;


// Component
const Menu = () => {
  const { category } = useParams();

  const filteredProducts = AllProductsData.filter((product) =>
    product.category.some((cat) => cat.toLowerCase() === category.toLowerCase())
  );

  return (
    <Container>
      <Heading>{category} Items</Heading>
      {filteredProducts.length > 0 ? (
        <CardWrapper>
          {filteredProducts.map((item) => (
            <ProductsCard key={item._id} product={item} />
          ))}
        </CardWrapper>
      ) : (
        <NoResult>No items found for "{category}"</NoResult>
      )}
    </Container>
  );
};

export default Menu;
