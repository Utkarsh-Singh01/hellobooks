import { configureStore } from "@reduxjs/toolkit";
import shiftReducer from "../features/shift/shiftSlice";
import transactionReducer from "../features/transactions/transactionSlice";
import inventoryReducer from "../features/inventory/inventorySlice";
import aiReducer from "../features/ai/aiSlice";

export const store = configureStore({
  reducer: {
    shift: shiftReducer,
    transactions: transactionReducer,
    inventory: inventoryReducer,
    ai: aiReducer,
  },
});
