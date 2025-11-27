import { configureStore } from "@reduxjs/toolkit";
import membersReducer from "./slices/membersSlice";
import roleReducer from "./slices/roleSlices";

export const store = configureStore({
  reducer: {
    members: membersReducer,
    role: roleReducer,
  },
});
