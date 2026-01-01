import { combineSlices, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import jobSlice from "./jobSlice";
import companySlice from "./companySlice";


let store = configureStore({
  reducer: {
    auth: authSlice,
    job: jobSlice,
    company: companySlice,
  },
});

export default store; 