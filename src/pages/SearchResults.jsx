import React from "react";
import { useLocation } from "react-router-dom";
import styled from "styled-components";
import { AllProductsData } from "../utils/AllProductsData";
import ProductsCard from "../components/cards/ProductsCard";

// Styled Components
const Wrapper = styled.div`
  padding: 30px 20px 120px;
  min-height: 100vh;
  background: ${({ theme }) => theme.bg};

  @media (max-width: 768px) {
    padding: 20px 12px 100px;
  }
`;

const Title = styled.h2`
  font-size: 26px;
  font-weight: 600;
  margin-bottom: 30px;
  color: ${({ theme }) => theme.text_primary};
  text-align: center;

  @media (max-width: 768px) {
    font-size: 22px;
  }
`;

const Grid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  justify-content: center;

  @media (max-width: 768px) {
    gap: 20px;
  }
`;

// Query Params Hook
function useQueryParams() {
  const { search } = useLocation();
  return Object.fromEntries(new URLSearchParams(search));
}

// Component
const SearchResults = () => {
  const { query = "", location = "", outlet = "" } = useQueryParams();

  const filteredProducts = AllProductsData.filter((product) => {
    // Match product name
    const matchName = query
      ? product.name.toLowerCase().includes(query.toLowerCase())
      : true; // if no query, match all
  
    // Match availability by city or outlet
    const matchAvailability = product.availability?.some((entry) => {
      const cityMatch = location
        ? entry.city.toLowerCase() === location.toLowerCase()
        : true;
  
      const outletMatch = location
        ? entry.outlets?.some((o) =>
            o.toLowerCase().includes(location.toLowerCase())
          )
        : true;
  
      return cityMatch || outletMatch;
    });
  
    return matchName && matchAvailability;
  });
  
  
  
  
  

  return (
    <Wrapper>
      <Title>
        Search results for "{query}"
        {location && ` in ${location}`}
        {outlet && ` - ${outlet}`}
      </Title>

      {filteredProducts.length > 0 ? (
        <Grid>
          {filteredProducts.map((product) => (
            <ProductsCard key={product._id} product={product} />
          ))}
        </Grid>
      ) : (
        <Title style={{ fontSize: "18px", color: "#999", marginTop: "50px" }}>
          No matching results found.
        </Title>
      )}
    </Wrapper>
  );
};

export default SearchResults;
