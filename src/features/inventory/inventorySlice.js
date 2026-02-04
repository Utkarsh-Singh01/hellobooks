import { createSlice } from "@reduxjs/toolkit";

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    items: [
      { id: 1, name: "Paneer", stock: 4, min: 5 },
      { id: 2, name: "Vegetables", stock: 12, min: 6 },
      { id: 3, name: "Oil", stock: 3, min: 5 },
    ],
  },
  reducers: {},
});

export default inventorySlice.reducer;
