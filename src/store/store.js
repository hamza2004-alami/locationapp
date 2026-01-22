import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import appareilReducer from "./appareilSlice";
import contratReducer from "./contratSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
    appareils: appareilReducer,
    contrats: contratReducer,
  },
});

export default store;
