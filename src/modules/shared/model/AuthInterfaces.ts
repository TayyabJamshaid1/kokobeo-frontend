interface LoginErrorsType {
    email?: string;
    password?: string;
}

interface ResetErrorsType {
    password?: string;
    confirmPassword?: string;
}
interface ForgotType {
    email?: string;
}
interface LoginPayload {
    email: string;
    password: string;
}
interface GooglePayload {
    idToken: string;
    userRole?: number;
}
interface FacebookPayload {
    accessToken: string;
    userRole?: number;
}
interface ApplePayload {
    idToken: string;
    userRole?: number;
    firstName?: string;
    lastName?: string;
}
interface RegisterPayload {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    userType: number;
    agreedToTerms: boolean;
}
interface ResetPayload {
    password: string;
    hash: string;
}
interface ConfirmEmailPayload {
    hash: string;
}

interface ResendEmailPayload {
    id: string;
    email: string;
}
interface RegisterErrorsType {
    email?: string;
    password?: string;
    confirmPassword?: string;
    firstName?: string;
    lastName?: string;
    userType?: number;
    agreedToTerms?: string;
}
interface Role {
    id: string;
}

interface Status {
    id: string;
}

interface FilePhoto {
    id: string;
    path: string;
}

interface User {
    id: string;
    email: string;
    provider: string;
    socialId: string | null;
    firstName: string;
    lastName: string;
    role: Role;
    status: Status;
    createdAt: string;
    updatedAt: string;
    bio?: string;
    address?:string;
    hourlyRate?: number;
    photo?: FilePhoto;
    cover?: FilePhoto;
    socialLinks?: string[];
    title?: string;
}
interface Currency {
    initial: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
}
interface Timezone {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
}
interface GeneralSetting {
    id: string;
    userId: User;
    currencyId: Currency;
    timezoneId: Timezone;
    languageId: Currency;
    createdAt: string;
    updatedAt: string;
}
interface TypeCategory {
    type: {
        id: string;
        name: string;
    };
    isEmergency: boolean;
    isRequireVerification: boolean;
    requirements: string[];
    description: string;
    name: string;
    id: string;
    createdAt: string;
    updatedAt: string;
}

interface Job {
    id: string;
    title: string;
    description: string;
    address: string;
    city: string;
    province: string;
    postalCode: number;
    budget: number;
    isQuote: boolean;
    isEmergency: boolean;
    createdAt: string;
    updatedAt: string;
    categoryId: TypeCategory;
}
interface AuthState {
       jobs: Job[];
    allgeneralSetting: GeneralSetting[];
    generalSetting: GeneralSetting | null;
    user: User | null;
    token: string | null;
    isAuthenticated: boolean;
    error: string | null;
    timezones: Timezone[];
    languages: Currency[];
    currencies: Currency[];
    rehydrated: boolean;
}

interface AuthResponse {
    refreshToken: string;
    token: string;
    tokenExpires: number;
    user: User;
}

export type {
    ForgotType,
    LoginErrorsType,
    RegisterErrorsType,
    User,
    AuthResponse,
    ResendEmailPayload,
    RegisterPayload,
    LoginPayload,
    ResetErrorsType,
    ResetPayload,
    ConfirmEmailPayload,
    GooglePayload,
    FacebookPayload,
    ApplePayload,
    AuthState,
};
