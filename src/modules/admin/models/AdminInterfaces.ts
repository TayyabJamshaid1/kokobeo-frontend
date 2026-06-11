import { Category } from "../../categories";
import { User } from "../../shared/model";

interface Status {
    id: string;
    name: string;
}
interface Verification {
    id: string;
    userId: User;
    businessFiles: File[];
    identityFiles: File[];
    addressProofFiles: File[];
    addressProofStatus: Status;
    businessStatus: Status;
    identityStatus: Status;
    addressProofRemarks: string;
    businessRemarks: string;
    identityRemarks: string;
    createdAt: string;
    updatedAt: string;
}
interface UserData {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    socialLinks: string[];
    hourlyRate: number;
    bio: string;
    provider: string;
    socialId: string;
    title: string;
    photo: {
        id: string;
        path: string;
    };
    role: {
        id: string;
        name: string;
    };
    status: {
        id: string;
        name: string;
    };
    createdAt: string;
    updatedAt: string;
    deletedAt: string;
}
interface UserCountsResponse {
    totalUsers: number;
    professionals: number;
    internationalProfessionals: number;
    clients: number;
    internationalClients: number;
    emergencyProfessionals: number;
}

interface AdminState {
    allUsers: {
        data: UserData[];
        totalCount: number;
        hasNextPage: boolean;
    };
    categories: Category[];
    verifications: Verification[];
    error: string | null;
     userCounts: {
        totalUsers: number;
        professionals: number;
        internationalProfessionals: number;
        clients: number;
        internationalClients: number;
        emergencyProfessionals: number;
    } | null;
}

export type { AdminState, Verification,UserCountsResponse };
