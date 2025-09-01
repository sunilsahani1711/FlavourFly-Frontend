import React from "react";
import Slider from "react-slick";
import styled from "styled-components";
import { category } from "../utils/data"; // Assuming this has { name, image } per item
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { useNavigate } from "react-router-dom";


// Custom arrow buttons
const Arrow = styled.div`
  display: flex !important;
  align-items: center;
  justify-content: center;
  background: white;
  color: #e44434;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  box-shadow: 0 3px 8px rgba(0,0,0,0.1);
  z-index: 1;
  cursor: pointer;
`;
const StyledSlider = styled(Slider)`
  .slick-list {
    margin: 100 -15px;
  }
  .slick-slide {
    padding: 100 0px;
  }
`;

const PrevArrow = (props) => (
    <Arrow onClick={props.onClick} style={{ left: "-10px", position: "absolute", top: "35%" }}>
        <FaChevronLeft />
    </Arrow>
);

const NextArrow = (props) => (
    <Arrow onClick={props.onClick} style={{ right: "-10px", position: "absolute", top: "35%" }}>
        <FaChevronRight />
    </Arrow>
);

const Wrapper = styled.div`
  width: 100%;
  padding: 0 100px;
`;


const CategoryBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  padding:30px 50px 0px 50px;
`;

const ImageCircle = styled.div`
  width: 120px;
  height: 120px;
  border-radius: 50%;
  overflow: hidden;
  background: #fff;
  transition: all 0.3s ease;
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.35); /* bottom shadow only */

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25),   /* bottom */
                0 -4px 10px rgba(0, 0, 0, 0.1),   /* top */
                4px 0 10px rgba(0, 0, 0, 0.1),    /* right */
                -4px 0 10px rgba(0, 0, 0, 0.1);   /* left */
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media (max-width: 480px) {
    width: 90px;
    height: 90px;
  }
`;



const Label = styled.p`
  margin-top: 15px;
  font-weight: 500;
  color: #333;
  text-align: center;
`;

const CategoryCarousel = () => {
  const navigate = useNavigate();
    const settings = {
        dots: false,
        infinite: false,
        speed: 400,
        slidesToShow: 5,
        slidesToScroll: 2,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 4 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 2 } },
        ],
        prevArrow: <PrevArrow />,
        nextArrow: <NextArrow />,
    };

    return (
        <Wrapper>
            <StyledSlider {...settings}>
                {category.map((item, index) => (
                    <CategoryBox key={index} onClick={() => navigate(`/${item.name}`)}>
                        <ImageCircle>
                            <img src={item.img} alt={item.name} />
                        </ImageCircle>
                        <Label>{item.name}</Label>
                    </CategoryBox>
                ))}
            </StyledSlider>
        </Wrapper>
    );
};

export default CategoryCarousel;
