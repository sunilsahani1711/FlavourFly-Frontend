// This is for the offline development
// import dummy data
import { AllProductsData } from "../utils/AllProductsData";

// ============ AUTH ============

// mockApi.js

// export const UserSignUp = async (data) => {
//   const existingUsers = JSON.parse(localStorage.getItem("FlavourFly-Users")) || [];
//   const updatedUsers = [...existingUsers, data];

//   localStorage.setItem("FlavourFly-Users", JSON.stringify(updatedUsers));
//   localStorage.setItem("FlavourFly-User", JSON.stringify(data));
//   localStorage.setItem("FlavourFly-Token", "dummy-token");

//   return { data };
// };

// export const UserSignIn = async ({ email, password }) => {
//   const users = JSON.parse(localStorage.getItem("FlavourFly-Users")) || [];

//   const foundUser = users.find(
//     (user) => user.email === email && user.password === password
//   );

//   if (!foundUser) {
//     throw new Error("Invalid email or password");
//   }

//   // ✅ Save current session
//   localStorage.setItem("FlavourFly-User", JSON.stringify(foundUser));
//   localStorage.setItem("FlavourFly-Token", "dummy-token");

//   return { data: foundUser };
// };



// ============ PRODUCTS ============

export const getAllProducts = async (filter = "") => {
  // optionally handle filter string like: minPrice=100&maxPrice=300&categories=Pizza,Burger
  const urlParams = new URLSearchParams(filter);
  const minPrice = parseInt(urlParams.get("minPrice")) || 0;
  const maxPrice = parseInt(urlParams.get("maxPrice")) || Infinity;
  const categories = urlParams.get("categories")?.split(",") || [];

  const filtered = AllProductsData.filter(product => {
    const price = product?.price?.org || 0;
    const categoryMatch =
      categories.length === 0 || categories.some(cat => product.category.includes(cat));
    return price >= minPrice && price <= maxPrice && categoryMatch;
  });

  return { data: filtered };
};

export const getProductDetails = async (id) => {
  const product = AllProductsData.find(p => p._id === id);
  if (!product) throw new Error("Product not found");
  return { data: product };
};

// ============ CART ============

export const getCart = async () => {
  const cart = JSON.parse(localStorage.getItem("FlavourFly-Cart")) || [];
  return { data: cart };
};

export const addToCart = async (token, { productId, quantity }) => {
  const cart = JSON.parse(localStorage.getItem("FlavourFly-Cart")) || [];
  const index = cart.findIndex(item => item.product._id === productId);
  const product = AllProductsData.find(p => p._id === productId);

  if (index > -1) {
    cart[index].quantity += quantity;
  } else {
    cart.push({ product, quantity });
  }

  localStorage.setItem("FlavourFly-Cart", JSON.stringify(cart));
  return { data: cart };
};

export const deleteFromCart = async (token, { productId, quantity }) => {
  let cart = JSON.parse(localStorage.getItem("FlavourFly-Cart")) || [];
  const index = cart.findIndex(item => item.product._id === productId);

  if (index > -1) {
    if (quantity == null || cart[index].quantity <= quantity) {
      cart.splice(index, 1); // remove the item completely
    } else {
      cart[index].quantity -= quantity;
    }
  }

  localStorage.setItem("FlavourFly-Cart", JSON.stringify(cart));
  return { data: cart };
};

// ============ FAVORITES ============

export const getFavourite = async () => {
  const favs = JSON.parse(localStorage.getItem("FlavourFly-Favs")) || [];
  return { data: favs };
};

export const addToFavourite = async (token, { productId }) => {
  const favs = JSON.parse(localStorage.getItem("FlavourFly-Favs")) || [];
  const product = AllProductsData.find(p => p._id === productId);

  if (!favs.find(p => p._id === productId)) {
    favs.push(product);
  }

  localStorage.setItem("FlavourFly-Favs", JSON.stringify(favs));
  return { data: favs };
};

export const deleteFromFavourite = async (token, { productId }) => {
  let favs = JSON.parse(localStorage.getItem("FlavourFly-Favs")) || [];
  favs = favs.filter(p => p._id !== productId);
  localStorage.setItem("FlavourFly-Favs", JSON.stringify(favs));
  return { data: favs };
};

// ============ ORDERS ============

export const placeOrder = async (token, data) => {
  const orders = JSON.parse(localStorage.getItem("FlavourFly-Orders")) || [];
  const updated = [...orders, { ...data, createdAt: new Date().toISOString() }];
  localStorage.setItem("FlavourFly-Orders", JSON.stringify(updated));
  localStorage.removeItem("FlavourFly-Cart"); // clear cart
  return { data: updated };
};

export const getOrders = async (token) => {
  const orders = JSON.parse(localStorage.getItem("FlavourFly-Orders")) || [];
  return { data: orders };
};
