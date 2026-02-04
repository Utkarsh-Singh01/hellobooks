import { createSlice } from "@reduxjs/toolkit";

const transactionSlice = createSlice({
  name: "transactions",
  initialState: [],
  reducers: {
    addTransaction: (state, action) => {
      state.push({
        ...action.payload,
        time: new Date().toLocaleTimeString(),
      });
    },
  },
});

export const { addTransaction } = transactionSlice.actions;
export default transactionSlice.reducer;
