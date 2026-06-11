// slices/clientSlice.ts
import { createSlice } from "@reduxjs/toolkit";
import {
    createUserCompany,
    createUserNotifications,
    createUserPrivacies,
    currentUserVerificationData,
    getTypeCategories,
    getUserCompanies,
    getUserNotifications,
    getUserPreferences,
    getUserPrivacies,
    updateUserCompanies,
    updateUserPreferences,
    validateVATNumber,
} from "../Actions/ClientActions";
import { ClientState } from "../../modules/user/models";
import { createGeneralSetting, UpdateGeneralSettings } from "../Actions/ProfessionalActions";

const initialState: ClientState = {
    userPreferences: null,
    company: null,
    verificationData: null,
    notificationSettings: null,
    vatValidation: null,
    typeCategories: [],
    error: null,
    userPrivacy: null,
};

const clientSlice = createSlice({
    name: "client",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(getUserPreferences.fulfilled, (state, action) => {
                state.userPreferences = action.payload;
                state.error = null;
            })
            .addCase(getUserPreferences.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Failed to fetch preferences";
            })
            .addCase(updateUserPreferences.fulfilled, (state, action) => {
                state.userPreferences = action.payload;
                state.error = null;
            })
            .addCase(updateUserCompanies.fulfilled, (state, action) => {
                state.company = action.payload;
                state.error = null;
            })

            .addCase(getUserCompanies.fulfilled, (state, action) => {
                state.company = action.payload;
                state.error = null;
            })
            .addCase(currentUserVerificationData.fulfilled, (state, action) => {
                state.verificationData = action.payload;
                state.error = null;
            })

            .addCase(getUserNotifications.fulfilled, (state, action) => {
                state.notificationSettings = action.payload;
            })
            .addCase(createUserCompany.fulfilled, (state, action) => {
                state.company = action.payload;
            })
            .addCase(createUserNotifications.fulfilled, (state, action) => {
                state.notificationSettings = action.payload;
            })
            .addCase(validateVATNumber.fulfilled, (state, action) => {
                state.vatValidation = action.payload;
            })
            .addCase(getUserPrivacies.fulfilled, (state, action) => {
                state.userPrivacy = action.payload;
            })
            .addCase(getTypeCategories.fulfilled, (state, action) => {
                state.typeCategories = action.payload || [];
            })
            .addCase(createUserPrivacies.fulfilled, (state, action) => {
                state.userPrivacy = action.payload;
            })

            .addCase(currentUserVerificationData.rejected, (state, action) => {
                state.error = typeof action.payload === "string" ? action.payload : "Failed to fetch verification data";
            });
    },
});

export default clientSlice.reducer;
