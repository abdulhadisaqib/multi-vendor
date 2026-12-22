import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuthenticated: false,
  loading: true,
  user: null,
  error: null,
  //   allUsers: [],
  //   allUsersLoading: true,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    LoadUserRequest: (state) => {
      state.loading = true;
    },
    LoadUserSuccess: (state, action) => {
      state.isAuthenticated = true;
      state.loading = false;
      state.user = action.payload;
    },
    LoadUserFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
      state.isAuthenticated = false;
    },
    logOutUser: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    clearErrors: (state) => {
      state.error = null;
    },
  },
});

export const userReducer = userSlice.reducer;
export const {
  LoadUserRequest,
  LoadUserSuccess,
  LoadUserFail,
  logOutUser,
  clearErrors,
} = userSlice.actions;
