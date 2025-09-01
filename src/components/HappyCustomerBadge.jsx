import React from "react";
import styled from "styled-components";
import { FaStar } from "react-icons/fa";
import img1 from "../utils/Images/h2.jpg";
import img2 from "../utils/Images/h1.jpg";
import img3 from "../utils/Images/h3.jpg";

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  font-family: "Poppins", sans-serif;
  margin-top: 20px;

  @media (max-width: 480px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Avatars = styled.div`
  display: flex;
  align-items: center;
  margin-right: 12px;

  img {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 2px solid #fff;
    object-fit: cover;
    margin-left: -10px;

    &:first-child {
      margin-left: 0;
    }
  }
`;

const Info = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.span`
  font-weight: 600;
  font-size: 15px;
  color: #222;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;

  svg {
    color: #f4b400;
    margin-right: 5px;
  }

  span {
    font-weight: 500;
    margin-right: 5px;
  }

  small {
    color: #888;
  }
`;

const HappyCustomerBadge = () => {
  return (
    <Wrapper>
      <Avatars>
        <img src={img1} alt="User 1" />
        <img src={img2} alt="User 2" />
        <img src={img3} alt="User 3" />
      </Avatars>
      <Info>
        <Title>Our Happy Customer</Title>
        <Rating>
          <FaStar />
          <span>4.8</span>
          <small>(12.5k Review)</small>
        </Rating>
      </Info>
    </Wrapper>
  );
};

export default HappyCustomerBadge;
