import { User } from "../../shared/model/AuthInterfaces";

interface Availability {
  id: string;
  day: string;
  startAt: string;
  endAt: string;
  isAvailable: boolean;
  isEmergency?:boolean;
  createdAt: string;
  updatedAt: string;
  userId: User
}
interface Certificate {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate: string;
  createdAt: string;
  updatedAt: string;
  userId: User;
}
interface Education {
  id: string;
  year: number;
  school: string;
  degree: string;
  createdAt: string;
  updatedAt: string;
  userId: User;
}
 interface Experience {
  id: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
  createdAt: string;
  updatedAt: string;
  userId: User
}
 interface Portfolio {
  id: string;
  title: string;
  link: string;
  description: string;
  technology: string[];
  createdAt: string;
  updatedAt: string;
  userId: User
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
  languageId:Currency;
  createdAt: string;
  updatedAt: string;
}
interface UserSkill {
  id: string;
  endorsement: number;
  createdAt: string;
  updatedAt: string;
  level: {
    id: string;
    name: string;
  };
  userId: User;
  skillId: {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
  };
}
interface ProfessionalState {
  emergencyAvailabilities:Availability[];
  availabilities: Availability[];
  education:Education[];
  certificates: Certificate[];
  experience: Experience[];
  portfolio:Portfolio[];
  error: string | null;
  skills: UserSkill[];
}
// models/ProfessionalInterface.ts



export type {Availability,ProfessionalState,Certificate,Education,Experience,Portfolio,Currency,Timezone,GeneralSetting,UserSkill};