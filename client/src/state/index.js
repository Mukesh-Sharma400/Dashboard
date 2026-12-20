import { createSlice } from "@reduxjs/toolkit";

const MODE_KEY = "dashboard-mode";

const globalSlice = createSlice({
  name: "global",
  initialState: {
    mode: localStorage.getItem(MODE_KEY) === "light" ? "light" : "dark",
  },
  reducers: {
    setMode: (state, action) => {
      state.mode = action.payload;
    },
  },
});

const { setMode } = globalSlice.actions;

/* Switches between light and dark, and remembers the choice */
export const toggleMode = () => (dispatch, getState) => {
  const mode = getState().global.mode === "light" ? "dark" : "light";
  localStorage.setItem(MODE_KEY, mode);
  dispatch(setMode(mode));
};

export default globalSlice.reducer;
