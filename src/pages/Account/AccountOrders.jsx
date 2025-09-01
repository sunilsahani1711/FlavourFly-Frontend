import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  padding: 0px 40px 40px 40px;
  width: 100%;
  background: ${({ theme }) => theme.bg};
`;

const TopCentered = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 60px;
`;

const Title = styled.h2`
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 10px;
`;

const Message = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
`;

const OrderItems = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const OrderCard = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 16px 20px;
  margin-bottom: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  border: 1px solid rgba(0, 0, 0, 0.06);
  font-family: ${({ theme }) => theme.font || "'Inter', sans-serif"};
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 12px;
`;

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  line-height: 1.6;
  font-weight: 400;
  font-family: ${({ theme }) => theme.font || "'Inter', sans-serif"};
`;

const Label = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
`;

const Value = styled.span`
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
`;

const Divider = styled.hr`
  margin: 10px 0;
  border: none;
  border-top: 1px dashed ${({ theme }) => theme.border};
  opacity: 0.6;
`;

const TrackButton = styled.button`
  margin-top: 14px;
  background: ${({ theme }) => theme.primary};
  color: white;
  border: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  align-self: flex-end;
  transition: all 0.2s ease;
  &:hover {
    opacity: 0.9;
  }
`;

const AccountOrders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("FlavourFly-Orders")) || [];
    setOrders(savedOrders);
  }, []);

  return (
    <Container>
      {orders.length === 0 ? (
        <TopCentered>
          <Title>Your Orders</Title>
          <Message>No orders found.</Message>
        </TopCentered>
      ) : (
        <>
          <Title>Your Orders</Title>
          {[...orders].reverse().map((order, idx) => {
            const subtotal = order.total;
            const gst = +(subtotal * 0.05).toFixed(2);
            const packaging = 10;
            const grandTotal = subtotal + gst + packaging;

            return (
              <OrderCard key={idx}>
                <OrderHeader>
                  <span>
                    <strong style={{ color: "#007BFF" }}>Order ID:</strong>{" "}
                    {order.orderId || `FF${idx + 1001}`}
                  </span>
                  <span
                    style={{
                      color:
                        order.status === "Delivered"
                          ? "#28a745" // green
                          : order.status === "Cancelled"
                            ? "#dc3545" // red
                            : "#6c757d", // yellow
                      fontWeight: 500,
                    }}
                  >
                    Status: {order.status || "Pending"}
                  </span>
                </OrderHeader>

                <OrderItems>
                  {order.items.map((item) => (
                    <Item key={item._id}>
                      <Label>
                        {item.name} × {item.quantity || 1}
                      </Label>
                      <Value>
                        ₹
                        {(item.price?.org || item.price) * (item.quantity || 1)}
                      </Value>
                    </Item>
                  ))}

                  <Divider />

                  <Item>
                    <Label>Subtotal</Label>
                    <Value>₹{subtotal}</Value>
                  </Item>
                  <Item>
                    <Label>GST (5%)</Label>
                    <Value>₹{gst}</Value>
                  </Item>
                  <Item>
                    <Label>Packaging Charges</Label>
                    <Value>₹{packaging}</Value>
                  </Item>

                  <Divider />

                  <Item>
                    <Label>Total</Label>
                    <Value style={{ fontWeight: 600, fontSize: "18px" }}>
                      ₹{grandTotal}
                    </Value>
                  </Item>

                  <TrackButton
                    onClick={() =>
                      navigate(`/account/track-order/${order.orderId || idx}`)
                    }
                  >
                    Track Order
                  </TrackButton>
                </OrderItems>
              </OrderCard>
            );
          })}
        </>
      )}
    </Container>
  );
};

export default AccountOrders;
