import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  name:  'null',
  id: 'null',
  isLogin :false
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser(state, action) {
      const { name, id } = action.payload || {};
      state.name = name ?? null;
      state.id = id ?? null;
    },
    clearUser(state) {
      state.name = null;
      state.id = null;
    },
    login(state) {
      state.isLogin = true;
    },
    logout(state) {
      state.isLogin = false;
    },

  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
