import { createSlice } from "@reduxjs/toolkit";

const shiftSlice = createSlice({
  name: "shift",
  initialState: { current: "Morning" },
  reducers: {
    changeShift: (state, action) => {
      state.current = action.payload;
    },
  },
});

export const { changeShift } = shiftSlice.actions;
export default shiftSlice.reducer;
