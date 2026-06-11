import { Currency, Timezone } from "../../professional/models/ProfessionalInterface";
import { User } from "../../shared/model/AuthInterfaces";

interface UserProfileFormData {
    firstName: string;
    lastName: string;
    title: string;
    email: string;
    phone: string;
    bio: string;
    photo: string;
    cover: string;
    socialLinks: string[];
}

interface Address {
    street: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
}

interface CompanyFormData {
    minHourly?: string;
    maxHourly?: string;
    name: string;
    tradingName: string;
    industry: string;
    size: string;
    description: string;
    foundedYear: string;
    phone: string;
    registrationNumber: string;
    vatNumber: string;
    taxId: string;
    legalStatus: string;
    address: Address;
    email: string;
    website: string;
}
interface UserPreferences {
    id: string;
    currency: string;
    startAt: string;
    endAt: string;
    minBudget: number;
    maxBudget: number;
    timezone: string;
    expertise: string[];
    projectTypes: string[];
    createdAt: string;
    updatedAt: string;
    userId: User;
}
export interface Company {
    id: string;
    name: string;
    legalStatus: { id: string; name: string };
    industry: { id: string; name: string };
    companySize: { id: string; name: string };
    postalCode: string;
    state: string;
    city: string;
    address: string;
    phone: string;
    email: string;
    website: string;
    taxId: string;
    isVatValid?:boolean;
    vatNumber: string;
    registrationNumber: string;
    year: number;
    description: string;
    trading: string;
    createdAt: string;
    updatedAt: string;
    userId: User;
}

// models.ts or wherever ClientState is defined
interface VerificationData {
    addressProofStatus: { id: string; name: string };
    businessStatus: { id: string; name: string };
    addressProofRemarks: string;
    businessRemarks: string;
    identityRemarks: string;
    identityStatus: { id: string; name: string };
    addressProof: { id: string; path: string };
    business: { id: string; path: string };
    identity: { id: string; path: string };
    userId: User; // or a detailed `User` type if defined
    id: string;
    createdAt: string;
    updatedAt: string;
}
interface NotificationSettings {
    id: string;
    userId: User;
    pushInvite: boolean;
    emailInvite: boolean;
    pushMarketing: boolean;
    pushProposal: boolean;
    pushMessage: boolean;
    pushProject: boolean;
    emailMarketing: boolean;
    emailProposal: boolean;
    emailMessage: boolean;
    emailProject: boolean;
    createdAt: string;
    updatedAt: string;
}

interface Visibility {
    id: string;
    name: string;
}

interface UserPrivacy {
    userId: User;
    visibility: Visibility;
    isShowAvailability: boolean;
    isShowEarnings: boolean;
    isShowLocation: boolean;
    isShowContact: boolean;
    isShowBudget: boolean;
    id: string;
    createdAt: string;
    updatedAt: string;
}
export interface TypeCategory {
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
interface PersonalValidationErrors {
    name?: string;
    title?: string;
    bio?: string;
    phone?: string;
    socialLinks?: string;
    location?: string;

    // Add other personal fields as needed
}

interface CompanyValidationErrors {
    name?: string;
    description?: string;
    founded?: string;
    website?: string;
    industry?: string;
    companySize?: string;
    location?: string;
    // Add other company fields as needed
}

interface ValidationPersonalErrors {
    personal: PersonalValidationErrors;
}
interface ValidationCompanyErrors {
    company: CompanyValidationErrors;
}
interface VATValidationResponse {
  valid: boolean;
  database?: string;
  format_valid?: boolean;
  query?: string;
  country_code?: string;
  vat_number?: string;
  company_name?: string;
  company_address?: string;
}
interface ClientState {
    userPreferences: UserPreferences | null;
    company: Company | null;
    verificationData: VerificationData | null;
    notificationSettings: NotificationSettings | null;
    userPrivacy: UserPrivacy | null;
    typeCategories: TypeCategory[];
    error: string | null;
      vatValidation: VATValidationResponse | null;
}

export type {
    UserProfileFormData,
    Address,
    CompanyFormData,
    UserPreferences,
    ClientState,
    VerificationData,
    NotificationSettings,
    ValidationCompanyErrors,
    ValidationPersonalErrors,
};
