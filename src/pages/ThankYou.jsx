import React from "react";
import styled from "styled-components";
import { CheckCircle } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  height: 100vh;
  background: ${({ theme }) => theme.bg};
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;

const Card = styled.div`
  max-width: 500px;
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  padding: 40px 30px;
  text-align: center;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.05);
`;

const IconWrapper = styled.div`
  color: ${({ theme }) => theme.success || "#4CAF50"};
  margin-bottom: 20px;
`;

const Title = styled.h1`
  font-size: 28px;
  color: ${({ theme }) => theme.primary};
  margin-bottom: 12px;
`;

const Message = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 24px;
`;

const Button = styled.button`
  padding: 12px 20px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: background 0.3s ease;

  &:hover {
    background: ${({ theme }) => theme.primary + "cc"};
  }
`;

const ThankYou = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <Card>
        <IconWrapper>
          <CheckCircle sx={{ fontSize: 64 }} />
        </IconWrapper>
        <Title>Thank You!</Title>
        <Message>
          Your payment was successful and your order has been placed.
          <br />
          We’ll send you a confirmation email shortly.
        </Message>
        <Button onClick={() => navigate("/")}>Go Back to Home</Button>
      </Card>
    </Container>
  );
};

export default ThankYou;
