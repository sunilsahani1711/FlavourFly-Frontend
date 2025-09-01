// pages/Account/AccountIndex.jsx
import React from "react";
import styled from "styled-components";

const Wrapper = styled.div`
  text-align: center;
  padding: 40px;
`;

const Title = styled.h2`
  font-size: 28px;
  margin-bottom: 16px;
  color: ${({ theme }) => theme.text_primary};
`;

const Subtitle = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
`;

const AccountIndex = () => {
  return (
    <Wrapper>
      <Title>Welcome to your Profile</Title>
      <Subtitle>Please select an option from the sidebar to continue.</Subtitle>
    </Wrapper>
  );
};

export default AccountIndex;
