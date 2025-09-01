import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { Add, Email, Delete, Edit, Phone } from "@mui/icons-material";
import AddressFormModal from "../../components/AddressFormModal";

const Container = styled.div`
  padding: 0 40px 40px 40px;
  width: 100%;
  background: ${({ theme }) => theme.bg};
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
  padding: 10px 18px;
  font-size: 14px;
  font-weight: 500;
  color: white;
  background-color: #ff5a5f;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: 0.3s ease;

  &:hover {
    background-color: #e14a4e;
  }
`;

const AddressList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const AddressCard = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 24px;
  border-radius: 16px;
  border: 1px solid ${({ theme }) => theme.border + "66"}; // make border slightly darker
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08); // increase depth slightly
  position: relative;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.12); // add a slight hover effect
  }
`;

const AddressLine = styled.p`
  font-size: 16px;
  margin: 4px 0;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.6;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Actions = styled.div`
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 12px;
`;

const Tag = styled.span`
  display: inline-block;
  background-color: ${({ isDefault }) => (isDefault ? "#d1f5d3" : "#f0f0f0")};
  color: ${({ isDefault }) => (isDefault ? "#2e7d32" : "#555")};
  padding: 4px 10px;
  font-size: 12px;
  font-weight: 500;
  border-radius: 12px;
  margin-bottom: 6px;
`;

const TopCentered = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 60px;
`;

const Message = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.text_secondary};
  margin-top: 12px;
  text-align: center;
`;

const SetDefaultButton = styled.button`
  margin-top: 12px;
  padding: 8px 16px;
  font-size: 14px;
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

const AccountAddress = () => {
  const [addresses, setAddresses] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("FlavourFly-Address")) || [];
    setAddresses(saved);
  }, []);

  const openAddModal = () => {
    setEditIndex(null);
    setEditData(null);
    setShowModal(true);
  };

  const openEditModal = (index) => {
    setEditIndex(index);
    setEditData(addresses[index]);
    setShowModal(true);
  };

  const handleSave = (formData, index) => {
    let updated;
    if (index !== null) {
      updated = addresses.map((addr, i) => (i === index ? formData : addr));
    } else {
      updated = [...addresses, formData];
    }

    setAddresses(updated);
    localStorage.setItem("FlavourFly-Address", JSON.stringify(updated));
    setShowModal(false);
  };

  const handleDelete = (index) => {
    const updated = addresses.filter((_, i) => i !== index);
    setAddresses(updated);
    localStorage.setItem("FlavourFly-Address", JSON.stringify(updated));
  };

  const handleSetDefault = (index) => {
    const updated = [addresses[index], ...addresses.filter((_, i) => i !== index)];
    setAddresses(updated);
    localStorage.setItem("FlavourFly-Address", JSON.stringify(updated));
  };

  const getIcon = (type) => {
    if (type === "Home") return "🏠";
    if (type === "Work") return "🏢";
    return "📍";
  };

  return (
    <Container>
      <TitleRow>
        <Title>Your Addresses</Title>
        <AddButton onClick={openAddModal}>
          <Add style={{ fontSize: "18px" }} />
          Add New
        </AddButton>
      </TitleRow>

      {addresses.length === 0 ? (
        <TopCentered>
          <Message>No saved address found.</Message>
        </TopCentered>
      ) : (
        <AddressList>
          {addresses.map((addr, idx) => (
            <AddressCard key={idx}>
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

              <Tag isDefault={idx === 0}>
                {idx === 0 ? "Default Address" : addr.type || "Saved"}
              </Tag>

              <AddressLine>
                <span>{getIcon(addr.type)}</span>
                <strong>{addr.name}</strong>
              </AddressLine>

              <AddressLine>{addr.street}</AddressLine>
              <AddressLine>
                {addr.city}, {addr.state} - {addr.zip}
              </AddressLine>
              {addr.emailAddress && (
                <AddressLine>
                  <Email /> {addr.emailAddress}
                </AddressLine>
              )}
              <AddressLine>
                <Phone style={{ fontSize: "18px" }} /> {addr.phone}
              </AddressLine>

              {idx !== 0 && (
                <SetDefaultButton onClick={() => handleSetDefault(idx)}>
                  Make this Default
                </SetDefaultButton>
              )}
            </AddressCard>
          ))}
        </AddressList>
      )}

      {showModal && (
        <AddressFormModal
          onClose={() => setShowModal(false)}
          onSave={handleSave}
          existingData={editData}
          index={editIndex}
        />
      )}
    </Container>
  );
};

export default AccountAddress;
