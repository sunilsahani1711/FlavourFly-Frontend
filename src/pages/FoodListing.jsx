import React, { useEffect, useState } from "react";
import styled from "styled-components";
import ProductCard from "../components/cards/ProductsCard";
import { filter } from "../utils/data";
import { CircularProgress, Slider } from "@mui/material";
// import { getAllProducts } from "../api";
import { getAllProducts } from "../api/mockApi";   //This is for the offline development
import Footer from "../components/Footer";
import { AllProductsData } from "../utils/AllProductsData";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 130px;
  // overflow-y: scroll;
  display: flex;
  // align-items: center;
  flex-direction: row;
  gap: 30px;
  @media (max-width: 700px) {
    flex-direction: column;
    padding: 20px 12px;
  }  
  background: ${({ theme }) => theme.bg};
`;
const Filters = styled.div`
position: sticky;
top: 75px;
align-self: flex-start; //  Keeps it from stretching
height: fit-content;     //  Prevents overflow issues
background: ${({ theme }) => theme.bg}; // Optional for better contrast
padding: 20px 16px;
flex: 1;
width: 100%;
max-width: 300px;

@media (max-width: 700px) {
  position: static;     // Disable sticky on small screens
  max-width: 440px;
`;
const Menu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
const Products = styled.div`
  flex: 1;
  padding: 20px 0px;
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

const FilterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 12px;
`;
const Title = styled.div`
  font-size: 20px;
  font-weight: 500;
`;
const Item = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;
const Selectableitem = styled.div`
  cursor: pointer;
  display: flex;
  border: 1px solid ${({ theme }) => theme.text_secondary + 50};
  color: ${({ theme }) => theme.text_secondary + 90};
  border-radius: 8px;
  padding: 2px 8px;
  font-size: 16px;
  width: fit-content;
  ${({ selected, theme }) =>
    selected &&
    `
  border: 1px solid ${theme.text_primary};
  color: ${theme.text_primary};
  background: ${theme.text_primary + 30};
  font-weight: 500;
  `}
`;
const NoResultMessage = styled.div`
  font-size: 18px;
  color: #999;
  text-align: center;
  padding: 40px 0px;
  width: 100%;
`;


const FoodListing = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [priceRange, setPriceRange] = useState([0, 1000]); // Default price range
  const [selectedCategories, setSelectedCategories] = useState([]); // Default selected categories

  const getFilteredProductsData = async () => {
    setLoading(true);
    // Call the API function for filtered products 
    await getAllProducts(
      selectedCategories.length > 0
        ? `minPrice=${priceRange[0]}&maxPrice=${priceRange[1]
        }&categories=${selectedCategories.join(",")}`
        : `minPrice=${priceRange[0]}&maxPrice=${priceRange[1]}`
    ).then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  };

  useEffect(() => {
    getFilteredProductsData();
  }, [priceRange, selectedCategories]);

  return (
    <>
      <Container>
        <Filters>
          <Menu>
            {filter.map((filters) => (
              <FilterSection>
                <Title>{filters.name}</Title>
                {filters.value === "price" ? (
                  <Slider
                  value={[0, priceRange[1]]}
                  min={0}
                  max={1000}
                  disableSwap
                  onChange={(e, newValue) => {
                    const rightValue = newValue[1];
                    if (rightValue >= 100) {
                      setPriceRange([0, rightValue]);
                    }
                  }}
                  valueLabelDisplay="auto"
                  marks={[
                    { value: 0, label: "₹0" },
                    { value: 100, label: "" },
                    { value: 1000, label: "₹1000" },
                  ]}
                />
                
                ) : filters.value === "category" ? (
                  <Item>
                    {filters.items.map((item) => (
                      <Selectableitem
                        key={item}
                        selected={selectedCategories.includes(item)}
                        onClick={() =>
                          setSelectedCategories((prevCategories) =>
                            prevCategories.includes(item)
                              ? prevCategories.filter(
                                (category) => category !== item
                              )
                              : [...prevCategories, item]
                          )
                        }
                      >
                        {item}
                      </Selectableitem>
                    ))}
                  </Item>
                ) : null}
              </FilterSection>
            ))}
          </Menu>
        </Filters>
        <Products>
          <CardWrapper>
            {loading ? (
              <CircularProgress />
            ) : products.length > 0 ? (
              products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))
            ) : (
              <NoResultMessage>No products found for selected filters...</NoResultMessage>
            )}
          </CardWrapper>

        </Products>
      </Container>
      <Footer />
    </>
  );
};

export default FoodListing;
