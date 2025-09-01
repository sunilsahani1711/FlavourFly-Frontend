import React from "react";
import styled from "styled-components";
import { Facebook, Instagram, Twitter, YouTube, Email, Phone } from "@mui/icons-material";
import LogoImgM from "../utils/Images/logo1remove.png";

const FooterWrapper = styled.div`
  background-color: #e8e5dc;
`;

const FooterContainer = styled.footer`
  background-color: #e8e5dc;
  color: ${({ theme }) => theme.text_primary || "#333"};
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 130px;
  padding:35px 180px 30px 180px;
`;

const Section = styled.div`
  flex: 1;
  min-width: 200px;
`;

const Logo = styled.h2`
  font-family: 'Lobster', cursive;
  font-size: 28px;
  position:relative;
  left:-11px;
  color: ${({ theme }) => theme.primary || "#ff6f00"};
`;

const Link = styled.a`
  display: block;
  margin: 8px 0;
  color: ${({ theme }) => theme.text_secondary || "#555"};
  text-decoration: none;
  font-size: 14px;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 16px;
  margin-top: 12px;

  a {
    color: #f53131; /* Theme primary color */
    transition: color 0.3s ease;

    &:hover {
      color: #c63028; /* Darker shade on hover */
    }

    svg {
      font-size: 24px;
    }
  }
`;



const ContactItem = styled.div`
  display: flex;
  align-items: center;
  margin: 6px 0;
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  svg {
    margin-right: 8px;
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid #757063;
  margin-top: 40px;
  margin-left:180px;
  margin-right:180px;
`;

const Copyright = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary || "#777"};
  text-align: center;
  padding-top: 5px;
  padding-bottom:13px;
`;

const LogoM = styled.img`
  height: 50px;
  position:relative;
  top:10px;
`;

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterContainer>
        <Section>
          <Logo> <LogoM src={LogoImgM} />FlavourFly</Logo>
          <p>Delivering flavors to your doorstep — fresh, fast, and hot!</p>
          <SocialIcons>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <Facebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <Instagram />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <Twitter />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <YouTube />
            </a>
          </SocialIcons>
        </Section>

        <Section>
          <h4>Quick Links</h4>
          <Link href="/about">About Us</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/faq">FAQs</Link>
          <Link href="/terms">Terms & Conditions</Link>
        </Section>

        <Section>
          <h4>Contact Us</h4>
          <ContactItem><Phone /> +91 9876543210</ContactItem>
          <ContactItem><Email /> support@flavourfly.com</ContactItem>
          <ContactItem>📍  Noida, Uttar Pradesh</ContactItem>
        </Section>
      </FooterContainer>
      <Divider />
      <Copyright>
        © {new Date().getFullYear()} FlavourFly. All rights reserved.
      </Copyright>
    </FooterWrapper>
  );
};

export default Footer;
