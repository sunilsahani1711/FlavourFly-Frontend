import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "./TextInput";
import Button from "./Button";
import { useDispatch } from "react-redux";
import { UserSignIn } from "../api";
// import { UserSignIn } from "../api/mockApi";  //This is for the offline development
import { loginSuccess } from "../redux/reducers/UserSlice";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { roleMap } from "../Roles/roles";
import { useNavigate } from "react-router-dom";

const Container = styled.div`
  width: 100%;
  max-width: 500px;
  display: flex;
  flex-direction: column;
  gap: 36px;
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
const TextButton = styled.div`
  width: 100%;
  text-align: end;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s ease;
  font-weight: 500;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const SignIn = ({ setOpenAuth }) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const validateInputs = () => {
    if (!email || !password) {
      dispatch(openSnackbar({ message: "Please fill in all fields", severity: "error" }));
      return false;
    }
  
    // email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      dispatch(openSnackbar({ message: "Please enter a valid email address", severity: "error" }));
      return false;
    }
  
    return true;
  };
  

  const handelSignIn = async () => {
    // 1️⃣ Run validation first
    if (!validateInputs()) return;
  
    // 2️⃣ Only disable button if validation passes
    setLoading(true);
    setButtonDisabled(true);
  
    await UserSignIn({ email, password })
      .then((res) => {
        // normalize role
        const role = res.data.user.role?.toUpperCase();
        const userWithRole = {
          ...res.data.user,
          role,
        };
  
        dispatch(loginSuccess({ user: userWithRole, token: res.data.token }));
        dispatch(openSnackbar({ message: "Login Successful", severity: "success" }));
  
        setLoading(false);
        setButtonDisabled(false);
        setOpenAuth(false);
  
        // redirect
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
            dispatch(openSnackbar({ message: data.message, severity: "error" }));
          } else {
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
        <Title>Welcome Back..! 👋</Title>
        <Span>Please login with your details here</Span>
      </div>
      <div style={{ display: "flex", gap: "20px", flexDirection: "column" }}>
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

        <TextButton onClick={() => {
          setOpenAuth(false);
          navigate("/forgot-password");
        }}>
          Forgot Password?
        </TextButton>

        <Button
          text="Sign In"
          onClick={handelSignIn}
          isLoading={loading}
          isDisabled={buttonDisabled}
        />
      </div>
    </Container>
  );
};

export default SignIn;
