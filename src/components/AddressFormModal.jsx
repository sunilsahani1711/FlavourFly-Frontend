import React, { useState } from "react";
import styled from "styled-components";

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  height: 100vh;
  width: 100vw;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 30px;
  border-radius: 12px;
  width: 400px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.border};
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  margin-top: 12px;
  border-radius: 6px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
`;

const ModalActions = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
`;

const SaveBtn = styled.button`
  padding: 8px 14px;
  background-color: #2e7d32;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const CancelBtn = styled.button`
  padding: 8px 14px;
  background-color: #b0b0b0;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`;

const AddressFormModal = ({ onClose, onSave, existingData = {}, index }) => {
  const [formData, setFormData] = useState(
    existingData || {
      name: "",
      phone: "",
      emailAddress: "",
      street: "",
      city: "",
      state: "",
      zip: "",
      type: "Home",
    }
  );
  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
    "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
    "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
    "Uttar Pradesh", "Uttarakhand", "West Bengal"
  ];


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (formData.name && formData.street && formData.phone) {
      onSave(formData, index);
    } else {
      alert("Name, Street, and Phone are required!");
    }
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <h3>{index !== null ? "Edit Address" : "Add New Address"}</h3>
        <Input name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
        <Input name="emailAddress" placeholder="Email Address" value={formData.emailAddress} onChange={handleChange} />
        <Input name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} />
        <Input name="street" placeholder="Street" value={formData.street} onChange={handleChange} />
        <Input name="city" placeholder="City" value={formData.city} onChange={handleChange} />
        <Select name="state" value={formData.state} onChange={handleChange}>
          <option value="">Select State</option>
          {indianStates.map((state) => (
            <option key={state} value={state}>
              {state}
            </option>
          ))}
        </Select>
        <Input name="zip" placeholder="ZIP Code" value={formData.zip} onChange={handleChange} />
        <Select name="type" value={formData.type} onChange={handleChange}>
          <option value="Home">Home</option>
          <option value="Work">Work</option>
          <option value="Other">Other</option>
        </Select>

        <ModalActions>
          <CancelBtn onClick={onClose}>Cancel</CancelBtn>
          <SaveBtn onClick={handleSubmit}>{index !== null ? "Update" : "Add"}</SaveBtn>
        </ModalActions>
      </ModalContent>
    </ModalOverlay>
  );
};

export default AddressFormModal;
