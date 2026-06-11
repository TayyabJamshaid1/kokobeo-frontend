interface Category {
    id: string;
    type: TypeEnum
    isEmergency?: boolean
    isRequireVerification?: boolean
    requirements?: string[]
    description?: string
    name: string;
    createdAt: Date;
    updatedAt: Date;
}
interface CategoryType {
    id: string;
}

interface CategoryData {
    id?: string;
    name: string;
    type: CategoryType;
    description: string;
    requirements: string[];
    subcategories:string[];
     verificationRequired?: boolean;
        emergencyService?: boolean;
    isRequireVerification?: boolean;
    isEmergency?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export enum TypeEnum {
    "Local_Service" = 1,
    "International_Service" = 2,
}

export type{Category,CategoryData};