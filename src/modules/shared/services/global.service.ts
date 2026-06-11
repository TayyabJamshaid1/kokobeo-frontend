import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { VisibilityEnum } from "../model";

interface GlobalServiceFunctions {
    getBaseUrl: () => string;
    getStorage: (key: string) => Promise<any>;
    setStorage: (key: string, value: any) => Promise<void>;
    removeStorage: (key: string) => Promise<void>;
    clearStorage: () => Promise<void>;
    showToast: (type: string, title: string, description: string) => any;
    hideToast: () => any;
    showAlertWithInput: (header: string) => any;
    showAlert: (header: string, description: string) => any
    showConfirmAlert: (header: string, description: string, cancelBtnText: string, confirmBtnText: string) => Promise<boolean>
}

const getBaseUrl = (): string => {
    return process.env.REACT_APP_API_BASE_URL;
};

const getStorage = async (key: string): Promise<any> => {
    try {
        const response = localStorage.getItem(key);
        return response ? JSON.parse(response) : null;
    } catch (error) {
        throw new Error("Error retrieving data from Local Storage");
    }
};

const setStorage = async (key: string, value: any): Promise<void> => {
    try {
        await localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        throw new Error("Error storing data in localStorage");
    }
};

const removeStorage = async (key: string): Promise<void> => {
    try {
        await localStorage.removeItem(key);
    } catch (error) {
        throw new Error("Error removing data from localStorage");
    }
};

const clearStorage = async (): Promise<void> => {
    try {
        await localStorage.clear();
    } catch (error) {
        throw new Error("Error clearing localStorage");
    }
};

const showToast = (type: string, title: string, description: string): any => {
    const message = description ? `${title} - ${description}` : title;

    switch (type) {
        case "success":
            toast.success(message);
            break;
        case "error":
            toast.error(message);
            break;
        case "info":
            toast.info(message);
            break;
        case "warn":
        case "warning":
            toast.warn(message);
            break;
        default:
            toast(message);
            break;
    }
};

const hideToast = (): any => {
    toast.dismiss();
};

const showAlert = (header: string, description: string): any => {
    alert(`${header}\n${description}`);
};

const showAlertWithInput = (header: string): any => {
    return new Promise((resolve, reject) => {
        const result = prompt(header);
        if (result !== null) {
            resolve(result);
        } else {
            reject(false);
        }
    });
};

const showConfirmAlert = (header: string, description: string, cancelBtnText = "Cancel", confirmBtnText = "Ok"): Promise<boolean> => {
    return new Promise((resolve, reject) => {
        const confirmed = window.confirm(`${header}\n${description}`);
        if (confirmed) {
            resolve(true);
        } else {
            reject(false);
        }
    });
};

const GlobalService: GlobalServiceFunctions = {
    getBaseUrl,
    getStorage,
    setStorage,
    removeStorage,
    clearStorage,
    showToast,
    hideToast,
    showAlertWithInput,
    showAlert,
    showConfirmAlert
};

 const industries = [
  { value: "1", label: "Technology" },
  { value: "2", label: "Finance" },
  { value: "3", label: "Healthcare" },
  { value: "4", label: "Education" },
  { value: "5", label: "Retail" },
  { value: "6", label: "Manufacturing" },
  { value: "7", label: "Professional Services" },
];
 const companySizes = [
  { value: "1", label: "1-10 employees" },
  { value: "2", label: "11-50 employees" },
  { value: "3", label: "51-200 employees" },
  { value: "4", label: "201-500 employees" },
  { value: "5", label: "501-1000 employees" },
  { value: "6", label: "1000+ employees" },
];
const getLabelById = (arr: { value: string; label: string }[], id: string) => {
  const item = arr.find(i => i.value === id);
  return item ? item.label : "";
};
 const languagePreferences = [
  { value: "1", label: "Basic" },
  { value: "2", label: "Professional" },
  { value: "3", label: "Native" },
];
 const legalStatusOptions = [
  { value: "1", label: "Limited Company" },
  { value: "2", label: "Limited Liability Partnership" },
  { value: "3", label: "Partnership" },
  { value: "4", label: "Sole Trader" },
  { value: "5", label: "Public Limited Company" },
];
const countryOptions = [
  { value: "", label: "Select Country" },
  { value: "UK", label: "United Kingdom" },
  { value: "US", label: "United States" },
  { value: "CA", label: "Canada" },
  { value: "AU", label: "Australia" },
  // Add more countries as needed
];
const currencyOptions = [
    { label: "Select Currency", value: "" },
    { label: "USD", value: "USD" },
    { label: "EUR", value: "EUR" },
    { label: "GBP", value: "GBP" },
];
const visibilityOptions = [
    { label: "Public", value: VisibilityEnum.Public },
    { label: "Private", value: VisibilityEnum.Private },
    { label: "Contacts Only", value: VisibilityEnum.Contacts_Only },
];

const timezoneOptions = [
    { label: "Select Timezone", value: "" },
    { label: "GMT+0", value: "GMT+0" },
    { label: "GMT+1", value: "GMT+1" },
    { label: "GMT-5", value: "GMT-5" },
];
const getCurrentDateAndTime = (inputDate?): string => {
        const date = inputDate ? new Date(inputDate) : new Date();
        const hours = date.getHours() > 9 ? date.getHours() : "0" + date.getHours();
        const minutes = date.getMinutes() > 9 ? date.getMinutes() : "0" + date.getMinutes();
        const seconds = date.getSeconds() > 9 ? date.getSeconds() : "0" + date.getSeconds();
        const day = date.getDate() > 9 ? date.getDate() : "0" + date.getDate();
        const month = date.getMonth() + 1 > 9 ? date.getMonth() + 1 : "0" + (date.getMonth() + 1);
        const year = date.getFullYear() > 9 ? date.getFullYear() : "0" + date.getFullYear();
        return year + "-" + month + "-" + day + "T" + hours + ":" + minutes + ":" + seconds;
    };
function formatTimeTo12Hour(timeStr: string): string {
    if (!timeStr) return "";
    const [hourStr, minute] = timeStr.split(":");
    let hour = parseInt(hourStr, 10);
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12 || 12; // Convert to 12-hour format
    return `${hour}:${minute} ${ampm}`;
}

export { GlobalService,industries,companySizes,legalStatusOptions,countryOptions,timezoneOptions,currencyOptions,getCurrentDateAndTime,visibilityOptions,getLabelById,formatTimeTo12Hour,languagePreferences };