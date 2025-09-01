import React, { useState } from "react";
import styled from "styled-components";
import { TextField, Button, Typography } from "@mui/material";
import Footer from "../components/Footer";

const Container = styled.div`
  padding: 45px 20px 80px 20px;
  max-width: 800px;
  margin: 0 auto;
  background-color: ${({ theme }) => theme.bg};
`;

const Title = styled(Typography)`
  font-size: 32px;
  font-weight: bold;
  margin-bottom: 20px;
`;

const Description = styled(Typography)`
  font-size: 16px;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 32px;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Support = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    orderId: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Our support team will get back to you soon.");
    setFormData({ name: "", email: "", orderId: "", message: "" });
  };

  return (
    <>
      <Container>
        <Title>Need Help?</Title>
        <Description>
          We're here to help with your food orders, payments, or account issues.
          Please fill in the form below and our team will respond as soon as possible.
        </Description>
        <Form onSubmit={handleSubmit}>
          <TextField
            label="Full Name"
            variant="outlined"
            fullWidth
            required
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          <TextField
            label="Email Address"
            variant="outlined"
            type="email"
            fullWidth
            required
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <TextField
            label="Order ID (optional)"
            variant="outlined"
            fullWidth
            name="orderId"
            value={formData.orderId}
            onChange={handleChange}
          />
          <TextField
            label="Your Message"
            variant="outlined"
            multiline
            rows={4}
            fullWidth
            required
            name="message"
            value={formData.message}
            onChange={handleChange}
          />
          <Button type="submit" variant="contained" color="primary">
            Submit Request
          </Button>
        </Form>
      </Container>
      <Footer />
    </>
  );
};

export default Support;
