import React, { useState, useEffect } from "react";

import styled from "styled-components";
import { Link as LinkR, NavLink, useNavigate, useLocation } from "react-router-dom";
import LogoImg from "../utils/Images/logo1.jpeg";
import {
  FavoriteBorder,
  MenuRounded,
  SearchRounded,
  ShoppingCartOutlined,
  LocationOn,
  Search,
  MyLocation
} from "@mui/icons-material";
import Button from "./Button";
import { Avatar, Badge } from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "../redux/reducers/UserSlice";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { useSelector } from "react-redux";


const Nav = styled.div`
  background-color: ${({ theme }) => theme.bg};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
  color: white;
`;

const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  gap: 14px;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;
`;

const NavLogo = styled(LinkR)`
  width: 100%;
  display: flex;
  align-items: center;
  padding: 0 6px;
  font-weight: 500;
  font-size: 18px;
  text-decoration: none;
  color: inherit;
`;

const Logo = styled.img`
  height: 58px;
`;

const NavItems = styled.ul`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 6px;
  list-style: none;
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const Navlink = styled(NavLink)`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 1s slide-in;
  text-decoration: none;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 1.8px solid ${({ theme }) => theme.primary};
  }
`;

const ButtonContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 28px;
  align-items: center;
  padding: 0 6px;
  color: ${({ theme }) => theme.primary};
  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const MobileIcon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;
  @media screen and (max-width: 768px) {  
    display: flex;
    align-items: center;
  }
`;

const MobileIcons = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
  }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 16px;
  padding: 0 6px;
  list-style: none;
  width: 80%;
  padding: 12px 40px 24px 40px;
  background: ${({ theme }) => theme.card_light + 99};
  position: absolute;
  top: 80px;
  right: 0;
  transition: all 0.6s ease-in-out;
  transform: ${({ isOpen }) =>
    isOpen ? "translateY(0)" : "translateY(-100%)"};
  border-radius: 0 0 20px 20px;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
  opacity: ${({ isOpen }) => (isOpen ? "100%" : "0")};
  z-index: ${({ isOpen }) => (isOpen ? "1000" : "-1000")};
`;

const TextButton = styled.span`
  text-align: end;
  color: ${({ theme }) => theme.secondary};
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
  font-weight: 600;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const LogoText = styled.span`
  margin-left: 3px;
  font-size: 30px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary};
  font-family: 'Lobster', cursive;
`;

const SearchLocationWrapper = styled.div`
  display: flex;
  align-items: center;
  background-color: #ffffff;
  padding: 6px 10px;
  border-radius: 8px;
  gap: 12px;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
  color: #333;

  @media screen and (max-width: 1024px) {
    max-width: 400px;
  }

  @media screen and (max-width: 768px) {
    display: none;
  }
`;

const LocationContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  color: ${({ theme }) => theme.text_secondary};
  position: relative;
`;

const LocationButton = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
  cursor: pointer;
  outline: none;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 4px;
  transition: background-color 0.2s ease;
  
  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
  }
  
  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }
`;
const LocationText = styled.span`
  max-width: 90px;       /* Adjust width as needed */
  white-space: nowrap;    /* Prevent wrapping to next line */
  overflow: hidden;       /* Hide overflow text */
  text-overflow: ellipsis; /* Show "..." for overflow */
  display: inline-block;  /* Needed for text-overflow to work */
  vertical-align: middle; /* Align nicely with icons */
`;


const LocationDropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  z-index: 1000;
  min-width: 200px;
  display: ${({ isOpen }) => (isOpen ? 'block' : 'none')};
`;

const LocationOption = styled.div`
  padding: 12px 16px;
  cursor: pointer;
  transition: background-color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: #333;
  
  &:hover {
    background-color: #f5f5f5;
  }
  
  &:first-child {
    border-radius: 8px 8px 0 0;
  }
  
  &:last-child {
    border-radius: 0 0 8px 8px;
  }
`;

const SearchBarWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  background-color: ${({ theme }) => theme.card};
  padding: 6px 1px;
  border-radius: 8px;
  gap: 1px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  font-size: 14px;
  flex: 1;
`;

const Separator = styled.div`
  width: 1px;
  height: 24px;
  background-color: ${({ theme }) => theme.text_secondary};
  opacity: 0.5;
`;

const LoadingSpinner = styled.div`
  width: 14px;
  height: 14px;
  border: 2px solid #ff4d4d;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;


const Navbar = ({ setOpenAuth, openAuth, currentUser }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [location, setLocation] = useState("Green Park");
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [coordinates, setCoordinates] = useState(null);
  const [outlet, setOutlet] = useState("");
  const currentPath = useLocation();
  const isAccountPage = currentPath.pathname.startsWith("/account");

  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const navigate = useNavigate();

  const [cartCount, setCartCount] = useState(0);

  // Popular locations for Delhi
  const popularLocations = [
    "Green Park",
    "Saket",
    "Connaught Place",
    "Hauz Khas",
    "Khan Market",
    "Karol Bagh",
    "Lajpat Nagar",
    "Rajouri Garden",
    "Nehru Place",
    "Janakpuri"
  ];

  // Free reverse geocoding using BigDataCloud (no API key required)
  const reverseGeocode = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
      );
      const data = await response.json();

      // Try to get the most relevant location name
      const locationName =
        data.locality ||
        data.city ||
        data.principalSubdivision ||
        data.countryName ||
        "Current Location";

      return locationName;
    } catch (error) {
      console.error("Reverse geocoding failed:", error);
      // Fallback: try to get approximate location based on coordinates
      return getApproximateLocation(latitude, longitude);
    }
  };

  // Fallback function to get approximate location for Delhi area
  const getApproximateLocation = (lat, lon) => {
    // Delhi bounds approximately
    if (lat >= 28.4 && lat <= 28.9 && lon >= 76.8 && lon <= 77.5) {
      // Simple mapping based on rough coordinates
      if (lat > 28.65 && lon > 77.2) return "Noida";
      if (lat > 28.65 && lon < 77.1) return "Rohini";
      if (lat < 28.55 && lon > 77.2) return "Saket";
      if (lat < 28.55 && lon < 77.1) return "Dwarka";
      return "Central Delhi";
    }
    return "Current Location";
  };

  // Get current location
  const getCurrentLocation = async () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by this browser.");
      return;
    }

    setIsLoadingLocation(true);
    setLocationDropdownOpen(false);

    const options = {
      enableHighAccuracy: true,
      timeout: 10000,
      maximumAge: 300000 // 5 minutes cache
    };

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setCoordinates({ lat: latitude, lon: longitude });

        try {
          const locationName = await reverseGeocode(latitude, longitude);
          // setLocation(locationName);
          setLocation("Noida");
        } catch (error) {
          console.error("Location detection failed:", error);
          setLocation("Current Location");
        } finally {
          setIsLoadingLocation(false);
        }
      },
      (error) => {
        console.error("Geolocation error:", error);
        setIsLoadingLocation(false);

        let errorMessage = "Unable to detect location. ";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage += "Please enable location access in your browser settings.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage += "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage += "Location request timed out.";
            break;
          default:
            errorMessage += "An unknown error occurred.";
            break;
        }
        alert(errorMessage);
      },
      options
    );
  };

  // Initialize location on component mount
  useEffect(() => {
    // Try to get location automatically on first load
    if (navigator.geolocation) {
      getCurrentLocation();
    }
  }, []);
  useEffect(() => {
    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("FlavourFly-Cart")) || [];
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    // Initial cart count on page load
    updateCartCount();

    // Update cart count on custom event
    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const handleLocationSelect = (selectedLocation) => {
    setLocation(selectedLocation);
    setLocationDropdownOpen(false);
    if (selectedLocation !== "Current Location") {
      setCoordinates(null); // Clear coordinates for preset locations
    }
  };

  const handleSearch = () => {
    if (searchTerm.trim() === "" && location.trim() === "") return;

    const [city = "", outlet = ""] = location.split(",").map((s) => s.trim());

    navigate(
      `/search?query=${encodeURIComponent(searchTerm)}&location=${encodeURIComponent(city)}&outlet=${encodeURIComponent(outlet)}`
    );
  };



  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.location-container')) {
        setLocationDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <Nav>
      <NavContainer>
        <MobileIcon onClick={() => setIsOpen(!isOpen)}>
          <MenuRounded style={{ color: "inherit" }} />
        </MobileIcon>
        <NavLogo to="/">
          <Logo src={LogoImg} />
          <LogoText>FlavourFly</LogoText>
        </NavLogo>
        <MobileIcons>
          <Navlink to="/search">
            <SearchRounded sx={{ color: "inherit", fontSize: "30px" }} />
          </Navlink>
          <Navlink to="/favorite">
            <FavoriteBorder sx={{ color: "inherit", fontSize: "28px" }} />
          </Navlink>
          <Navlink to="/cart">
            <Badge
              badgeContent={totalItems > 0 ? totalItems : null}
              color="error"
              sx={{
                "& .MuiBadge-badge": {
                  top: 0,
                  right: 0,
                },
              }}
            >
              <ShoppingCartOutlined sx={{ color: "inherit", fontSize: "28px" }} />
            </Badge>

          </Navlink>
          {currentUser && (
            <Avatar src={currentUser?.img}>{currentUser?.name[0]}</Avatar>
          )}
        </MobileIcons>

        <NavItems>
          <Navlink to="/">Home</Navlink>
          <Navlink to="/menu">Menu</Navlink>
          <Navlink to="/outlets">Outlets</Navlink>
          <Navlink to="/support">Support</Navlink>

          <SearchLocationWrapper>
            <LocationContainer className="location-container">
              <LocationOn sx={{ fontSize: 18, color: "#ff4d4d" }} />
              <LocationButton
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
                disabled={isLoadingLocation}
              >
                {isLoadingLocation ? <LoadingSpinner /> : null}
                <LocationText title={location}>{location}</LocationText>
                <span style={{ marginLeft: '4px', fontSize: '12px' }}>▼</span>
              </LocationButton>

              <LocationDropdown isOpen={locationDropdownOpen}>
                <LocationOption onClick={getCurrentLocation}>
                  <MyLocation sx={{ fontSize: 16, color: "#ff4d4d" }} />
                  Current Location
                </LocationOption>
                {popularLocations.map((loc) => (
                  <LocationOption
                    key={loc}
                    onClick={() => handleLocationSelect(loc)}
                  >
                    <LocationOn sx={{ fontSize: 16, color: "#999" }} />
                    {loc}
                  </LocationOption>
                ))}
              </LocationDropdown>
            </LocationContainer>

            <Separator />

            <SearchBarWrapper>
              <Search sx={{ fontSize: 18, color: "#999" }} />
              <SearchInput
                type="text"
                placeholder="Search for outlets, dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </SearchBarWrapper>
          </SearchLocationWrapper>
        </NavItems>

        {isOpen && (
          <MobileMenu isOpen={isOpen}>
            <Navlink to="/" onClick={() => setIsOpen(false)}>
              Home
            </Navlink>
            <Navlink to="/menu" onClick={() => setIsOpen(false)}>
              Menu
            </Navlink>
            <Navlink to="/outlets" onClick={() => setIsOpen(false)}>
              Outlets
            </Navlink>
            <Navlink to="/support" onClick={() => setIsOpen(false)}>
              Support
            </Navlink>
            {currentUser ? (
              <>
                <TextButton onClick={() => {
                  dispatch(logout());
                  dispatch(openSnackbar({ message: "Logged out successfully", severity: "info" }));
                  navigate("/");
                }}>
                  Logout
                </TextButton>
              </>
            ) : (
              <div
                style={{
                  display: "flex",
                  gap: "12px",
                }}
              >
                <Button
                  text="Sign Up"
                  outlined
                  small
                  onClick={() => setOpenAuth(true)}
                />
                <Button
                  text="Sign In"
                  small
                  onClick={() => setOpenAuth(true)}
                />
              </div>
            )}
          </MobileMenu>
        )}

        <ButtonContainer>
          {currentUser ? (
            <>
              {!isAccountPage && (
                <Navlink to="/favorite">
                  <FavoriteBorder sx={{ fontSize: "28px" }} />
                </Navlink>
              )}

              <Navlink to="/cart">
                <Badge badgeContent={cartCount} color="error">
                  <ShoppingCartOutlined sx={{ fontSize: "28px" }} />
                </Badge>
              </Navlink>

              <Avatar
                src={currentUser?.img}
                sx={{ cursor: "pointer" }}
                onClick={() => navigate("/account")}
              >
                {currentUser?.name?.charAt(0) || "U"}
              </Avatar>

              {!isAccountPage && (
                <TextButton onClick={() => {
                  dispatch(logout());
                  dispatch(openSnackbar({ message: "Logged out successfully", severity: "info" }));
                  navigate("/");
                }}>Logout</TextButton>
              )}
            </>
          ) : (
            <Button text="Sign In" small onClick={() => setOpenAuth(true)} />
          )}

        </ButtonContainer>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;
