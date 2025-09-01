import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { resetPassword } from "../api";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { useNavigate, useSearchParams } from "react-router-dom";

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  background: ${({ theme }) => theme.bg};
`;

const Card = styled.div`
  width: 100%;
  max-width: 500px;
  background: ${({ theme }) => theme.bg_secondary};
  padding: 32px;
  border-radius: 16px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Title = styled.div`
  font-size: 28px;
  font-weight: 700;
  color: ${({ theme }) => theme.primary};
`;

const Span = styled.div`
  font-size: 16px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_secondary + 90};
`;

const BackLink = styled.div`
  font-size: 14px;
  text-align: center;
  color: ${({ theme }) => theme.primary};
  cursor: pointer;
  margin-top: 10px;
  &:hover {
    text-decoration: underline;
  }
`;

export default function ResetPassword({ setOpenAuth }) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token"); // assuming reset link has ?token=...
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleReset = async () => {
    if (!password || !confirmPassword) {
      dispatch(openSnackbar({ message: "All fields are required", severity: "error" }));
      return;
    }
    if (password.length < 3) {
      dispatch(openSnackbar({ message: "Password must be at least 3 characters", severity: "error" }));
      return;
    }
    if (password !== confirmPassword) {
      dispatch(openSnackbar({ message: "Passwords do not match", severity: "error" }));
      return;
    }

    setLoading(true);
    try {
      await resetPassword(token, password);
      dispatch(openSnackbar({ message: "Password reset successful! Please login", severity: "success" }));
      navigate("/"); // go back to homepage
      setOpenAuth(true); // open login popup
    } catch (e) {
      dispatch(openSnackbar({ message: e.response?.data?.message || e.message, severity: "error" }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Wrapper>
      <Card>
        <Title>Reset Password 🔑</Title>
        <Span>Enter a new password for your account.</Span>

        <TextInput
          label="New Password"
          placeholder="Enter new password"
          type="password"
          value={password}
          handleChange={(e) => setPassword(e.target.value)}
          password
        />

        <TextInput
          label="Confirm Password"
          placeholder="Re-enter new password"
          type="password"
          value={confirmPassword}
          handleChange={(e) => setConfirmPassword(e.target.value)}
          password
        />

        <Button
          text="Reset Password"
          onClick={handleReset}
          isLoading={loading}
          disabled={!password || !confirmPassword || loading}
        />

        <BackLink onClick={() => {
          navigate("/");
          setOpenAuth(true);
        }}>
          Back to Sign In
        </BackLink>
      </Card>
    </Wrapper>
  );
}
