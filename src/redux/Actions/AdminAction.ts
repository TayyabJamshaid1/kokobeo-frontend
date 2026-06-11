import { hideLoader, showLoader } from "../Slices/loadingSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { GlobalService, HttpService, UserCountsResponse } from "../../modules";
export const getUserCategories = createAsyncThunk<any, any>(
    "admin/getUserCategories",
    async (_, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.get(
                "api/v1/categories",

                true,
                {}
            );
            dispatch(hideLoader());

            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response.data;
            }

            // GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Categories failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const createUserCategories = createAsyncThunk<any, { data: any }>(
    "admin/createUserCategories",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/categories",
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());
            GlobalService.showToast("success", "Success", "User Categories created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created Categories failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserCategories = createAsyncThunk<any, { id: string; data: any }>(
    "admin/updateUserCategories",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            console.log(data, id);

            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/categories/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User categories Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update categories failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const deleteUserCategories = createAsyncThunk<any, { id: string }>(
    "admin/deleteUserCategories",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.deleteRecord(
                `api/v1/categories/${id}`,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Categories deleted Successfully");
            return { id };
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User deleted Categories failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getAllVerifications = createAsyncThunk<any, any>(
    "admin/getAllVerifications",
    async (_, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.get("api/v1/verifications", true, {});

            dispatch(hideLoader());
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "All verification  failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const adminupdateVerification = createAsyncThunk<any, { id: string; data: any }>(
    "admin/adminupdateVerification",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/verifications/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());
            console.log(response);

            GlobalService.showToast("success", "Success", "User Verifications Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update Verifications failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const getAllUsers = createAsyncThunk<any, { page: number; limit: number; roles?: any[] }>(
    "admin/getAllUsers",
    async ({ page, limit, roles }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            // Prepare query parameters
            const params = new URLSearchParams();
            params.append("page", page.toString());
            params.append("limit", limit.toString());

            if (roles) {
                // Create filters object with roles array
                const filters = {
                    roles: roles.map(role => ({ id: role.id })),
                };
                // Stringify and encode the filters object
                params.append("filters", JSON.stringify(filters));
            }

            const response = await HttpService.get(`api/v1/users?${params.toString()}`, true, {});

            dispatch(hideLoader());
            console.log(response);

            if (!response?.data) {
                return {
                    data: [],
                    totalCount: 0,
                    hasNextPage: false,
                };
            }

            return {
                data: response.data,
                totalCount: response.totalCount || 0,
                hasNextPage: response.hasNextPage || false,
            };
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User fetching failed";
            return rejectWithValue(errorMessage);
        }
    }
);
export const getAllUserCounts = createAsyncThunk<UserCountsResponse | null>(
    "admin/getAllUserCounts",
    async (_, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.get("api/v1/users/counts", true, {});
            dispatch(hideLoader());
            
            if (typeof response === "string" && response.length === 0) {
                return null;
            } else {
                return response;
            }
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Counts fetching failed";
            return rejectWithValue(errorMessage);
        }
    }
);