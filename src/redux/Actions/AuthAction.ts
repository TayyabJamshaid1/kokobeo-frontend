// authActions.js or inside authSlice.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import { GlobalService, HttpService } from "../../modules";
import {
    ApplePayload,
    AuthResponse,
    ConfirmEmailPayload,
    FacebookPayload,
    ForgotType,
    GooglePayload,
    LoginPayload,
    RegisterPayload,
    ResendEmailPayload,
    ResetPayload,
    User,
} from "../../modules/shared/model/AuthInterfaces";
import { hideLoader, showLoader } from "../Slices/loadingSlice";
import { getAuthErrorMessage } from "../../modules/auth/AuthErrorHandling";

export const registerUser = createAsyncThunk<AuthResponse, RegisterPayload>(
    "auth/registerUser",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.post("api/v1/auth/email/register", formData);
            dispatch(hideLoader());
            const confirmUserInfo = {
                id: response?.user?.id,
                email: response?.user?.email,
            };
            await GlobalService.setStorage("confirmUserInfo", JSON.stringify(confirmUserInfo));

            const active_user_id = parseInt(response?.user?.status?.id);

            if (active_user_id == 2) {
                GlobalService.showToast("success", "Success", "Verify Your Email ");
            } else {
                await GlobalService.setStorage("refreshToken", response.refreshToken);
                await GlobalService.setStorage("token", response.token);
                await GlobalService.setStorage("user", response.user);

                GlobalService.showToast("success", "Success", "User Register Successfully");
            }

            return response; // now returns full AuthResponse
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.password || "User Registered failed";

            const message = getAuthErrorMessage(errorKey, "User Registered failed");
            GlobalService.showToast("error", "Registered Failed", message);
            return rejectWithValue(errorKey);
        }
    }
);

export const loginUser = createAsyncThunk<AuthResponse, LoginPayload>(
    "auth/loginUser",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response: AuthResponse = await HttpService.post("api/v1/auth/email/login", formData);

            dispatch(hideLoader());

            const active_user_id = parseInt(response?.user?.status?.id);
            const confirmUserInfo = {
                id: response?.user?.id,
                email: response?.user?.email,
            };
            await GlobalService.setStorage("confirmUserInfo", JSON.stringify(confirmUserInfo));

            if (active_user_id == 2) {
                GlobalService.showToast("success", "Success", "Verify Your Email ");
            } else {
                await GlobalService.setStorage("token", response.token);
                await GlobalService.setStorage("refreshToken", response.refreshToken);
                await GlobalService.setStorage("user", response.user);
                GlobalService.showToast("success", "Success", "Login Successful");
            }

            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.password || "User login failed";

            const message = getAuthErrorMessage(errorKey, "User login failed");
            GlobalService.showToast("error", "Login Failed", message);
            return rejectWithValue(errorKey);
        }
    }
);
export const googleLogin = createAsyncThunk<AuthResponse, GooglePayload>(
    "auth/googleLogin",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/google/login", formData);
            dispatch(hideLoader());
            await GlobalService.setStorage("token", response.token);
            await GlobalService.setStorage("user", response.user);
            return response; // now returns full AuthResponse
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.email || errorData?.google || "Google login failed";

            GlobalService.showToast("error", "Google Login Failed", errorMessage);
            return rejectWithValue(errorMessage);
        }
    }
);
export const facebookLogin = createAsyncThunk<AuthResponse, FacebookPayload>(
    "auth/facebookLogin",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/facebook/login", formData);
            dispatch(hideLoader());
            await GlobalService.setStorage("token", response.token);
            await GlobalService.setStorage("user", response.user);
            return response; // now returns full AuthResponse
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.email || errorData?.facebook || "Facebook login failed";

            GlobalService.showToast("error", "Facebook Login Failed", errorMessage);
            return rejectWithValue(errorMessage);
        }
    }
);

export const appleLogin = createAsyncThunk<AuthResponse, ApplePayload>(
    "auth/appleLogin",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/apple/login", formData);
            dispatch(hideLoader());
            await GlobalService.setStorage("token", response.token);
            await GlobalService.setStorage("user", response.user);
            return response; // now returns full AuthResponse
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.email || errorData?.facebook || "Apple login failed";

            GlobalService.showToast("error", "Apple Login Failed", errorMessage);
            return rejectWithValue(errorMessage);
        }
    }
);
export const ForgotPassword = createAsyncThunk<void, ForgotType>(
    "auth/ForgotPassword",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/forgot/password", formData);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "Email Sent Successfully");
            // return response; // now returns full AuthResponse
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.password || errorData?.hash || "Forgot Password failed";

            const message = getAuthErrorMessage(errorKey, "Forgot Password failed");
            GlobalService.showToast("error", "Forget Password Failed", message);
            return rejectWithValue(errorKey);
        }
    }
);

export const ResetPassword = createAsyncThunk<void, ResetPayload>(
    "auth/ResetPassword",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/reset/password", formData);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "Password Reset Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.password || errorData?.hash || "Reset Password failed";

            const message = getAuthErrorMessage(errorKey, "Reset password failed");
            GlobalService.showToast("error", "Reset failed", message);
            return rejectWithValue(errorKey);
        }
    }
);

export const ConfirmEmail = createAsyncThunk<void, ConfirmEmailPayload>(
    "auth/ConfirmEmail",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/email/confirm", formData);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "Email Confirmed Successfully");
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.error || errorData?.hash || "Email Confirmed failed";

            const message = getAuthErrorMessage(errorKey, "Email Confirmed failed");
            GlobalService.showToast("error", "Email Confirmed failed", message);
            return rejectWithValue(errorKey);
        }
    }
);
export const ResendEmail = createAsyncThunk<void, ResendEmailPayload>(
    "auth/ResendEmail",
    async (formData, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.post("api/v1/auth/email/resend", formData);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "Resend Email Successfully");
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorKey = errorData?.email || errorData?.error || errorData?.hash || "Resend Email failed";

            const message = getAuthErrorMessage(errorKey, "Resend Email failed");
            GlobalService.showToast("error", "Resend Email failed", message);
            return rejectWithValue(errorKey);
        }
    }
);
export const getAllJobs = createAsyncThunk<any, any>("auth/getAllJobs", async (_, { dispatch, rejectWithValue }) => {
    try {
        dispatch(showLoader());
        const response = await HttpService.get("api/v1/jobs", false, {});

        dispatch(hideLoader());
        return response;
    } catch (error: any) {
        dispatch(hideLoader());
        const errorData = error?.data?.errors;
        const errorMessage = errorData?.hash || errorData?.email || "Getting Jobs  failed";

        console.log(error);
        return rejectWithValue(errorMessage);
    }
});
export const LogoutUser = createAsyncThunk<void, any>(
    "auth/LogoutUser",
    async (data, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.post(
                "api/v1/auth/logout",
                {},
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Logout Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            if (error.data.statusCode == 401) {
                //  dispatch(LogoutManually())
                return error.data.statusCode;
            }
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User Logout failed";
            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const refreshToken = createAsyncThunk<any, any>(
    "auth/refreshToken",
    async (data, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.post(
                "api/v1/auth/refresh",
                {},
                { "Content-Type": "application/json" },
                true,
                true
            );
            await GlobalService.setStorage("refreshToken", response.refreshToken);
            await GlobalService.setStorage("token", response.token);
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "Token Refresh Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "Token Refresh failed";

            GlobalService.showToast("error", "Token Refresh failed", errorMessage);
            return rejectWithValue(errorMessage);
        }
    }
);
export const UpdateUserProfile = createAsyncThunk<User, { id: string; data: any }>(
    "auth/UpdateUserProfile",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                `api/v1/users/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Profile Updated Successfully");

            return response; // This should be the updated user object
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorKey =
                errorData?.email ||
                errorData?.photo ||
                errorData?.role ||
                errorData?.status ||
                "User Update Profile failed";

            const message = getAuthErrorMessage(errorKey, "User Update Profile failed");
            GlobalService.showToast("error", "User Update Profile failed", message);
            return rejectWithValue(errorKey);
        }
    }
);
export const uploadUserImage = createAsyncThunk<any, { file: any }>(
    "auth/uploadUserImage",
    async ({ file }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const formData = new FormData();
            formData.append("file", file);

            const response = await HttpService.post(
                "api/v1/files/upload",
                formData,
                { "Content-Type": "multipart/form-data" },
                true
            );

            dispatch(hideLoader());

            return response;
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorKey =
                errorData?.email ||
                errorData?.photo ||
                errorData?.role ||
                errorData?.status ||
                "User Update Image failed";

            const message = getAuthErrorMessage(errorKey, "User Update Image failed");
            GlobalService.showToast("error", "User Update Image failed", message);
            return rejectWithValue(errorKey);
        }
    }
);

export const getAllCurrencies = createAsyncThunk<any, any>(
    "auth/getAllCurrencies",
    async ({ isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get("api/v1/currencies", true, {});
            if (isShowLoader) {
                dispatch(hideLoader());
            }
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "Getting Currencies  failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const getAllTimezones = createAsyncThunk<any, any>(
    "auth/getAllTimezones",
    async ({ isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get("api/v1/timezones", true, {});
            if (isShowLoader) {
                dispatch(hideLoader());
            }
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "Getting Timezones  failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);

export const getAllLanguages = createAsyncThunk<any, any>(
    "auth/getAllLanguages",
    async ({ isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get("api/v1/languages", true, {});
            if (isShowLoader) {
                dispatch(hideLoader());
            }
            return response;
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "Getting Languages  failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const createGeneralClientSetting = createAsyncThunk<any, { data: any }>(
    "auth/createGeneralClientSetting",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.post(
                "api/v1/general-settings",
                data,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            // GlobalService.showToast("success", "Success", "General Settings Created Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "General Settings created failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const UpdateClientGeneralSettings = createAsyncThunk<any, { id: string; data: any }>(
    "auth/UpdateClientGeneralSettings",
    async ({ id, data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.patch(
                `api/v1/general-settings/${id}`,
                data,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            // GlobalService.showToast("success", "Success", "General Settings Updated Successfully");
            return response;
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "General Settings Update failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getUserGeneralSettingAll = createAsyncThunk<any, any>(
    "auth/getUserGeneralSettingAll",
    async ({ id, isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get(
                `api/v1/general-settings/user/all/${id}`,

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
            const errorMessage = errorData?.hash || errorData?.email || "General Settings failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const deleteUserGeneralSetting = createAsyncThunk<any, { id: string }>(
    "professionals/deleteUserGeneralSetting",
    async ({ id }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());

            const response = await HttpService.deleteRecord(
                `api/v1/general-settings/${id}`,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());

            GlobalService.showToast("success", "Success", "User Language deleted Successfully");
            return { id };
        } catch (error: any) {
            dispatch(hideLoader());

            const errorData = error?.data?.errors;
            const errorMessage = errorData?.hash || errorData?.email || "User deleted language failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const getUserGeneralSetting = createAsyncThunk<any, any>(
    "auth/getUserGeneralSetting",
    async ({ id, isShowLoader = true }, { dispatch, rejectWithValue }) => {
        try {
            if (isShowLoader) {
                dispatch(showLoader());
            }
            const response = await HttpService.get(
                `api/v1/general-settings/user/${id}`,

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
            const errorMessage = errorData?.hash || errorData?.email || "General Settings failed";

            console.log(error);
            return rejectWithValue(errorMessage);
        }
    }
);
export const UpdateUserPassword = createAsyncThunk<User, { data: any }>(
    "auth/UpdateUserPassword",
    async ({ data }, { dispatch, rejectWithValue }) => {
        try {
            dispatch(showLoader());
            const response = await HttpService.patch(
                "api/v1/auth/me",
                data,
                { "Content-Type": "application/json" },
                true
            );
            dispatch(hideLoader());
            console.log(response);
            
            GlobalService.showToast("success", "Success", "User Password Updated Successfully");

            return response; // This should be the updated user object
        } catch (error: any) {
            dispatch(hideLoader());
            const errorData = error?.data?.errors;
            const errorKey =
                errorData?.email ||
                errorData?.password ||
                errorData?.oldPassword ||
                errorData?.photo ||
                errorData?.role ||
                errorData?.status ||
                "User Update Password failed";

            const message = getAuthErrorMessage(errorKey, "User Update Password failed");
            GlobalService.showToast("error", "User Update Password failed", message);
            return rejectWithValue(errorKey);
        }
    }
);
