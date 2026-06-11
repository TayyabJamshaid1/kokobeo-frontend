import { hideLoader, showLoader } from "../Slices/loadingSlice";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { GlobalService, HttpService } from "../../modules";
import { CompanyFormData } from "../../modules/user/models";
import axios from "axios";

export const createUserPreferences = createAsyncThunk<any, { data: any }>(
    "client/createUserPreferences",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/user-preferences",
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Preferences created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created Preferences failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserPreferences = createAsyncThunk<any, { id: string; data: any }>(
    "client/updateUserPreferences",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/user-preferences/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update Preferences failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getUserPreferences = createAsyncThunk<any, { id: string; isShowLoader?: boolean }>(
    "client/getUserPreferences",
    async ({ id, isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get(
                `api/v1/user-preferences/user/${id}`,

                true,
                {}
            );
            if (isShowLoader) {
                dispatch(hideLoader());
            }
            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response;
            }

            // GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Getting Preferences failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
// In your ClientActions file
export const validateVATNumber = createAsyncThunk(
    "client/validateVAT",
    async (vatNumber: string, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${process.env.REACT_APP_VAT_BASE_URL}`, {
                params: {
                    access_key: process.env.REACT_APP_VAT_ACCESS_KEY,
                    vat_number: vatNumber,
                    format: 1,
                },
            });            
            return response.data;
        } catch (error) {
            return rejectWithValue({ valid: false });
        }
    }
);
export const createUserCompany = createAsyncThunk<any, { data: any }>(
    "client/createUserCompany",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/companies",
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());
            GlobalService.showToast("success", "Success", "User company created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created company failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getUserCompanies = createAsyncThunk<any, { id: string; isShowLoader?: boolean }>(
    "client/getUserCompanies",
    async ({ id, isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get(
                `api/v1/companies/user/${id}`,

                true,
                {}
            );
            if (isShowLoader) {
                dispatch(hideLoader());
            }
            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response;
            }
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Companies fetching failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserCompanies = createAsyncThunk<any, { id: string; data: any }>(
    "client/updateUserCompanies",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/companies/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Companies Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update Companies failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const currentUserVerificationData = createAsyncThunk<any, any>(
    "client/currentUserVerificationData",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            console.log(id);

            dispatch(showLoader());
            const response = await HttpService.get(`api/v1/verifications/user/${id}`, true, {});

            dispatch(hideLoader());
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User verification  failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const createUserVerificationData = createAsyncThunk<any, { data: any }>(
    "client/createUserVerificationData",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/verifications",
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Verifications created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created Verifications failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserVerification = createAsyncThunk<any, { id: string; data: any }>(
    "client/updateUserVerification",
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
export const getUserNotifications = createAsyncThunk<any, { id: string }>(
    "client/getUserNotifications",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.get(
                `api/v1/notification-settings/user/${id}`,

                true,
                {}
            );

            dispatch(hideLoader());

            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response;
            }

            // GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Notification settings failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const createUserNotifications = createAsyncThunk<any, { data: any }>(
    "client/createUserNotifications",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/notification-settings",
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Notifications created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created notifications failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserNotifications = createAsyncThunk<any, { id: string; data: any }>(
    "client/updateUserNotifications",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/notification-settings/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Notification Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update Notification failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const getUserPrivacies = createAsyncThunk<any, { id: string }>(
    "client/getUserPrivacies",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.get(
                `api/v1/user-privacies/user/${id}`,

                true,
                {}
            );

            dispatch(hideLoader());

            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response;
            }

            // GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Privacies settings failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const createUserPrivacies = createAsyncThunk<any, { data: any }>(
    "client/createUserPrivacies",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post(
                "api/v1/user-privacies",
                data,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Privacies created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created Privacies failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const updateUserPrivacies = createAsyncThunk<any, { id: string; data: any }>(
    "client/updateUserPrivacies",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/user-privacies/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );

            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Privacies Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Update Privacies failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const createUserJobs = createAsyncThunk<any, { data: any }>(
    "client/createUserJobs",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/jobs", data, { "Content-Type": "application/json" }, true);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Jobs created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User created Jobs failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getTypeCategories = createAsyncThunk<any, { id: number }>(
    "client/getTypeCategories",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.get(
                `api/v1/categories/type/${id}`,

                true,
                {}
            );

            dispatch(hideLoader());

            if (typeof response == "string" && response.length == 0) {
                return null;
            } else {
                return response;
            }

            // GlobalService.showToast("success", "Success", "User Preferences Updated Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Categories getting failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
