import React, { useEffect, useState } from "react";
import styled from "styled-components";
import {
  Add,
  Delete,
  Edit,
  CheckCircleOutline,
} from "@mui/icons-material";
import AddCardModal from "../../components/AddCardModal";
import Visa from "../../utils/Images/PaymentCard/Visa.png";
import Mastercard from "../../utils/Images/PaymentCard/Mastercard.png";
import AmericanExpress from "../../utils/Images/PaymentCard/AmericanExpress.png";
import Rupay from "../../utils/Images/PaymentCard/Rupay.png";
import Unknown from "../../utils/Images/PaymentCard/Unknown.png";

const Container = styled.div`
  padding: 0px 40px 40px 40px;
  width: 100%;
  background: ${({ theme }) => theme.bg};
  min-height: 100vh;
`;

const TitleRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
`;

const Title = styled.h2`
  font-size: 24px;
  color: ${({ theme }) => theme.text_primary};
`;

const AddButton = styled.button`
  background-color: #ff5a5f;
  color: white;
  font-size: 14px;
  font-weight: 500;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    background-color: #e14a4e;
  }
`;

const PaymentList = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
`;

const PaymentCard = styled.div`
  background: ${({ theme }) => theme.card || "#ffffff"};
  border: 1px solid ${({ theme }) => theme.border || "#e0e0e0"};
  border-radius: 16px;
  padding: 24px;
  position: relative;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  }
`;

const Actions = styled.div`
  position: absolute;
  top: 18px;
  right: 18px;
  display: flex;
  gap: 10px;
`;

const CardLine = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.text_secondary};
  margin: 6px 0;
  line-height: 1.5;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Tag = styled.span`
  display: inline-block;
  background-color: ${({ isDefault }) => (isDefault ? "#d1f5d3" : "#f2f2f2")};
  color: ${({ isDefault }) => (isDefault ? "#2e7d32" : "#666")};
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 12px;
  margin-bottom: 10px;
`;

const EmptyState = styled.div`
  margin-top: 80px;
  text-align: center;
  color: ${({ theme }) => theme.text_secondary};
`;

const EmptyMessage = styled.p`
  font-size: 16px;
`;

const SetDefaultButton = styled.button`
  margin-top: 16px;
  padding: 8px 14px;
  font-size: 13px;
  font-weight: 500;
  background-color: ${({ theme }) => theme.primary || "#ff5a5f"};
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${({ theme }) => theme.primaryDark || "#e14a4e"};
  }
`;

const cardLogos = {
  visa: Visa,
  mastercard: Mastercard,
  amex: AmericanExpress,
  rupay: Rupay,
  unknown: Unknown,
};

const maskCardNumber = (number) => {
  if (!number) return "XXXX XXXX XXXX XXXX";
  return "**** **** **** " + number.slice(-4);
};

const detectCardType = (number) => {
  if (!number) return "unknown";
  const num = number.replace(/\D/g, ""); 
  if (/^4/.test(num)) return "visa";
  if (/^5[1-5]/.test(num)) return "mastercard";
  if (/^3[47]/.test(num)) return "amex";
  if (/^(60|65|81|82|508)/.test(num)) return "rupay";
  return "unknown";
};

const AccountPayments = () => {
  const [payments, setPayments] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("FlavourFly-Payments")) || [];
    setPayments(stored);
  }, []);

  const savePayments = (updated) => {
    setPayments(updated);
    localStorage.setItem("FlavourFly-Payments", JSON.stringify(updated));
  };

  const handleSave = (cardData, index) => {
    let updated;
    if (index !== null) {
      updated = payments.map((card, i) => (i === index ? cardData : card));
    } else {
      updated = [...payments, cardData];
    }
    savePayments(updated);
    setShowModal(false);
    setEditIndex(null);
    setEditData(null);
  };

  const handleDelete = (index) => {
    const updated = payments.filter((_, i) => i !== index);
    savePayments(updated);
  };

  const handleSetDefault = (index) => {
    const updated = [payments[index], ...payments.filter((_, i) => i !== index)].map((card, i) => ({
      ...card,
      default: i === 0,
    }));

    savePayments(updated);
    localStorage.setItem("FlavourFly-SelectedPayment", JSON.stringify(updated[0])); // 🟢 Set selected card for checkout
  };

  const openEditModal = (index) => {
    setEditIndex(index);
    setEditData(payments[index]);
    setShowModal(true);
  };

  return (
    <Container>
      <TitleRow>
        <Title>Manage Payment Methods</Title>
        <AddButton onClick={() => setShowModal(true)}>
          <Add fontSize="small" />
          Add Card
        </AddButton>
      </TitleRow>

      {payments.length === 0 ? (
        <EmptyState>
          <EmptyMessage>No saved payment methods found.</EmptyMessage>
        </EmptyState>
      ) : (
        <PaymentList>
          {payments.map((card, idx) => {
            const cardType = detectCardType(card.number);
            return (
              <PaymentCard key={idx}>
                <Actions>
                  <Edit
                    style={{ cursor: "pointer", color: "#555" }}
                    onClick={() => openEditModal(idx)}
                  />
                  <Delete
                    style={{ cursor: "pointer", color: "#d32f2f" }}
                    onClick={() => handleDelete(idx)}
                  />
                </Actions>

                <Tag isDefault={card.default}>
                  {card.default ? "Default Card" : cardType.toUpperCase()}
                </Tag>

                <CardLine>
                  <strong>{card.name}</strong>
                </CardLine>

                <CardLine>
                  <img
                    src={cardLogos[cardType]}
                    alt={cardType}
                    width={36}
                    style={{ filter: cardType === "unknown" ? "grayscale(1) opacity(0.5)" : "none" }}
                  />
                  {maskCardNumber(card.number)}
                </CardLine>

                <CardLine>Expiry: {card.expiry || "MM/YY"}</CardLine>

                {!card.default && (
                  <SetDefaultButton onClick={() => handleSetDefault(idx)}>
                    Make Default
                  </SetDefaultButton>
                )}

                {card.default && (
                  <CardLine style={{ marginTop: "12px", color: "#2e7d32" }}>
                    <CheckCircleOutline style={{ fontSize: "18px" }} /> Selected for checkout
                  </CardLine>
                )}
              </PaymentCard>
            );
          })}
        </PaymentList>
      )}

      {showModal && (
        <AddCardModal
          onClose={() => {
            setShowModal(false);
            setEditIndex(null);
            setEditData(null);
          }}
          onSave={handleSave}
          existingData={editData}
          index={editIndex}
        />
      )}
    </Container>
  );
};

export default AccountPayments;
