import React, { useState } from "react";
import styled from "styled-components";
import TextInput from "../components/TextInput";
import Button from "../components/Button";
import { requestResetLink } from "../api";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";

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

export default function ForgotPassword({ setOpenAuth }) {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const dispatch = useDispatch();

    const handleSend = async () => {
        if (!email) {
            dispatch(openSnackbar({ message: "Please enter your email", severity: "error" }));
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            dispatch(openSnackbar({ message: "Enter a valid email address", severity: "error" }));
            return;
        }

        setLoading(true);
        try {
            await requestResetLink(email);
            dispatch(openSnackbar({ message: "If email exists, link sent", severity: "success" }));
            setEmail(""); // ✅ clear the input field
        } catch (e) {
            dispatch(openSnackbar({ message: e.response?.data?.message || e.message, severity: "error" }));
        } finally {
            setLoading(false);
        }
    };

    return (
        <Wrapper>
            <Card>
                <Title>Forgot Password 🔐</Title>
                <Span>Enter your registered email and we’ll send you a reset link.</Span>

                <TextInput
                    label="Email Address"
                    placeholder="Enter your email"
                    value={email}
                    handleChange={(e) => setEmail(e.target.value)}
                />

                <Button
                    text="Send Reset Link"
                    onClick={handleSend}
                    isLoading={loading}
                    disabled={!email || loading}
                />

                {/* Link to sign in (important since no Navbar is shown) */}
                <BackLink onClick={() => setOpenAuth(true)}>
                    Remembered your password? Sign In
                </BackLink>
            </Card>
        </Wrapper>
    );
}
