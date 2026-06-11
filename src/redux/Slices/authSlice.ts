// authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import {
    registerUser,
    loginUser,
    googleLogin,
    LogoutUser,
    UpdateUserProfile,
    refreshToken,
    uploadUserImage,
    getAllLanguages,
    getAllCurrencies,
    getAllTimezones,
    UpdateClientGeneralSettings,
    createGeneralClientSetting,
    getUserGeneralSettingAll,
    getUserGeneralSetting,
    facebookLogin,
    appleLogin,
    deleteUserGeneralSetting,
    UpdateUserPassword,
    getAllJobs,
} from "../Actions/AuthAction";
import { AuthState } from "../../modules/shared/model/AuthInterfaces";

const initialState: AuthState = {
    user: null,
    token: null,
    allgeneralSetting: [],
    generalSetting: null,
    isAuthenticated: false,
    error: null,
    rehydrated: false,
    languages: [],
    timezones: [],
    jobs: [],
    currencies: [],
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        LogoutManually(state) {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            localStorage.clear();
        },
        rehydrateUser(state) {
            const token = localStorage.getItem("token");
            const user = localStorage.getItem("user");

            state.token = token || null;
            state.user = user ? JSON.parse(user) : null;
            state.isAuthenticated = !!token;
            state.rehydrated = true;
        },
    },
    extraReducers: builder => {
        builder
            .addCase(registerUser.pending, state => {
                state.error = null;
            })
            .addCase(LogoutUser.fulfilled, (state, action) => {
                state.user = null;
                state.token = null;
                state.isAuthenticated = false;
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                localStorage.clear();
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                const active_user_id = parseInt(action.payload?.user?.status?.id);
                if (active_user_id == 2) {
                    state.user = null;
                    state.token = null;
                    state.isAuthenticated = false;
                } else {
                    state.user = action.payload.user;
                    state.token = action.payload.token;
                    state.isAuthenticated = true;
                }
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Registration failed";
            })
            .addCase(refreshToken.fulfilled, (state, action) => {
                state.token = action.payload.token;
            })
            .addCase(facebookLogin.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(facebookLogin.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Facebook Login failed";
            })
            .addCase(appleLogin.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
             .addCase(getAllJobs.fulfilled, (state, action) => {
                state.jobs = action.payload?.data || [];
                //   state.hasNextPage = action.payload?.hasNextPage || false;
            })
            .addCase(appleLogin.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Apple Login failed";
            })
            .addCase(googleLogin.fulfilled, (state, action) => {
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(googleLogin.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Google Login failed";
            })
            // Login user
            .addCase(loginUser.pending, state => {
                state.error = null;
            })
            .addCase(getUserGeneralSettingAll.fulfilled, (state, action: any) => {
                state.allgeneralSetting = action.payload;
            })
            .addCase(deleteUserGeneralSetting.fulfilled, (state, action: any) => {
                state.allgeneralSetting = state.allgeneralSetting.filter(item => item.id !== action.payload.id);
            })
            .addCase(getUserGeneralSetting.fulfilled, (state, action: any) => {
                state.generalSetting = action.payload;
            })
            .addCase(createGeneralClientSetting.fulfilled, (state, action: any) => {
                // Append new availabilities to the existing state
                state.allgeneralSetting = [...state.allgeneralSetting, action.payload];
            })
            .addCase(UpdateClientGeneralSettings.fulfilled, (state, action: any) => {
                // Find and update the specific availability
                const updated = action.payload;
                const index = state.allgeneralSetting.findIndex(item => item.id === updated.id);
                if (index !== -1) {
                    state.allgeneralSetting[index] = updated;
                }
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                const active_user_id = parseInt(action.payload?.user?.status?.id);
                if (active_user_id == 2) {
                    state.user = null;
                    state.token = null;
                    state.isAuthenticated = false;
                } else {
                    state.user = action.payload.user;
                    state.token = action.payload.token;
                    state.isAuthenticated = true;
                }
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Login failed";
            })  
             .addCase(UpdateUserPassword.fulfilled, (state, action) => {
                const updatedUser = action.payload;
                state.user = updatedUser;
                localStorage.setItem("user", JSON.stringify(updatedUser));
            })
            .addCase(UpdateUserProfile.fulfilled, (state, action) => {
                const updatedUser = action.payload;
                state.user = updatedUser;
                localStorage.setItem("user", JSON.stringify(updatedUser));
            })
            .addCase(getAllLanguages.fulfilled, (state, action: any) => {
                state.languages =
                    action.payload?.data?.map((item: any) => ({
                        value: item.id,
                        label: item.name,
                    })) || [];
            })
            .addCase(getAllCurrencies.fulfilled, (state, action: any) => {
                state.currencies =
                    action.payload?.data?.map((item: any) => ({
                        value: item.id,
                        label: item.name,
                    })) || [];
            })
            .addCase(getAllCurrencies.rejected, (state, action: any) => {
                state.error = action.payload || "Failed to fetch currencies.";
            })
            .addCase(getAllTimezones.fulfilled, (state, action: any) => {
                state.timezones =
                    action.payload?.data?.map((item: any) => ({
                        value: item.id,
                        label: item.name,
                    })) || [];
            })
            .addCase(uploadUserImage.fulfilled, (state, action) => {
                if (state.user) {
                    state.user.photo = action.payload.file; // ✅ update only photo
                    localStorage.setItem("user", JSON.stringify(state.user));
                }
            });
    },
});

export const { rehydrateUser, LogoutManually } = authSlice.actions;
export default authSlice.reducer;
