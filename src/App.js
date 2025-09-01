import styled, { ThemeProvider } from "styled-components";
import { ThemeProvider as MuiThemeProvider } from "@mui/material/styles";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lightTheme } from "./utils/Themes";
import Navbar from "./components/Navbar";
import VendorNavbar from "./components/VendorNavbar";
import ScrollToTop from "./components/ScrollToTop";
import AppSnackbar from "./components/AppSnackbar";
import GlobalStyle from "./utils/GlobalStyle";
import muiTheme from "./utils/muiTheme";
import { useSelector } from "react-redux";
import { useState } from "react";

// Pages
import Home from "./pages/Home";
import Authentication from "./pages/Authentication";
import Favourites from "./pages/Favourites";
import Cart from "./pages/Cart";
import FoodDetails from "./pages/FoodDetails";
import FoodListing from "./pages/FoodListing";
import Support from "./pages/Support";
import Outlets from "./pages/Outlets";
import OutletCity from "./pages/OutletCity";
import OutletMenu from "./pages/OutletMenu";
import Menu from "./pages/Menu";
import ThankYou from "./pages/ThankYou";
import StripeWrapper from "./components/StripeWrapper";
import CheckoutPage from "./pages/CheckoutPage";
import SearchResults from "./pages/SearchResults";
import AdminDashboard from "./pages/AdminDashboard";
import VendorDashboard from "./pages/VendorDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminNavbar from "./components/AdminNavbar";
import AccountPage from "./pages/Account/AccountPage";
import AccountAddress from "./pages/Account/AccountAddress";
import AccountFavourites from "./pages/Account/AccountFavourites";
import AccountOrders from "./pages/Account/AccountOrders";
import AccountPayments from "./pages/Account/AccountPayments";
import AccountIndex from "./pages/Account/AccountIndex";
import TrackOrder from "./pages/TrackOrder";
import NotFoundPage from "./pages/NotFoundPage";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

const Container = styled.div``;

const AppContent = () => {
  const { currentUser } = useSelector((state) => state.user);
  const [openAuth, setOpenAuth] = useState(false);
  const location = useLocation();

  const isVendorRoute = location.pathname.startsWith("/vendor");
  const isAdminRoute = location.pathname.startsWith("/admin");

  // Hide navbar on forgot/reset password
  const hideNavbarRoutes = ["/forgot-password", "/reset-password"];
  const isAuthRoute = hideNavbarRoutes.includes(location.pathname);

  return (
    <>
      {/* Conditionally render navbars */}
      {!isVendorRoute && !isAdminRoute && !isAuthRoute && (
        <Navbar setOpenAuth={setOpenAuth} openAuth={openAuth} currentUser={currentUser} />
      )}
      {isVendorRoute && <VendorNavbar />}
      {isAdminRoute && <AdminNavbar />}

      <ScrollToTop />

      <Container>
        <Routes>
          {/* Customer Routes */}
          <Route path="/" exact element={<Home />} />
          <Route path="/favorite" exact element={<Favourites />} />
          <Route path="/cart" exact element={<Cart />} />
          <Route path="/menu/:id" exact element={<FoodDetails />} />
          <Route path="/menu" exact element={<FoodListing />} />
          <Route path="/outlets" exact element={<Outlets />} />
          <Route path="/outlets/:cityName" element={<OutletCity />} />
          <Route path="/outlets/:city/:outletName" element={<OutletMenu />} />
          <Route path="/support" exact element={<Support />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/:category" element={<Menu />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment" element={<StripeWrapper />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/forgot-password" element={<ForgotPassword setOpenAuth={setOpenAuth}/>} />
          <Route path="/reset-password" element={<ResetPassword setOpenAuth={setOpenAuth} />} />
          <Route path="/account" element={<AccountPage />}>
            <Route index element={<AccountIndex />} />
            <Route path="orders" element={<AccountOrders />} />
            <Route path="favourites" element={<AccountFavourites />} />
            <Route path="address" element={<AccountAddress />} />
            <Route path="payments" element={<AccountPayments />} />
            <Route path="track-order/:orderId" element={<TrackOrder />} />
          </Route>

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute roles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Vendor Dashboard */}
          <Route
            path="/vendor"
            element={
              <ProtectedRoute roles={["VENDOR"]}>
                <VendorDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFoundPage />} />

        </Routes>

        {/* Auth popup */}
        {openAuth && (
          <Authentication setOpenAuth={setOpenAuth} openAuth={openAuth} />
        )}
      </Container>
      {/* ✅ Global Snackbar */}
      <AppSnackbar />
    </>
  );
};

const App = () => (
  <MuiThemeProvider theme={muiTheme}>
    <ThemeProvider theme={lightTheme}>
      <GlobalStyle />
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  </MuiThemeProvider>
);

export default App;



