import { createSlice } from "@reduxjs/toolkit";

// 🔹 LocalStorage se user load karo (refresh ke baad bhi login rahe)
const userFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

const initialState = {
  userInfo: userFromStorage,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    // ✅ Login Success
    loginSuccess: (state, action) => {
      state.userInfo = action.payload;

      // LocalStorage me save karo
      localStorage.setItem("userInfo", JSON.stringify(action.payload));
    },

    // ✅ Logout
    logout: (state) => {
      state.userInfo = null;

      // LocalStorage clear karo
      localStorage.removeItem("userInfo");
    },
  },
});

export const { loginSuccess, logout } = userSlice.actions;
export default userSlice.reducer;