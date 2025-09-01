import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { UserSignUp } from "../api";
// import { UserSignUp } from "../api/mockApi";  //This is for the offline development
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginSuccess } from "../redux/reducers/UserSlice";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";

const Container = styled.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;
const Title = styled.div`
  font-size: 30px;
  font-weight: 800;
  color: ${({ theme }) => theme.primary};
`;
const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary + 90};
`;
const SelectInput = styled.select`
  width: 100%;
  padding: 14px;
  font-size: 14px;
  border:  1px solid ${({ theme }) => theme.border};
  border-radius: 8px;
  background-color: ${({ theme }) => theme.input_bg};
  color: ${({ theme }) => theme.text_primary};
  outline: none;

  &:focus {
    border-color: ${({ theme }) => theme.secondary};
  }
`;
const Label = styled.label`
  font-size: 12px;
  font-weight: 400;
  padding-left:5px;
  color: ${({ theme }) => theme.primary};
`;


const SignUp = ({ setOpenAuth }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CUSTOMER"); // default role
  const navigate = useNavigate();

  const validateInputs = () => {
    if (!name || !email || !password || !role) {
      dispatch(openSnackbar({ message: "Please fill in all fields", severity: "error" }));
      return false;
    }

    // email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      dispatch(openSnackbar({ message: "Please enter a valid email address", severity: "error" }));
      return false;
    }

    // password length validation
    if (password.length < 3) {
      dispatch(openSnackbar({ message: "Password must be at least 3 characters long", severity: "error" }));
      return false;
    }
    return true;
  };

  const handleSignUp = async () => {
    if (!validateInputs()) return;

    setLoading(true);
    setButtonDisabled(true);

    await UserSignUp({ name, email, password, role })
      .then((res) => {
        // ✅ normalize role (always uppercase)
        const role = res.data.user.role?.toUpperCase();
        const userWithRole = {
          ...res.data.user,
          role,
        };
        dispatch(loginSuccess({ user: userWithRole, token: res.data.token }));
        dispatch(
          openSnackbar({
            message: "Sign Up Successful",
            severity: "success",
          })
        );
        setLoading(false);
        setButtonDisabled(false);
        setOpenAuth(false);
        if (role === "ADMIN") navigate("/admin");
        else if (role === "VENDOR") navigate("/vendor");
        else navigate("/");
      })
      .catch((err) => {
        setLoading(false);
        setButtonDisabled(false);

        if (err.response) {
          const data = err.response.data;

          if (data.message) {
            // single error { message: "Email already exists" }
            dispatch(openSnackbar({ message: data.message, severity: "error" }));
          } else {
            // multiple validation errors { email: "...", password: "..." }
            const allErrors = Object.values(data).join(", ");
            dispatch(openSnackbar({ message: allErrors, severity: "error" }));
          }
        } else {
          dispatch(openSnackbar({ message: "Server not reachable", severity: "error" }));
        }
      });
  };

  return (
    <Container>
      <div>
        <Title>Create New Account 👋</Title>
        <Span>Please enter details to create a new account</Span>
      </div>
      <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
        <TextInput
          label="Full Name"
          placeholder="Enter your full name"
          value={name}
          handleChange={(e) => setName(e.target.value)}
        />
        <TextInput
          label="Email Address"
          placeholder="Enter your email address"
          value={email}
          handleChange={(e) => setEmail(e.target.value)}
        />
        <TextInput
          label="Password"
          placeholder="Enter your password"
          password
          value={password}
          handleChange={(e) => setPassword(e.target.value)}
        />
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          <Label>Role</Label>
          <SelectInput value={role} onChange={(e) => setRole(e.target.value)}>
            <option value="CUSTOMER">Customer</option>
            <option value="VENDOR">Vendor</option>
          </SelectInput>
        </div>

        <Button
          text="Sign Up"
          onClick={handleSignUp}
          isLoading={loading}
          isDisabled={buttonDisabled}
        />
      </div>
    </Container>
  );
};

export default SignUp;
