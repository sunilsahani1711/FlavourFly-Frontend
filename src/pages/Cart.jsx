import React, { useEffect, useState } from "react";
import styled from "styled-components";
import Select from 'react-select';
import TextInput from "../components/TextInput";
import Button from "../components/Button";
// import { addToCart, deleteFromCart, getCart, placeOrder } from "../api";
import { addToCart, deleteFromCart, getCart } from "../api/mockApi";   //This is for the offline development
import { useNavigate } from "react-router-dom";
import { CircularProgress, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { openSnackbar } from "../redux/reducers/SnackbarSlice";
import { DeleteOutline } from "@mui/icons-material";
import { loadStripe } from "@stripe/stripe-js";
import { clearCart } from "../redux/reducers/CartSlice";
import Visa from "../utils/Images/PaymentCard/Visa.png";
import Mastercard from "../utils/Images/PaymentCard/Mastercard.png";
import AmericanExpress from "../utils/Images/PaymentCard/AmericanExpress.png";
import Rupay from "../utils/Images/PaymentCard/Rupay.png";
import Unknown from "../utils/Images/PaymentCard/Unknown.png";

const Container = styled.div`
  padding: 20px 30px;
  padding-bottom: 200px;
  height: 100%;
  overflow-y: scroll;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 30px;
  @media (max-width: 768px) {
    padding: 20px 12px;
  }
  background: ${({ theme }) => theme.bg};
`;
const Section = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 22px;
  gap: 28px;
`;
const Title = styled(Typography)`
  font-size: 52px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
`;


const Wrapper = styled.div`
  display: flex;
  gap: 32px;
  width: 100%;
  padding: 12px;
  @media (max-width: 750px) {
    flex-direction: column;
  }
`;
const Left = styled.div`
  flex: 1.5; /* Make Left take more space */
  display: flex;
  flex-direction: column;
  gap: 12px;
  @media (max-width: 750px) {
    flex: 1.2;
  }
`;

const Table = styled.div`
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 30px;
  ${({ head }) => head && `margin-bottom: 22px`}
`;
const TableItem = styled.div`
  ${({ flex }) => flex && `flex: 1; `}
  ${({ bold }) =>
    bold &&
    `font-weight: 600; 
  font-size: 18px;`}
`;
const Counter = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  border: 1px solid ${({ theme }) => theme.text_secondary + 40};
  border-radius: 8px;
  padding: 4px 12px;
`;

const Product = styled.div`
  display: flex;
  gap: 16px;
`;
const Img = styled.img`
  height: 80px;
`;
const Details = styled.div`
  max-width: 130px;
  @media (max-width: 700px) {
    max-width: 60px;
  }
`;
const Protitle = styled.div`
  color: ${({ theme }) => theme.primary};
  font-size: 16px;
  font-weight: 500;
`;
const ProDesc = styled.div`
  font-size: 14px;
  font-weight: 400;
  color: ${({ theme }) => theme.text_primary};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;
const ProSize = styled.div`
  font-size: 14px;
  font-weight: 500;
`;
const Divider = styled.div`
  width: 1.5px;
  background-color: ${({ theme }) => theme.text_secondary + 40};
  height: auto;
  align-self: stretch; // 👈 makes it match the height of the flex parent

  @media (max-width: 750px) {
    display: none;
  }
`;

const Right = styled.div`
  flex: 0.8;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow: visible; // ✅ allow dropdown to expand outside
  position: relative; // ✅ allow dropdown to layer correctly
  @media (max-width: 750px) {
    flex: 0.8;
  }
`;

const Subtotal = styled.div`
  font-size: 22px;
  font-weight: 600;
  display: flex;
  justify-content: space-between;
`;
const Delivery = styled.div`
  font-size: 18px;
  font-weight: 500;
  display: flex;
  gap: 6px;
  flex-direction: column;
`;

const CardRow = styled.div`
  display: flex;
  gap: 6px;
`;

const AddressTypeWrapper = styled.div`
  margin-top: 10px;
  margin-bottom: 20px;
`;

const AddressTypeLabel = styled.label`
  font-size: 14px;
  font-weight: 500;
`;

const AddressTypeOptions = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 6px;
`;

const AddressTypeOption = styled.label`
  font-size: 14px;
  display: flex;
  align-items: center;
  input {
    margin-right: 6px;
  }
`;
const FieldWrapper = styled.div`
  margin-top: 6px;
  font-size: 14px;
  position: relative; // ensure dropdown aligns properly
  overflow: visible; // allow dropdown to overflow if needed
  z-index:2;
`;

const SavedCardContainer = styled.div`
  display: flex;
  justify-content: center;
  width: 100%;
  margin-top: 20px;
`;

const SavedCardWrapper = styled.div`
  background: #ffffff; /* bright white for contrast */
  padding: 20px 24px;
  border-radius: 16px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.15); /* stronger shadow */
  border: 1.5px solid #d1cfcf; /* subtle soft border */
  max-width: 360px;
  width: 100%;
  transition: box-shadow 0.3s ease;

  &:hover {
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25); /* a bit stronger on hover */
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const CardTitle = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #222222; /* darker text for better contrast */
`;

const CardLogo = styled.img`
  height: 26px;
  width: auto;
`;

const CardNumber = styled.div`
  font-family: monospace;
  font-size: 18px; /* slightly bigger for clarity */
  letter-spacing: 3px;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 20px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

const Label = styled.div`
  font-size: 12px;
  color: #666666;
  margin-bottom: 4px;
`;

const Value = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #333333;
`;

const ProductImage = styled.img`
  width: 90px;
  height: 90px;
  object-fit: cover;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);

  @media (max-width: 600px) {
    width: 70px;
    height: 70px;
  }
`;

const SummaryBox = styled.div`
  margin-top: 20px;
  padding: 16px;
  border-radius: 10px;
  background: #fff;
  box-shadow: 0 2px 10px rgba(0,0,0,0.08);

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

// const SummaryRow = styled.div`
//   display: flex;
//   justify-content: space-between;
//   font-size: 15px;
//   margin-bottom: 8px;
//   color: #333;
// `;
const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 0.95rem;
  margin-bottom: 8px;
  color: #555;

  &:last-child {
    font-weight: 600;
    font-size: 1rem;
    color: #222;
  }
`;

const SummaryTotal = styled(SummaryRow)`
  font-weight: 600;
  font-size: 16px;
  border-top: 1px solid #eee;
  padding-top: 10px;
  margin-top: 10px;
  color: #000;
`;

const LeftSection = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 10px;
  background: #f8f9fb;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    padding: 5px;
  }
`;

const CartItemCard = styled.div`
  display: grid;
  grid-template-columns: 80px 1fr auto auto;
  align-items: center;
  gap: 16px;
  background: white;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  }

  @media (max-width: 600px) {
    grid-template-columns: 60px 1fr auto;
  }
`;

const ProductImg = styled.img`
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 8px;

  @media (max-width: 600px) {
    width: 60px;
    height: 60px;
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const ProductName = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  margin: 0;
  color: #333;
`;

const ProductDesc = styled.p`
  font-size: 0.85rem;
  color: #666;
  margin: 0;
  line-height: 1.3;

  /* Truncate to 2 lines with ellipsis */
  display: -webkit-box;
  -webkit-line-clamp: 2; 
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const QtyControls = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  button {
    background: #FF6B35;
    border: none;
    color: white;
    font-size: 1rem;
    padding: 4px 8px;
    border-radius: 6px;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: #E65A2A;
    }
  }

  span {
    font-weight: 500;
    font-size: 0.95rem;
  }
`;

const Price = styled.div`
  font-weight: 600;
  font-size: 1rem;
  color: #222;
  text-align: right;
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  color: #ff4d4f;
  cursor: pointer;
  font-size: 1.4rem;
  transition: color 0.2s ease;

  &:hover {
    color: #d9363e;
  }
`;
const SummarySection = styled.div`
  background: white;
  padding: 16px;
  border-radius: 12px;
  margin-top: 20px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.05);

  @media (max-width: 768px) {
    padding: 12px;
  }
`;

const SummaryTitle = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin-bottom: 12px;
  color: #333;
`;



const stripePromise = loadStripe("pk_test_51RojUgRZeqNGMZ8hbA6vte7Pi2lS8oH37llV5reDExOOqXItJ8uEgNCm2nAulp8vp9VojMCX8GSHpVdNQYBEnXWI006peOXI1S"); // use your Stripe test publishable key here

const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const [products, setProducts] = useState([]);
  const [buttonLoad, setButtonLoad] = useState(false);
  const [savedAddresses, setSavedAddresses] = useState([]);
  const [selectedCard, setSelectedCard] = useState(null);

  const [deliveryDetails, setDeliveryDetails] = useState({
    firstName: "",
    lastName: "",
    emailAddress: "",
    phoneNumber: "",
    addressLine1: "",
    city: "",
    state: "",
    zip: "",
    addressType: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("savedCard");
  const [newCardDetails, setNewCardDetails] = useState({
    number: "",
    expiry: "",
    cvv: "",
    name: "",
  });
  const [upiId, setUpiId] = useState("");

  const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
    "Nagaland", "New Delhi", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
    "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];

  const getProducts = async () => {
    setLoading(true);
    const token = localStorage.getItem("FlavourFly-Token");
    await getCart(token).then((res) => {
      setProducts(res.data);
      setLoading(false);
    });
  };

  const calculateSubtotal = () => {
    return products.reduce(
      (total, item) => total + item.quantity * item?.product?.price?.org,
      0
    );
  };
  const convertAddressToString = (addressObj) => {
    // Convert the address object to a string representation
    return `${addressObj.firstName} ${addressObj.lastName}, ${addressObj.completeAddress}, ${addressObj.phoneNumber}, ${addressObj.emailAddress}`;
  };

  const cardLogos = {
    visa: Visa,
    mastercard: Mastercard,
    amex: AmericanExpress,
    rupay: Rupay,
    unknown: Unknown,
  };

  const detectCardType = (number) => {
    if (!number) return "unknown";
    const num = number.replace(/\D/g, "");
    if (/^4/.test(num)) return "visa";
    if (/^5[1-5]/.test(num)) return "mastercard";
    if (/^3[47]/.test(num)) return "amex";
    if (/^(60|65|81|82|508)/.test(num)) return "rupay";
    return "unknown";
  };

  const PlaceOrder = () => {
    const isDeliveryValid =
      deliveryDetails.firstName &&
      deliveryDetails.lastName &&
      deliveryDetails.emailAddress &&
      deliveryDetails.phoneNumber &&
      deliveryDetails.addressLine1 &&
      deliveryDetails.city &&
      deliveryDetails.state &&
      deliveryDetails.zip &&
      deliveryDetails.addressType;

    if (!isDeliveryValid) {
      dispatch(openSnackbar({ message: "Please complete delivery details", severity: "error" }));
      return;
    }

    if (paymentMethod === "savedCard" && !selectedCard) {
      dispatch(openSnackbar({ message: "No saved card selected.", severity: "error" }));
      return;
    }

    if (
      paymentMethod === "newCard" &&
      (!newCardDetails.number || !newCardDetails.expiry || !newCardDetails.cvv || !newCardDetails.name)
    ) {
      dispatch(openSnackbar({ message: "Please fill in all new card details.", severity: "error" }));
      return;
    }

    if (paymentMethod === "upi" && !upiId) {
      dispatch(openSnackbar({ message: "Please enter your UPI ID.", severity: "error" }));
      return;
    }

    setButtonLoad(true);
    setTimeout(() => {
      setButtonLoad(false);

      // ✅ Save card if new
      if (paymentMethod === "newCard") {
        const saveCard = window.confirm("Payment successful! Do you want to save this card?");
        if (saveCard) {
          const existingCards = JSON.parse(localStorage.getItem("FlavourFly-Payments")) || [];
          const newCard = {
            ...newCardDetails,
            type: "visa", // Optional: detect card type dynamically
            default: existingCards.length === 0,
          };
          localStorage.setItem("FlavourFly-Payments", JSON.stringify([...existingCards, newCard]));
          localStorage.setItem("FlavourFly-SelectedPayment", JSON.stringify(newCard));
        }
      }

      // ✅ Save order to localStorage
      const newOrder = {
        orderId: `FF${Math.floor(Math.random() * 100000)}`,
        items: products.map((item) => ({
          _id: item?.product?._id,
          name: item?.product?.name,
          quantity: item?.quantity,
          price: item?.product?.price,
        })),
        total: calculateSubtotal(),
        address: deliveryDetails,
        paymentMethod,
        status: "Pending",
        placedAt: new Date().toISOString(),
      };

      const existingOrders = JSON.parse(localStorage.getItem("FlavourFly-Orders")) || [];
      localStorage.setItem("FlavourFly-Orders", JSON.stringify([...existingOrders, newOrder]));

      // ✅ Check and save new address if it's not already saved
      const existingAddresses = JSON.parse(localStorage.getItem("FlavourFly-Address")) || [];

      const isAddressAlreadySaved = existingAddresses.some((addr) =>
        addr.street === deliveryDetails.addressLine1 &&
        addr.city === deliveryDetails.city &&
        addr.state === deliveryDetails.state &&
        addr.zip === deliveryDetails.zip &&
        addr.phone === deliveryDetails.phoneNumber
      );

      if (!isAddressAlreadySaved) {
        const newAddress = {
          name: `${deliveryDetails.firstName} ${deliveryDetails.lastName}`,
          street: deliveryDetails.addressLine1,
          city: deliveryDetails.city,
          state: deliveryDetails.state,
          zip: deliveryDetails.zip,
          phone: deliveryDetails.phoneNumber,
          emailAddress: deliveryDetails.emailAddress,
          type: deliveryDetails.addressType,
        };

        localStorage.setItem("FlavourFly-Address", JSON.stringify([...existingAddresses, newAddress]));
      }

      // ✅ Clear cart
      localStorage.removeItem("FlavourFly-Cart");
      dispatch(clearCart());
      dispatch(openSnackbar({ message: "Order Placed Successfully", severity: "success" }));
      window.dispatchEvent(new Event("cartUpdated"));
      navigate("/thank-you");
    }, 2000);
  };

  useEffect(() => {
    getProducts();
    const addresses = JSON.parse(localStorage.getItem("FlavourFly-Address")) || [];
    setSavedAddresses(addresses);
  }, [reload]);

  useEffect(() => {
    const card = JSON.parse(localStorage.getItem("FlavourFly-SelectedPayment"));
    if (card) setSelectedCard(card);
  }, []);

  const handleSelectSavedAddress = (selectedAddress) => {
    if (!selectedAddress) {
      // Clear fields if deselected
      setDeliveryDetails({
        firstName: "",
        lastName: "",
        emailAddress: "",
        phoneNumber: "",
        addressLine1: "",
        city: "",
        state: "",
        zip: "",
        addressType: "",
      });
      return;
    }

    setDeliveryDetails({
      firstName: selectedAddress.name?.split(" ")[0] || "",
      lastName: selectedAddress.name?.split(" ").slice(1).join(" ") || "",
      emailAddress: selectedAddress.emailAddress || selectedAddress.email || "",
      phoneNumber: selectedAddress.phone || "",
      addressLine1: selectedAddress.street || selectedAddress.addressLine1 || "",
      city: selectedAddress.city || "",
      state: selectedAddress.state || "",
      zip: selectedAddress.zip || "",
      addressType: selectedAddress.type || "",
    });
  };

  // Calculate subtotal from cart products
  const subtotal = products.reduce((acc, item) => {
    return acc + (item?.product?.price?.org || 0) * (item?.quantity || 0);
  }, 0);


  const addCart = async (id) => {
    const token = localStorage.getItem("FlavourFly-Token");
    await addToCart(token, { productId: id, quantity: 1 })
      .then((res) => {
        setReload(!reload);
        window.dispatchEvent(new Event("cartUpdated"));
      })
      .catch((err) => {
        setReload(!reload);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };

  const removeCart = async (id, quantity, type) => {
    const token = localStorage.getItem("FlavourFly-Token");
    let qnt = quantity > 0 ? 1 : null;
    if (type === "full") qnt = null;
    await deleteFromCart(token, {
      productId: id,
      quantity: qnt,
    })
      .then((res) => {
        setReload(!reload);
        window.dispatchEvent(new Event("cartUpdated"));
      })
      .catch((err) => {
        setReload(!reload);
        dispatch(
          openSnackbar({
            message: err.message,
            severity: "error",
          })
        );
      });
  };
  return (
    <Container>
      <Section>
        <Title style={{ fontSize: '28px', fontWeight: 600, color: '#404040', letterSpacing: '0.2px' }}>Your Shopping Cart</Title>
        {loading ? (
          <CircularProgress />
        ) : (
          <>
            {products.length === 0 ? (
              <>Cart is empty</>
            ) : (
              <Wrapper>
                <LeftSection>
                  {products.map((item) => (
                    <CartItemCard key={item?.product?._id}>
                      <ProductImg src={item?.product?.img} alt={item?.product?.name} />

                      <ProductInfo>
                        <ProductName>{item?.product?.name}</ProductName>
                        <ProductDesc>{item?.product?.desc}</ProductDesc>
                        <QtyControls>
                          <button onClick={() => removeCart(item?.product?._id, item?.quantity - 1)}>-</button>
                          <span>{item?.quantity}</span>
                          <button onClick={() => addCart(item?.product?._id)}>+</button>
                        </QtyControls>
                      </ProductInfo>

                      <Price>₹{(item.quantity * item?.product?.price?.org).toFixed(2)}</Price>

                      <DeleteBtn onClick={() => removeCart(item?.product?._id, 0)}>
                        <DeleteOutline />
                      </DeleteBtn>
                    </CartItemCard>
                  ))}

                  {/* Order Summary */}
                  <SummarySection>
                    <SummaryTitle>Order Summary</SummaryTitle>
                    <SummaryRow>
                      <span>Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span>Tax (8%)</span>
                      <span>₹{(subtotal * 0.08).toFixed(2)}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span>Delivery</span>
                      <span>₹{subtotal > 100 ? "0.00" : "20.00"}</span>
                    </SummaryRow>
                    <SummaryRow>
                      <span>Total</span>
                      <span>₹{(subtotal + subtotal * 0.08 + (subtotal > 500 ? 0 : 50)).toFixed(2)}</span>
                    </SummaryRow>
                  </SummarySection>
                </LeftSection>
                <Divider />
                <Right>
                  <Subtotal>
                    Total : ₹{(subtotal + subtotal * 0.08 + (subtotal > 500 ? 0 : 50)).toFixed(2)}
                  </Subtotal>
                  <Delivery>
                    Delivery Details:
                    <div>
                      <FieldWrapper>
                        <Select
                          options={savedAddresses.map((addr, idx) => ({
                            label: `${addr.name} — ${addr.street}, ${addr.city}`,
                            value: idx,
                            data: addr,
                          }))}
                          placeholder="Select saved address..."
                          onChange={(option) => handleSelectSavedAddress(option?.data)}
                          isClearable
                          styles={{
                            control: (base, state) => ({
                              ...base,
                              backgroundColor: "transparent",
                              borderColor: state.isFocused ? "#3d3333" : "#4a4140",
                              borderRadius: "8px",
                              fontSize: "14px",
                              padding: "2px 4px",
                              boxShadow: "none",
                              minHeight: "40px",
                              cursor: "pointer",
                              "&:hover": {
                                borderColor: "#3d3333",
                              },
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#787272",
                              fontSize: "14px",
                            }),
                            singleValue: (base) => ({
                              ...base,
                              color: "#3d3333",
                              fontSize: "14px",
                            }),
                            input: (base) => ({
                              ...base,
                              color: "#3d3333",
                              fontSize: "14px",
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: state.isFocused ? "#f8f4f2" : "white",
                              color: "#3d3333",
                              fontSize: "14px",
                              cursor: "pointer",
                            }),
                            menu: (base) => ({
                              ...base,
                              borderRadius: 8,
                              zIndex: 1000,
                              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                            }),
                            menuList: (base) => ({
                              ...base,
                              maxHeight: "180px", //  controls visible height
                              overflowY: "auto",  //  makes it scrollable
                              borderRadius: 8,
                              padding: 0,
                            }),
                            clearIndicator: (base) => ({
                              ...base,
                              color: "#3d3333",
                              padding: "0px",
                            }),
                            dropdownIndicator: (base) => ({
                              ...base,
                              color: "#3d3333",
                              padding: "0px",
                            }),
                          }}
                        />
                      </FieldWrapper>

                      <div
                        style={{
                          display: "flex",
                          gap: "6px",
                        }}
                      >
                        <TextInput
                          small
                          placeholder="First Name"
                          value={deliveryDetails.firstName}
                          handleChange={(e) =>
                            setDeliveryDetails({
                              ...deliveryDetails,
                              firstName: e.target.value,
                            })
                          }
                          customColor="#3d3333"
                        />
                        <TextInput
                          small
                          placeholder="Last Name"
                          value={deliveryDetails.lastName}
                          handleChange={(e) =>
                            setDeliveryDetails({
                              ...deliveryDetails,
                              lastName: e.target.value,
                            })
                          }
                          customColor="#3d3333"
                        />
                      </div>
                      <TextInput
                        small
                        placeholder="Email Address"
                        value={deliveryDetails.emailAddress}
                        handleChange={(e) =>
                          setDeliveryDetails({
                            ...deliveryDetails,
                            emailAddress: e.target.value,
                          })
                        }
                        customColor="#3d3333"
                      />
                      <TextInput
                        small
                        placeholder="Phone no. +91 XXXXX XXXXX"
                        value={deliveryDetails.phoneNumber}
                        handleChange={(e) =>
                          setDeliveryDetails({
                            ...deliveryDetails,
                            phoneNumber: e.target.value,
                          })
                        }
                        customColor="#3d3333"
                      />
                      <TextInput
                        small
                        placeholder="Address Line 1"
                        value={deliveryDetails.addressLine1}
                        handleChange={(e) =>
                          setDeliveryDetails({ ...deliveryDetails, addressLine1: e.target.value })
                        }
                        customColor="#3d3333"
                      />
                      <TextInput
                        small
                        placeholder="City"
                        value={deliveryDetails.city}
                        handleChange={(e) =>
                          setDeliveryDetails({ ...deliveryDetails, city: e.target.value })
                        }
                        customColor="#3d3333"
                      />
                      <FieldWrapper>
                        <Select
                          options={indianStates.map((state) => ({
                            label: state,
                            value: state,
                          }))}
                          value={
                            deliveryDetails.state
                              ? { label: deliveryDetails.state, value: deliveryDetails.state }
                              : null
                          }
                          placeholder="Select State"
                          onChange={(selectedOption) =>
                            setDeliveryDetails({ ...deliveryDetails, state: selectedOption.value })
                          }
                          styles={{
                            menu: (base) => ({
                              ...base,
                              borderRadius: 8,
                              zIndex: 1000,
                            }),
                            menuList: (base) => ({
                              ...base,
                              maxHeight: "170px",     //  enables scrolling
                              overflowY: "auto",      //  enables scrolling
                              borderRadius: 8,
                            }),
                            control: (base, state) => ({
                              ...base,
                              backgroundColor: "transparent",
                              borderColor: state.isFocused ? "#007bff" : "#4a4140",
                              borderRadius: "8px",
                              minHeight: "40px",
                              fontSize: "11.5px",
                              boxShadow: "none",
                              '&:hover': {
                                borderColor: "#4a4140", // keep it unchanged on hover
                              },
                            }),
                            option: (base, state) => ({
                              ...base,
                              backgroundColor: "white", // no hover background
                              color: "#3d3333", // fixed text color
                              fontSize: "11.5px",
                              cursor: "default", // optional: avoid pointer cursor
                            }),
                            singleValue: (base) => ({
                              ...base,
                              color: "#5c5252",
                              fontSize: "11.5px",
                            }),
                            placeholder: (base) => ({
                              ...base,
                              color: "#787272",
                              fontSize: "11.5px",
                            }),
                            input: (base) => ({
                              ...base,
                              color: "#3d3333",
                              fontSize: "11.5px",
                            }),
                          }}
                        />
                      </FieldWrapper>

                      <TextInput
                        small
                        placeholder="ZIP Code"
                        value={deliveryDetails.zip}
                        handleChange={(e) =>
                          setDeliveryDetails({ ...deliveryDetails, zip: e.target.value })
                        }
                        customColor="#3d3333"
                      />
                      <AddressTypeWrapper>
                        <AddressTypeLabel>Address Type:</AddressTypeLabel>
                        <AddressTypeOptions>
                          {["Home", "Work", "Other"].map((type) => (
                            <AddressTypeOption key={type}>
                              <input
                                type="radio"
                                name="addressType"
                                checked={deliveryDetails.addressType === type}
                                onChange={() =>
                                  setDeliveryDetails({ ...deliveryDetails, addressType: type })
                                }
                              />
                              {type}
                            </AddressTypeOption>
                          ))}
                        </AddressTypeOptions>
                      </AddressTypeWrapper>
                    </div>
                  </Delivery>
                  <Delivery>
                    Payment Method:
                    <FieldWrapper>
                      <Select
                        options={[
                          { label: "Saved Card", value: "savedCard" },
                          { label: "New Card", value: "newCard" },
                          { label: "UPI", value: "upi" },
                          { label: "Cash on Delivery", value: "cod" },
                        ]}
                        value={{
                          label:
                            paymentMethod === "savedCard"
                              ? "Saved Card"
                              : paymentMethod === "newCard"
                                ? "New Card"
                                : paymentMethod === "upi"
                                  ? "UPI"
                                  : "Cash on Delivery",
                          value: paymentMethod,
                        }}
                        onChange={(option) => setPaymentMethod(option.value)}
                        styles={{
                          control: (base, state) => ({
                            ...base,
                            backgroundColor: "transparent",
                            borderColor: state.isFocused ? "#3d3333" : "#4a4140",
                            borderRadius: "8px",
                            fontSize: "14px",
                            boxShadow: "none",
                            minHeight: "40px",
                            cursor: "pointer",
                            "&:hover": {
                              borderColor: "#3d3333",
                            },
                          }),
                          placeholder: (base) => ({ ...base, color: "#787272", fontSize: "14px" }),
                          singleValue: (base) => ({ ...base, color: "#3d3333", fontSize: "14px" }),
                          input: (base) => ({ ...base, color: "#3d3333", fontSize: "14px" }),
                          option: (base, state) => ({
                            ...base,
                            backgroundColor: state.isFocused ? "#f8f4f2" : "white",
                            color: "#3d3333",
                            fontSize: "14px",
                            cursor: "pointer",
                          }),
                          menu: (base) => ({
                            ...base,
                            borderRadius: 8,
                            zIndex: 1000,
                            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                          }),
                        }}
                      />
                    </FieldWrapper>

                    {/* Conditional Payment Fields */}
                    {paymentMethod === "savedCard" && selectedCard && (
                      <SavedCardContainer>
                        <SavedCardWrapper>
                          <CardHeader>
                            <CardTitle>Saved Card</CardTitle>
                            <CardLogo src={cardLogos[detectCardType(selectedCard?.number)]} alt="Card Logo" />
                          </CardHeader>
                          <CardNumber>**** **** **** {selectedCard.number.slice(-4)}</CardNumber>
                          <InfoRow>
                            <InfoBlock>
                              <Label>Cardholder</Label>
                              <Value>{selectedCard.name}</Value>
                            </InfoBlock>
                            <InfoBlock>
                              <Label>Expiry</Label>
                              <Value>{selectedCard.expiry}</Value>
                            </InfoBlock>
                          </InfoRow>
                        </SavedCardWrapper>
                      </SavedCardContainer>
                    )}

                    {paymentMethod === "newCard" && (
                      <>
                        <TextInput
                          small
                          placeholder="Card Number"
                          value={newCardDetails.number}
                          handleChange={(e) => setNewCardDetails({ ...newCardDetails, number: e.target.value })}
                        />
                        <CardRow>
                          <TextInput
                            small
                            placeholder="Expiry MM/YY"
                            value={newCardDetails.expiry}
                            handleChange={(e) => setNewCardDetails({ ...newCardDetails, expiry: e.target.value })}
                          />
                          <TextInput
                            small
                            placeholder="CVV"
                            value={newCardDetails.cvv}
                            handleChange={(e) => setNewCardDetails({ ...newCardDetails, cvv: e.target.value })}
                          />
                        </CardRow>
                        <TextInput
                          small
                          placeholder="Cardholder Name"
                          value={newCardDetails.name}
                          handleChange={(e) => setNewCardDetails({ ...newCardDetails, name: e.target.value })}
                        />
                      </>
                    )}

                    {paymentMethod === "upi" && (
                      <TextInput
                        small
                        placeholder="Enter UPI ID"
                        value={upiId}
                        handleChange={(e) => setUpiId(e.target.value)}
                      />
                    )}

                    {paymentMethod === "cod" && (
                      <p style={{ color: "#555" }}>
                        You will pay in cash upon delivery. Please ensure someone is available to receive the order.
                      </p>
                    )}
                  </Delivery>

                  <Button
                    text="Place Order"
                    small
                    onClick={PlaceOrder}
                    isLoading={buttonLoad}
                    isDisabled={buttonLoad}
                  />
                </Right>
              </Wrapper>
            )}
          </>
        )}
      </Section>
    </Container>
  );
};

export default Cart;







