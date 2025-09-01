// redux/reducers/UserSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  token: null, // ← Add this line
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    updateUser: (state, action) => {
      state.currentUser = action.payload.user;
    },
    loginSuccess: (state, action) => {
      state.currentUser = action.payload.user;
      state.role = action.payload.user.role;
      state.token = action.payload.token;
      localStorage.setItem("FlavourFly-Token", action.payload.token);
      localStorage.setItem("FlavourFly-User", JSON.stringify(action.payload.user));
    },    
    
    logout: (state) => {
      state.currentUser = null;
      state.token = null; // ← Clear token from state
      localStorage.removeItem("FlavourFly-Token");
      localStorage.removeItem("FlavourFly-User");
    },
  },
});

export const { updateUser, loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;
