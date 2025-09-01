import React from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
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

const AdminNavbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <Nav>
      <Logo onClick={() => navigate("/admin")}>AdminPanel</Logo>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <NavItem>{currentUser.name}</NavItem>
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

export default AdminNavbar;
