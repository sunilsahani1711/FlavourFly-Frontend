import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/reducers/UserSlice";
import { Avatar } from "@mui/material";

const Nav = styled.nav`
  padding: 12px 40px;
  background: ${({ theme }) => theme.card};
  border-bottom: 1px solid ${({ theme }) => theme.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 20px;
  cursor: pointer;
`;

const NavItem = styled.div`
  font-weight: 500;
  cursor: pointer;
`;

const VendorNavbar = () => {
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate("/");
  };

  return (
    <Nav>
      <Logo onClick={() => navigate("/vendor")}>VendorPanel</Logo>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <NavItem >{currentUser.name}</NavItem>
        {currentUser && (
          <Avatar
            src={currentUser.img || ""}
            sx={{ bgcolor: "#1976d2", cursor: "pointer" }}
          >
            {currentUser?.name?.[0]}
          </Avatar>
        )}
        <NavItem onClick={handleLogout}>Logout</NavItem>
      </div>
    </Nav>
  );
};

export default VendorNavbar;
