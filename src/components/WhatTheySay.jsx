import React from "react";
import styled from "styled-components";
import { Rating } from "@mui/material";
import Slider from "react-slick";
import img from "../utils/Images/WhatTheySay.jpg";

// === Styled Components ===
const Section = styled.div`
  width: 100%;
  max-width: 1200px;
  display: flex;
  gap: 40px;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  background: ${({ theme }) => theme.bg};
`;

const Left = styled.div`
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
`;

const Image = styled.img`
  width: 100%;
  max-width: 450px;
  border-radius: 16px;
  object-fit: cover;
`;

const Right = styled.div`
  flex: 1;
  min-width: 300px;
  display: flex;
  flex-direction: column;
  gap: 12px; /* Reduced from 20px to 12px */
`;


const Subtitle = styled.div`
  font-size: 14px;
  color: #f73a25;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 4px; /* Add margin below */
`;

const Title = styled.h2`
  font-size: 32px;
  color: ${({ theme }) => theme.text_primary};
  margin-top: 0; /* Ensure there's no extra space above */
`;


const Card = styled.div`
  background-color: ${({ theme }) => theme.bg_light || "#f9f9f9"};
  padding: 24px;
  border-radius: 15px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const ReviewText = styled.p`
  font-size: 16px;
  font-style: italic;
  color: ${({ theme }) => theme.text_secondary};
`;

const Reviewer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const Avatar = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
`;

const ReviewerDetails = styled.div`
  display: flex;
  flex-direction: column;
`;

const ReviewerName = styled.div`
  font-weight: 600;
  font-size: 16px;
  color: ${({ theme }) => theme.text_primary};
`;

// === Component ===
const WhatTheySay = () => {
  const reviews = [
    {
      message: "Great service, fantastic food. Love the design and ease of the app too!",
      name: "Mark Smith",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 5,
    },
    {
      message: "Fast delivery and delicious meals! I order every week.",
      name: "Aisha Patel",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 4,
    },
    {
      message: "Highly recommended. The user experience is very smooth!",
      name: "Rahul Mehta",
      avatar: "https://randomuser.me/api/portraits/men/76.jpg",
      rating: 5,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4000,
    speed: 800,
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <Section>
      <Left>
        <Image src={img} alt="Delivery Person" />
      </Left>
      <Right>
        <Subtitle>OUR REVIEWS</Subtitle>
        <Title>What They Say?</Title>
        <Slider {...settings}>
          {reviews.map((review, index) => (
            <Card key={index}>
              <ReviewText>“{review.message}”</ReviewText>
              <Reviewer>
                <Avatar src={review.avatar} alt={review.name} />
                <ReviewerDetails>
                  <ReviewerName>{review.name}</ReviewerName>
                  <Rating value={review.rating} readOnly size="small" />
                </ReviewerDetails>
              </Reviewer>
            </Card>
          ))}
        </Slider>
      </Right>
    </Section>
  );
};

export default WhatTheySay;
