// src/pages/NotFoundPage.jsx
import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";

const Container = styled.div`
  padding: 80px 40px;
  min-height: 80vh;
  background: ${({ theme }) => theme.bg};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const Title = styled.h1`
  font-size: 64px;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 20px;
`;

const Subtitle = styled.p`
  font-size: 20px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 30px;
`;

const HomeLink = styled(Link)`
  padding: 12px 28px;
  background-color: ${({ theme }) => theme.primary || "#ff5a5f"};
  color: white;
  font-weight: 600;
  font-size: 16px;
  border-radius: 8px;
  text-decoration: none;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${({ theme }) => theme.primaryDark || "#e14a4e"};
  }
`;

const NotFoundPage = () => {
  return (
    <Container>
      <Title>404</Title>
      <Subtitle>Oops! The page you are looking for does not exist.</Subtitle>
      <HomeLink to="/">Go back home</HomeLink>
    </Container>
  );
};

export default NotFoundPage;
