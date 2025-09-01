import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FaMapMarkerAlt, FaShoppingCart, FaBolt, FaStar } from "react-icons/fa";
import riderImage from "../utils/Images/centreImage2.jpg";
import HappyCustomerBadge from "./HappyCustomerBadge";

const HeroWrapper = styled.section`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  padding: 80px 60px 90px 60px;
  background: #fff8f6;
  font-family: "Poppins", sans-serif;
  gap: 40px;
  min-height: 660px;

  @media (max-width: 1024px) {
    padding: 60px 30px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    padding: 40px 20px;
    text-align: center;
    gap: 50px;
  }
`;

const Left = styled.div`
  flex: 1;
  min-width: 300px;
  max-width: 600px;

  @media (max-width: 768px) {
    order: 2;
  }
`;

const Tagline = styled.div`
  color: #e44434;
  font-weight: 600;
  margin-bottom: 12px;
  font-size: 16px;
`;

const Title = styled.h1`
  font-size: 3.2rem;
  line-height: 1.3;
  font-weight: 800;
  margin-bottom: 22px;
  color: #1c1c1c;

  span {
    color: #e44434;
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
  }
`;

const Description = styled.p`
  font-size: 17px;
  color: #4f4f4f;
  margin-bottom: 30px;
  max-width: 480px;

  @media (max-width: 768px) {
    margin: 0 auto 30px;
  }
`;

const LocationRow = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 24px;
  font-size: 15px;
  color: #333;

  svg {
    margin-right: 8px;
    color: #e44434;
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const CTAButton = styled.button`
  background-color: #e44434;
  color: #fff;
  font-size: 16px;
  padding: 12px 28px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 30px;
  font-weight: 500;
  transition: background 0.3s;

  &:hover {
    background-color: #c63028;
  }
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  position: relative;
  min-width: 300px;
  top:-40px;

  @media (max-width: 768px) {
    order: 1;
    top:0px;
  }
`;

const CircleWrapper = styled.div`
  position: relative;
  width: 320px;
  height: 320px;

  @media (max-width: 768px) {
    width: 240px;
    height: 240px;
  }

  @media (max-width: 480px) {
    width: 200px;
    height: 200px;
  }
`;

const CircleImage = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  background: #f0f0f0;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.33);
  transition: box-shadow 0.3s ease-in-out;

  &:hover {
    box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
  }
`;

const RiderImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s ease-in-out;

  &:hover {
    transform: scale(1.08);
  }
`;

const Badge = styled.div`
  position: absolute;
  background: white;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  display: flex;
  align-items: center;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.15);
  transition: all 0.3s;
  cursor: default;
  white-space: nowrap;

  svg {
    margin-right: 6px;
    color: #e44434;
  }

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 14px rgba(0, 0, 0, 0.25);
  }

  &.top-right {
    top: 12px;
    right: -20px;

    @media (max-width: 768px) {
      right: 0px;
      top: -10px;
    }
  }

  &.bottom-left {
    bottom: 70px;
    left: -40px;

    @media (max-width: 768px) {
      left: 0;
      bottom: 60px;
    }
  }

  &.bottom-right {
    bottom: 15px;
    right: -30px;

    @media (max-width: 768px) {
      right: 0;
      bottom: 5px;
    }
  }
`;

const Banner = () => {
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/menu");
  };

  return (
    <HeroWrapper>
      <Left>
        <Tagline>🍒 People trust us</Tagline>
        <Title>
          Get <span>Your</span> Food <br />
          <span>Delivered</span> in Minutes
        </Title>
        <Description>
          {/* Enter your location to explore your nearest restaurants or get deliver foods & enjoy
          Happy foodie life. */}
          {/* Enter your location to explore top restaurants near you. Order your favorite meals with ease and enjoy fast, reliable service. */}
          Enter your location to explore nearby restaurants, get food delivered, and enjoy a happy foodie life.
        </Description>
        <LocationRow>
          <FaMapMarkerAlt />
          New Delhi, India
        </LocationRow>
        <CTAButton onClick={handleClick}>Find Foods</CTAButton>
        <HappyCustomerBadge />
      </Left>

      <Right>
        <CircleWrapper>
          <CircleImage>
            <RiderImg src={riderImage} alt="Food delivery rider" />
          </CircleImage>
          <Badge className="top-right">
            <FaStar /> Quality Food
          </Badge>
          <Badge className="bottom-left">
            <FaShoppingCart /> Easy to Order
          </Badge>
          <Badge className="bottom-right">
            <FaBolt /> Fastest Delivery
          </Badge>
        </CircleWrapper>
      </Right>
    </HeroWrapper>
  );
};

export default Banner;
