// pages/Account/AccountFavourites.jsx
import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 0px 40px 40px 40px;
  width: 100%;
`;

const TopCentered = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  margin-bottom: 10px;
  color: ${({ theme }) => theme.text_primary};
`;

const Message = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
`;

const List = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
`;

const Card = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
  }
`;

const Img = styled.img`
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 8px;
`;

const Name = styled.h4`
  margin: 12px 0 6px;
  color: ${({ theme }) => theme.text_primary};
`;

const Price = styled.p`
font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
`;

const AccountFavourites = () => {
  const [favourites, setFavourites] = useState([]);
  const navigate = useNavigate(); // ← Add this

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("FlavourFly-Favs")) || [];
    setFavourites(stored);
  }, []);

  return (
    <Container>
      {favourites.length === 0 ? (
        <TopCentered>
          <Title>Your Favourites</Title>
          <Message>No favourite items found.</Message>
        </TopCentered>
      ) : (
        <>
          <Title>Your Favourites</Title>
          <List>
            {favourites.map((item) => (
              <Card key={item._id} onClick={() => navigate(`/menu/${item._id}`)}>
                <Img src={item.img} alt={item.name} />
                <Name>{item.name}</Name>
                <Price>₹{item.price?.org || item.price}</Price>
              </Card>
            ))}
          </List>
        </>
      )}
    </Container>
  );
};

export default AccountFavourites;
