import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1500;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const ModalContent = styled.div`
  background: ${({ theme }) => theme.card};
  padding: 24px;
  border-radius: 12px;
  width: 400px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
`;

const Title = styled.h3`
  margin-bottom: 20px;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 600;
  font-size: 18px;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  margin-bottom: 12px;
  font-size: 14px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.border};
  background: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  outline: none;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const ButtonGroup = styled.div`
  margin-top: 16px;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const Button = styled.button`
  padding: 8px 16px;
  font-weight: 500;
  font-size: 14px;
  border-radius: 8px;
  cursor: pointer;
  border: none;
  color: white;
  background-color: ${({ bg }) => bg || "#1976d2"};

  &:hover {
    background-color: ${({ hoverBg }) => hoverBg || "#145ea8"};
  }
`;

const ErrorMsg = styled.p`
  color: #d32f2f;
  font-size: 13px;
  margin: -8px 0 8px;
`;

const AddCardModal = ({ onClose, onSave, existingData = {}, index = null }) => {
  const [form, setForm] = useState({
    name: "",
    number: "",
    expiry: "",
    cvv: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (existingData) {
      setForm({
        name: existingData.name || "",
        number: existingData.number || "",
        expiry: existingData.expiry || "",
        cvv: "",
      });
    }
  }, [existingData]);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Card holder name is required";
    if (!form.number.trim() || form.number.replace(/\s/g, "").length < 13)
      errs.number = "Valid card number is required";
    if (!form.expiry.trim() || !/^(0[1-9]|1[0-2])\/?([0-9]{2})$/.test(form.expiry))
      errs.expiry = "Valid expiry MM/YY required";
    if (index === null) {
      if (!form.cvv.trim() || form.cvv.length < 3)
        errs.cvv = "Valid CVV is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    let { name, value } = e.target;
    if (name === "number") {
      value = value.replace(/\D/g, "").replace(/(.{4})/g, "$1 ").trim();
    }
    if (name === "cvv") {
      value = value.replace(/\D/g, "").slice(0, 4);
    }
    if (name === "expiry") {
      value = value.replace(/[^\d/]/g, "");
      if (value.length === 2 && !value.includes("/")) value = value + "/";
      if (value.length > 5) value = value.slice(0, 5);
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const saveData = { ...form };
    delete saveData.cvv;
    onSave(saveData, index);
  };

  return (
    <Overlay>
      <ModalContent>
        <Title>{index !== null ? "Edit Card" : "Add New Card"}</Title>

        <Input
          name="name"
          placeholder="Card Holder Name"
          value={form.name}
          onChange={handleChange}
          autoComplete="cc-name"
        />
        {errors.name && <ErrorMsg>{errors.name}</ErrorMsg>}

        <Input
          name="number"
          placeholder="Card Number"
          value={form.number}
          onChange={handleChange}
          maxLength={19}
          autoComplete="cc-number"
        />
        {errors.number && <ErrorMsg>{errors.number}</ErrorMsg>}

        <Input
          name="expiry"
          placeholder="Expiry MM/YY"
          value={form.expiry}
          onChange={handleChange}
          maxLength={5}
          autoComplete="cc-exp"
        />
        {errors.expiry && <ErrorMsg>{errors.expiry}</ErrorMsg>}

        {index === null && (
          <>
            <Input
              name="cvv"
              placeholder="CVV"
              value={form.cvv}
              onChange={handleChange}
              maxLength={4}
              autoComplete="cc-csc"
              type="password"
            />
            {errors.cvv && <ErrorMsg>{errors.cvv}</ErrorMsg>}
          </>
        )}

        <ButtonGroup>
          <Button bg="#b0b0b0" hoverBg="#999" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit}>
            {index !== null ? "Update" : "Add"}
          </Button>
        </ButtonGroup>
      </ModalContent>
    </Overlay>
  );
};

export default AddCardModal;   