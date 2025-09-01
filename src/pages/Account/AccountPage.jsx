import React from "react";
import styled from "styled-components";
import { useNavigate, NavLink, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../redux/reducers/UserSlice";
import { openSnackbar } from "../../redux/reducers/SnackbarSlice";
import {
  FavoriteBorder,
  Logout,
  LocationOn,
  Payment,
  ShoppingBag,
} from "@mui/icons-material";

const SidebarWidth = "240px";

const Container = styled.div`
  display: flex;
`;

const Sidebar = styled.div`
  width: ${SidebarWidth};
  height: calc(100vh - 80px); /* assuming navbar height = 80px */
  position: fixed;
  top: 80px;
  left: 0;
  background: ${({ theme }) => theme.card};
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border-right: 1px solid rgba(0, 0, 0, 0.08);
  z-index: 999;
`;

const Content = styled.div`
  margin-left: ${SidebarWidth};
  flex: 1;
  background: ${({ theme }) => theme.bg};
  padding: 40px;
  height: calc(100vh - 80px);
  overflow-y: auto;
`;

const SidebarItem = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border-radius: 8px;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;

  &.active {
    background-color: ${({ theme }) => theme.card_light};
    font-weight: 600;
  }

  &:hover {
    background-color: ${({ theme }) => theme.card_light};
  }
`;

const AvatarSection = styled.div`
  text-align: center;
  margin-bottom: 24px;
`;

const AvatarImage = styled.div`
  background-color: #ddd;
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin: auto;
  font-size: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Account = () => {
  const { currentUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(openSnackbar({
      message: "Logged out successfully",
      severity: "info"
    }));
    navigate("/");
  };

  return (
    <Container>
      <Sidebar>
        <AvatarSection>
          <AvatarImage>{currentUser?.name[0]}</AvatarImage>
          <h3>{currentUser?.name}</h3>
          <p style={{ fontSize: "14px", color: "#aaa" }}>{currentUser?.email}</p>
        </AvatarSection>

        <SidebarItem to="orders"><ShoppingBag /> Orders</SidebarItem>
        <SidebarItem to="favourites"><FavoriteBorder /> Favourites</SidebarItem>
        <SidebarItem to="address"><LocationOn /> Address</SidebarItem>
        <SidebarItem to="payments"><Payment /> Payments</SidebarItem>
        <SidebarItem as="div" onClick={handleLogout} style={{ cursor: "pointer" }}>
          <Logout /> Logout
        </SidebarItem>
      </Sidebar>

      <Content>
        <Outlet />
      </Content>
    </Container>
  );
};

export default Account;
