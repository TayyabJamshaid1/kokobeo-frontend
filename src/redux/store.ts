import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slices/authSlice";
import clientReducer from "./Slices/clientSlice";
import professionalReducer from "./Slices/professionalSlice";
import AdminReducer from "./Slices/AdminSlice";
import ProfileSettingReducer from "./Slices/ProfileSettingSlice";
import { useDispatch } from "react-redux";
import loadingSlice from "./Slices/loadingSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    loader: loadingSlice,
    client: clientReducer,
    professional: professionalReducer,
    admin: AdminReducer,
    profileSetting: ProfileSettingReducer
    // Add more slices here
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();