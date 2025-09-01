import React from "react";
import styled from "styled-components";

const Container = styled.div`
  padding: 0 40px 40px 40px;
  width: 100%;
  background: ${({ theme }) => theme.bg};
`;

const Title = styled.h2`
  font-size: 24px;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 20px;
`;

const OrderCard = styled.div`
  background: ${({ theme }) => theme.card};
  border-radius: 16px;
  padding: 24px;
  border: 1px solid ${({ theme }) => theme.border + "33"};
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
  margin-bottom: 24px;
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const OrderId = styled.span`
  font-size: 16px;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
`;

const StatusText = styled.span`
  font-size: 14px;
  font-weight: 600;
  color: #ff5a5f;
`;

const ProgressBar = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`;

const Step = styled.div`
  flex: 1;
  text-align: center;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    top: 14px;
    left: 50%;
    height: 2px;
    width: 100%;
    background: ${({ active }) => (active ? "#ff5a5f" : "#ccc")};
    z-index: -1;
  }

  &:last-child::after {
    display: none;
  }
`;

const Circle = styled.div`
  height: 28px;
  width: 28px;
  border-radius: 50%;
  background: ${({ active }) => (active ? "#ff5a5f" : "#ccc")};
  margin: 0 auto;
  margin-bottom: 8px;
`;

const StepLabel = styled.div`
  font-size: 13px;
  color: ${({ active }) => (active ? "#ff5a5f" : "#888")};
  font-weight: ${({ active }) => (active ? 600 : 400)};
`;

const TrackOrder = () => {
  // Sample order tracking status
  const order = {
    orderId: "FF123456789",
    currentStep: 2, // 0: Ordered, 1: Preparing, 2: Out for Delivery, 3: Delivered
    steps: ["Ordered", "Preparing", "Out for Delivery", "Delivered"],
  };

  return (
    <Container>
      <Title>Track Your Order</Title>
      <OrderCard>
        <OrderHeader>
          <OrderId>Order ID: {order.orderId}</OrderId>
          <StatusText>Status: {order.steps[order.currentStep]}</StatusText>
        </OrderHeader>

        <ProgressBar>
          {order.steps.map((step, index) => (
            <Step key={step} active={index <= order.currentStep}>
              <Circle active={index <= order.currentStep} />
              <StepLabel active={index <= order.currentStep}>{step}</StepLabel>
            </Step>
          ))}
        </ProgressBar>
      </OrderCard>
    </Container>
  );
};

export default TrackOrder;

