import { createSlice } from "@reduxjs/toolkit";
import {
    adminupdateVerification,
    createUserCategories,
    deleteUserCategories,
    getAllUserCounts,
    getAllUsers,
    getAllVerifications,
    getUserCategories,
    updateUserCategories,
} from "../Actions";
import { AdminState } from "../../modules";

const initialState: AdminState = {
    allUsers: {
        data: [],
        totalCount: 0,
        hasNextPage: false,
    },
    userCounts: null,
    categories: [],
    error: null,
    verifications: [],
};

const adminSlice = createSlice({
    name: "admin",
    initialState,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(deleteUserCategories.fulfilled, (state, action) => {
                state.categories = state.categories.filter(item => item.id !== action.payload.id);
            })
            .addCase(getUserCategories.fulfilled, (state, action) => {
                if (action.payload) {
                    state.categories = action.payload;
                    state.error = null;
                } else {
                    state.categories = [];
                }
            })
             .addCase(getAllUserCounts.fulfilled, (state, action) => {
                if (action.payload) {
                    state.userCounts = {
                        totalUsers: action.payload.totalUsers || 0,
                        professionals: action.payload.professionals || 0,
                        internationalProfessionals: action.payload.internationalProfessionals || 0,
                        clients: action.payload.clients || 0,
                        internationalClients: action.payload.internationalClients || 0,
                        emergencyProfessionals: action.payload.emergencyProfessionals || 0
                    };
                }
            })
            .addCase(createUserCategories.fulfilled, (state, action: any) => {
                // Append new availabilities to the existing state
                state.categories = [...state.categories, action.payload];
            })
            .addCase(updateUserCategories.fulfilled, (state, action: any) => {
                // Find and update the specific availability
                const updated = action.payload;
                const index = state.categories.findIndex(item => item.id === updated.id);
                if (index !== -1) {
                    state.categories[index] = updated;
                }
            })
            .addCase(getAllVerifications.fulfilled, (state, action) => {
                state.verifications = action.payload?.data || [];
                state.error = null;
            })
            .addCase(adminupdateVerification.fulfilled, (state, action) => {
                const updatedVerification = action.payload;
                if (!updatedVerification) return;

                const index = state.verifications.findIndex(v => v.id === updatedVerification.id);
                if (index !== -1) {
                    state.verifications[index] = updatedVerification;
                } else {
                    // optional: if not found, add it
                    state.verifications.push(updatedVerification);
                }
            })
            .addCase(getAllUsers.fulfilled, (state, action) => {
                state.allUsers = {
                    data: action.payload.data, // This will always contain only 10 users (current page)
                    totalCount: action.payload.totalCount,
                    hasNextPage: action.payload.hasNextPage,
                    // currentPage: action.meta.arg.page, // Track current page
                };
            })
            .addCase(getUserCategories.rejected, (state, action) => {
                state.error = action.payload as string;
            });
    },
});

export default adminSlice.reducer;
