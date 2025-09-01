import React from "react";
import styled from "styled-components";
import {
  LocalDining,
  DeliveryDining,
  SupportAgent,
} from "@mui/icons-material";

const Section = styled.section`
  width: 100%;
  padding: 10px 20px 60px 20px;
//   background-color: ${({ theme }) => theme.bg_light || "#f9f9f9"};
  overflow-x: hidden;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: auto;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 12px;
  color: ${({ theme }) => theme.text_primary || "#222"};
  font-family: 'Poppins', sans-serif;
`;

const SubTitle = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary || "#555"};
  margin-bottom: 48px;
  font-family: 'Poppins', sans-serif;
`;

const CardsWrapper = styled.div`
  display: flex;
  justify-content: center;
  gap: 28px; // Reduced from 24px
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
  }
`;


const Card = styled.div`
  flex: 1;
  min-width: 250px;
  max-width: 340px;
  background: #fff;
  padding: 30px 20px;
  border-radius: 12px;
  box-shadow: 0.5 6px 18px rgba(0, 0, 0, 0.05);
  text-align: center;
  background-color: ${({ theme }) => theme.bg_light || "#f9f9f9"};
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
  }
`;

const IconWrapper = styled.div`
  background: ${({ theme }) => theme.primary || "#ff5722"};
  color: white;
  width: 60px;
  height: 60px;
  margin: 0 auto 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  svg {
    font-size: 32px;
  }
`;

const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary || "#222"};
  margin-bottom: 12px;
  font-family: 'Poppins', sans-serif;
`;

const Description = styled.p`
  font-size: 15px;
  color: ${({ theme }) => theme.text_secondary || "#555"};
  font-family: 'Poppins', sans-serif;
`;

const OurServices = () => {
  return (
    <Section>
      <Container>
        <Title>Our Services</Title>
        <SubTitle>
          We are committed to providing the best food experience to our customers.
        </SubTitle>

        <CardsWrapper>
          <Card>
            <IconWrapper>
              <LocalDining />
            </IconWrapper>
            <CardTitle>Freshly Cooked Meals</CardTitle>
            <Description>
              Enjoy hygienic, freshly prepared meals by top-rated chefs and local kitchens.
            </Description>
          </Card>

          <Card>
            <IconWrapper>
              <DeliveryDining />
            </IconWrapper>
            <CardTitle>Fast Delivery</CardTitle>
            <Description>
              Get your food delivered hot and on time, every single time, with our efficient network.
            </Description>
          </Card>

          <Card>
            <IconWrapper>
              <SupportAgent />
            </IconWrapper>
            <CardTitle>24/7 Customer Support</CardTitle>
            <Description>
              Have a query or complaint? Our support team is here for you, round the clock.
            </Description>
          </Card>
        </CardsWrapper>
      </Container>
    </Section>
  );
};

export default OurServices;
