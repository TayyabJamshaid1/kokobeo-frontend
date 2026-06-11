import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    User,
    Edit,
    MapPin,
    Globe,
    Star,
    Shield,
    Link as LinkIcon,
    Award,
    FileText,
    Clock,
    DollarSign,
    Briefcase,
    Calendar,
    Languages,
    Mail,
    Phone,
    MessageSquare,
    X,
    Settings,
    Check,
    Camera,
    Building,
    Home,
    Users,
    ChartAreaIcon,
    Menu,
    Bell,
    Trash2,
    Plus,
} from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { BiAnalyse } from "react-icons/bi";
import { useSelector } from "react-redux";
import {
    createUserCompany,
    getAllCurrencies,
    getAllLanguages,
    getAllTimezones,
    getUserCompanies,
    getUserGeneralSetting,
    getUserGeneralSettingAll,
    getUserPreferences,
    updateUserCompanies,
    UpdateUserProfile,
    uploadUserImage,
    useAppDispatch,
} from "../../../redux";
import { hideLoader, selectLoaderValue, showLoader } from "../../../redux/Slices/loadingSlice";
import AboutComponent from "./ClientProfileComponents/AboutComponent";
import CompanyClientComponent from "./ClientProfileComponents/CompanyClientComponent";
import SharedHeader5 from "../../../Headers/SharedHeader5";
import { ValidationCompanyErrors, ValidationPersonalErrors } from "../../user";
import { NavLink, useNavigate } from "react-router-dom";
import { languagePreferences } from "../../shared";
import LanguageComponent from "./ClientProfileComponents/LanguageComponent";
import Spinner from "../../shared/components/Spinner";
import ContactComponent from "./ClientProfileComponents/ContactComponent";
import ImageSection from "./ClientProfileComponents/ImageSection";
import LocationComponent from "./ClientProfileComponents/LocationComponent";
import { RoleEnum } from "../../shared/model";
// import CompanyComponent from "./ClientProfileComponents/CompanyComponent";
const ClientProfile = () => {
    const { user, allgeneralSetting } = useSelector((state: any) => state.auth);
    const { company, userPreferences } = useSelector((state: any) => state.client);
    const dispatch = useAppDispatch();
    const [isLanguageEditing, setIsLanguageEditing] = useState(false);
    const isLoading = useSelector(selectLoaderValue);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedTab, setSelectedTab] = useState("overview");
    const [editedProfile, setEditedProfile] = useState(null);
    const [editingContact, setEditingContact] = useState(false);
    const [editingLocation, setEditingLocation] = useState(false);

    const navigate = useNavigate();
    const [validationPersonalErrors, setValidationPersonalErrors] = useState<ValidationPersonalErrors>({
        personal: {},
    });
    const [validationCompanyErrors, setValidationCompanyErrors] = useState<ValidationCompanyErrors>({
        company: {},
    });

    const [editingLanguages, setEditingLanguages] = useState([]);
    const [hasAddedNewLanguage, setHasAddedNewLanguage] = useState(false);
    const preferredLanguages =
        allgeneralSetting?.map(setting => ({
            id: setting.id, // Keep the ID for updates
            language: setting.languageId.id,
            languagePreferences: setting.languageLevel,
        })) || [];

    const startEditingLanguage = () => {
        // Start with current languages or empty array if none exist
        setEditingLanguages(
            preferredLanguages.length > 0 ? [...preferredLanguages] : [{ language: "", languagePreferences: "" }]
        );
        setIsLanguageEditing(true);
    };

    const sidebarItems = [
        { icon: <Home className="h-5 w-5" />, label: "Dashboard", href: "/clients" },
        { icon: <MessageSquare className="h-5 w-5" />, label: "Messages", href: "/client/messageandvideocall" },
        { icon: <FileText className="h-5 w-5" />, label: "My Orders", href: "/client/myorders" },
        { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", href: "/client/progress" },
        { icon: <Shield className="h-5 w-5" />, label: "Support Tickets", href: "/client/support" },
        { icon: <DollarSign className="h-5 w-5" />, label: "Wallet", href: "/client/Wallet" },
        { icon: <Bell className="h-5 w-5" />, label: "Notifications", href: "/client/myoffers" },
        { icon: <User className="h-5 w-5" />, label: "Profile", href: "/client/profile", active: true },
        { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "/client/profilesettings" },
        { icon: <BiAnalyse className="h-5 w-5" />, label: "Report", href: "/client/reports" },
    ];
    const [profileData, setProfileData] = useState({
        personal: {
            name: user?.firstName + " " + user?.lastName,
            title: user?.title,
            photo: user?.photo?.path || "",
            location: user?.address || "",
            cover:
                user?.cover?.path ||
                "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",

            bio: user?.bio || "",
            email: user?.email || "",
            phone: user?.phone || "",
            joined: "September 2023",
            lastActive: "Currently Active",
            verified: true,
            projectsPosted: 15,
            hiredProfessionals: 12,
            successRate: 95,
            totalSpent: 125000,
            responseTime: "2 hours",
            socialLinks: user?.socialLinks || [],
            company: {
                name: "",
                industry: "",
                size: "",
                founded: "",
                website: "",
                description: "",
            },
        },
        stats: {
            totalInvested: "£0+",
            avgProjectValue: "£15,000",
            completionRate: 0,
            repeatHireRate: 85,
            avgRating: 4.9,
            totalReviews: 45,
        },
        projectPreferences: {
            projectTypes: [],
            expertise: [],
            industries: [],
        },
        hiring: {
            activeJobs: 0,
            totalHires: 0,
            successfulProjects: 22,
            preferredSkills: ["React.js", "Node.js", "Python", "AWS", "UI/UX Design", "Mobile Development"],
        },
        achievements: [
            {
                title: "Top Client 2023",
                description: "Recognized for exceptional project management and professional relationships",
            },
            { title: "95% Success Rate", description: "Maintained high project success rate across all engagements" },
            { title: "Team Builder", description: "Successfully built and managed diverse remote teams" },
        ],
        reviews: {
            professional: [
                {
                    id: 1,
                    freelancer: {
                        name: "John Doe",
                        photo: "https://randomuser.me/api/portraits/men/1.jpg",
                        title: "Senior Full Stack Developer",
                    },
                    rating: 5,
                    date: "2024-01-15",
                    project: "E-commerce Platform Development",
                    comment:
                        "Emma is an exceptional client to work with. Clear communication and timely feedback made the project a great success.",
                },
            ],
        },
        activeProjects: [
            {
                id: "PRJ-2024-001",
                title: "E-commerce Platform Development",
                status: "in_progress",
                completion: 75,
                budget: 25000,
                timeline: "3 months",
                startDate: "2024-01-01",
                dueDate: "2024-03-31",
                team: [
                    {
                        name: "John Doe",
                        role: "Lead Developer",
                        photo: "https://randomuser.me/api/portraits/men/1.jpg",
                    },
                    {
                        name: "Sarah Wilson",
                        role: "UI/UX Designer",
                        photo: "https://randomuser.me/api/portraits/women/1.jpg",
                    },
                ],
                technologies: ["React", "Node.js", "MongoDB", "AWS"],
                nextMilestone: "Development Phase Completion",
            },
        ],
    });

    // When you first load the profile data:

    const startEditing = () => {
        setEditedProfile({ ...profileData.personal });
        setIsEditing(true);
        setIsLanguageEditing(true);
        setEditingLanguages(
            preferredLanguages.length > 0 ? [...preferredLanguages] : [{ language: "", languagePreferences: "" }]
        );
    };
    useEffect(() => {
        getProfileData();
    }, []);
    useEffect(() => {
         const formatJoinedDate = (dateString: string) => {
        if (!dateString) return "January 2023"; // Default fallback
        
        const date = new Date(dateString);
        const options: Intl.DateTimeFormatOptions = { 
            year: "numeric", 
            month: "long" 
        };
        return date.toLocaleDateString("en-US", options);
    };
        setProfileData(prev => ({
            ...prev,
            personal: {
                ...prev.personal,
                ...(user && {
                    name: `${user.firstName || ""} ${user.lastName || ""}`,
                    title: user.title || "",
                    photo: user?.photo?.path || "",
                    email: user.email || "",
                    phone: user.phone || "",
                    cover:
                        user?.cover?.path ||
                        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
                    bio: user?.bio || prev.personal.bio,
                    socialLinks: user?.socialLinks || [],
                    location: user?.address || "",
                    joined: formatJoinedDate(user.createdAt),
                }),
                ...(company && {
                    company: {
                        name: company.name || "",
                        industry: company.industry?.id || "",
                        size: company.companySize?.id || "",
                        founded: company.year ? company.year.toString() : "",
                        website: company.website || "",
                        description: company.description || "",
                    },
                }),
            },
            ...(userPreferences && {
                projectPreferences: {
                    ...prev.projectPreferences,
                    projectTypes: userPreferences.projectTypes || [],
                    expertise: userPreferences.expertise || [],
                },
            }),
        }));
    }, [user, company, userPreferences]);

    const getProfileData = async () => {
        dispatch(showLoader());
        await dispatch(getUserCompanies({ id: user.id, isShowLoader: false }));
        await dispatch(getUserPreferences({ id: user.id, isShowLoader: false }));
        await dispatch(getAllLanguages({ isShowLoader: false }));
        await dispatch(getAllCurrencies({ isShowLoader: false }));
        await dispatch(getAllTimezones({ isShowLoader: false }));
        await dispatch(getUserGeneralSettingAll({ id: user.id }));

        dispatch(hideLoader());
    };

    const startEditingContact = () => {
        if (!editedProfile) {
            setEditedProfile({ ...profileData.personal });
        }
        setEditingContact(true);
    };
    const startEditingLocation = () => {
        if (!editedProfile) {
            setEditedProfile({ ...profileData.personal });
        }
        setEditingLocation(true);
    };
    const handleContactSaveChanges = async () => {
        // Reset validation errors
        setValidationPersonalErrors({
            personal: {},
        });
        setValidationCompanyErrors({
            company: {},
        });

        let hasErrors = false;
        const newValidationPersonalErrors: ValidationPersonalErrors = {
            personal: {},
        };
        const newValidationCompanyErrors: ValidationCompanyErrors = {
            company: {},
        };

        if (!editedProfile) return;

        // Track changes
        let hasSocialLinksChanges = false;
        let hasWebsiteChanges = false;

        // Check if social links have changed
        const originalLinks = profileData.personal.socialLinks || [];
        const currentLinks = editedProfile.socialLinks || [];

        if (originalLinks.length !== currentLinks.length) {
            hasSocialLinksChanges = true;
        } else if (originalLinks.some((link, index) => link !== currentLinks[index])) {
            hasSocialLinksChanges = true;
        }

        // Check if website has changed
        const originalWebsite = profileData.personal.company?.website || "";
        const currentWebsite = editedProfile.company?.website || "";
        console.log(currentWebsite, "currentWebsite", originalWebsite);

        if (currentWebsite !== originalWebsite) {
            hasWebsiteChanges = true;
        }
        // Validate social links only if they exist in the form
        if (currentLinks.length > 0 || hasSocialLinksChanges) {
            if (currentLinks.length === 0 || currentLinks.every(link => !link)) {
                newValidationPersonalErrors.personal.socialLinks = "At least one social link is required";
                hasErrors = true;
            }
        }

        // Validate website only if it's being modified or was previously empty and user is trying to add it
        if (hasWebsiteChanges || (!originalWebsite && currentWebsite)) {
            if (!currentWebsite) {
                newValidationCompanyErrors.company.website = "Website is required";
                hasErrors = true;
            }
        }

        if (hasErrors) {
            setValidationPersonalErrors(newValidationPersonalErrors);
            setValidationCompanyErrors(newValidationCompanyErrors);
            return;
        }

        try {
            // Update social links if changed
            if (hasSocialLinksChanges) {
                const payloadUser = {
                    ...user,
                    socialLinks: editedProfile.socialLinks.filter(link => link), // remove empty links
                };
                await dispatch(UpdateUserProfile({ id: user.id, data: payloadUser }));
            }

            // Handle company website changes only if there are changes
            if (hasWebsiteChanges && editedProfile.company) {
                const basePayload = {
                    name: "",
                    industry: { id: 1 },
                    companySize: { id: 1 },
                    year: 0,
                    website: editedProfile.company.website,
                    description: "",
                    userId: { id: user?.id },
                };

                if (!company) {
                    const createPayload = {
                        ...basePayload,
                        country: "",
                        legalStatus: { id: 1 },
                        postalCode: "",
                        state: "",
                        city: "",
                        address: "",
                        phone: "",
                        email: "",
                        taxId: "",
                        vatNumber: "",
                        registrationNumber: "",
                        trading: "",
                    };
                    await dispatch(createUserCompany({ data: createPayload }));
                } else {
                    await dispatch(updateUserCompanies({ id: company.id, data: basePayload }));
                }
            }

            // Update local state
            setProfileData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    socialLinks: editedProfile.socialLinks.filter(link => link), // remove empty links
                    company: {
                        ...prev.personal.company,
                        website: editedProfile.company?.website || prev.personal.company?.website || "",
                    },
                },
            }));

            setEditingContact(false);
        } catch (error) {
            console.error("Error saving contact changes:", error);
        }
    };

    const handleLocationSaveChanges = async () => {
        // Reset validation errors
        setValidationPersonalErrors({
            personal: {},
        });

        let hasErrors = false;

        const newValidationPersonalErrors: ValidationPersonalErrors = {
            personal: {},
        };
        if (!editedProfile) return;

        // Track changes
        let hasLocationChanges = false;

        // Personal info validation
        if (!editedProfile?.location) {
            newValidationPersonalErrors.personal.location = "Location is required";
            hasErrors = true;
        } else if (editedProfile.location !== profileData.personal.location) {
            hasLocationChanges = true;
        }
        if (hasErrors) {
            setValidationPersonalErrors(newValidationPersonalErrors);
            return;
        }

        try {
            // Handle company website changes only if there are changes
            if (hasLocationChanges && editedProfile.location) {
                const payloadUser = {
                    ...user,
                    address: editedProfile.location, // remove empty links
                };
                await dispatch(UpdateUserProfile({ id: user.id, data: payloadUser }));
            }

            // Update local state
            setProfileData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    location: editedProfile?.location,
                },
            }));

            setEditingLocation(false);
        } catch (error) {
            console.error("Error saving contact changes:", error);
        }
    };
    const handleInfoSaveChanges = async () => {
        // Reset validation errors
        setValidationPersonalErrors({
            personal: {},
        });

        let hasErrors = false;
        const newValidationErrors: ValidationPersonalErrors = {
            personal: {},
        };
        if (!editedProfile) return;
        // Track which sections have changes
        let hasPersonalChanges = false;

        // Personal info validation
        if (!editedProfile?.name) {
            newValidationErrors.personal.name = "Name is required";
            hasErrors = true;
        } else if (editedProfile.name !== profileData.personal.name) {
            hasPersonalChanges = true;
        }

        if (!editedProfile?.bio) {
            newValidationErrors.personal.bio = "Bio is required";
            hasErrors = true;
        } else if (editedProfile.bio !== profileData.personal.bio) {
            hasPersonalChanges = true;
        }

        if (!editedProfile?.phone) {
            newValidationErrors.personal.phone = "Phone is required";
            hasErrors = true;
        } else if (editedProfile.phone !== profileData.personal.phone) {
            hasPersonalChanges = true;
        }
        if (!editedProfile?.title) {
            newValidationErrors.personal.title = "Title is required";
            hasErrors = true;
        } else if (editedProfile.title !== profileData.personal.title) {
            hasPersonalChanges = true;
        }

        // Company info validation

        if (hasErrors) {
            setValidationPersonalErrors(newValidationErrors);
            return;
        }
        // Only proceed if no validation errors
        setProfileData(prev => ({ ...prev, personal: { ...editedProfile } }));
        setIsEditing(false);

        try {
            // Only update user if personal info changed
            if (hasPersonalChanges) {
                const [firstName, ...rest] = (editedProfile.name || "").split(" ");
                const lastName = rest.join(" ");

                const payloadUser = {
                    firstName,
                    lastName,
                    title: editedProfile.title,
                    bio: editedProfile.bio,
                    email: editedProfile.email,
                    phone: editedProfile.phone,
                    role: { id: user?.role?.id },
                    status: { id: user?.status?.id },
                    socialLinks: editedProfile?.socialLinks || [],
                };

                await dispatch(UpdateUserProfile({ id: user.id, data: payloadUser }));
            }
        } catch (error) {
            console.error("Error saving changes:", error);
        }
    };
    const handleCompanySaveChanges = async () => {
        // Reset validation errors
        setValidationCompanyErrors({
            company: {},
        });

        let hasErrors = false;
        const newValidationErrors: ValidationCompanyErrors = {
            company: {},
        };
        if (!editedProfile) return;
        // Track which sections have changes
        let hasCompanyChanges = false;

        // Company info validation
        if (editedProfile.company) {
            const companyWasEmpty =
                !profileData.personal.company ||
                (!profileData.personal.company.name &&
                    !profileData.personal.company.description &&
                    !profileData.personal.company.founded &&
                    !profileData.personal.company.website &&
                    !profileData.personal.company.industry &&
                    !profileData.personal.company.size);

            // Only require validation if:
            // 1. Company wasn't empty originally OR
            // 2. User has modified at least one company field
            const shouldValidateCompany =
                !companyWasEmpty ||
                editedProfile.company.name ||
                editedProfile.company.description ||
                editedProfile.company.founded ||
                editedProfile.company.website ||
                editedProfile.company.industry ||
                editedProfile.company.size;
            if (shouldValidateCompany) {
                if (!editedProfile.company.name) {
                    newValidationErrors.company.name = "Company name is required";
                    hasErrors = true;
                } else if (editedProfile.company.name !== profileData.personal.company.name) {
                    hasCompanyChanges = true;
                }

                if (!editedProfile.company.description) {
                    newValidationErrors.company.description = "Company description is required";
                    hasErrors = true;
                } else if (editedProfile.company.description !== profileData.personal.company.description) {
                    hasCompanyChanges = true;
                }
                if (!editedProfile.company.founded) {
                    newValidationErrors.company.founded = "Founded year is required";
                    hasErrors = true;
                } else if (!/^\d{4}$/.test(editedProfile.company.founded)) {
                    newValidationErrors.company.founded = "Must be a valid year (YYYY)";
                    hasErrors = true;
                } else if (parseInt(editedProfile.company.founded) > new Date().getFullYear()) {
                    newValidationErrors.company.founded = "Year cannot be in the future";
                    hasErrors = true;
                } else if (editedProfile.company.founded !== profileData.personal.company.founded) {
                    hasCompanyChanges = true;
                }
                if (!editedProfile.company.website) {
                    newValidationErrors.company.website = "Website Url Required";
                    hasErrors = true;
                } else if (editedProfile.company.website !== profileData.personal.company.website) {
                    hasCompanyChanges = true;
                }
                if (!editedProfile.company.industry) {
                    newValidationErrors.company.industry = "Industry is required";
                    hasErrors = true;
                } else if (editedProfile.company.industry !== profileData.personal.company.industry) {
                    hasCompanyChanges = true;
                }
                if (!editedProfile.company.size) {
                    newValidationErrors.company.companySize = "Company size is required";
                    hasErrors = true;
                } else if (editedProfile.company.size !== profileData.personal.company.size) {
                    hasCompanyChanges = true;
                }
            }
        }
        if (hasErrors) {
            setValidationCompanyErrors(newValidationErrors);
            return;
        }
        // Only proceed if no validation errors
        setProfileData(prev => ({ ...prev, personal: { ...editedProfile } }));
        setIsEditing(false);
        setEditingContact(false);

        try {
            // Only update company if company info changed
            if (hasCompanyChanges && editedProfile.company) {
                const basePayload = {
                    name: editedProfile.company.name,
                    industry: { id: Number(editedProfile.company.industry) },
                    companySize: { id: Number(editedProfile.company.size) },
                    year: parseInt(editedProfile.company.founded, 10),
                    website: editedProfile.company.website,
                    description: editedProfile.company.description,
                    userId: { id: user?.id },
                };

                if (company == null) {
                    const createPayload = {
                        ...basePayload,
                        country: "",
                        legalStatus: { id: 1 },
                        postalCode: "",
                        state: "",
                        city: "",
                        address: "",
                        phone: "",
                        email: "",
                        taxId: "",
                        vatNumber: "",
                        registrationNumber: "",
                        trading: "",
                    };
                    await dispatch(createUserCompany({ data: createPayload }));
                } else {
                    await dispatch(updateUserCompanies({ id: company?.id, data: basePayload }));
                }
            }
        } catch (error) {
            console.error("Error saving changes:", error);
        }
    };

    const handleCancelEdit = () => {
        setEditedProfile(null);
        setIsEditing(false);
        setEditingContact(false);
        setEditingLocation(false);
    };

    const handleFieldChange = (field, value) => {
        setEditedProfile(prev => ({ ...prev, [field]: value }));
    };

    const handleCompanyFieldChange = (companyField, value) => {
        setEditedProfile(prev => ({
            ...prev,
            company: { ...prev.company, [companyField]: value },
        }));
    };
    const handleSocialLinkChange = (index: number, value: string) => {
        setEditedProfile(prev => {
            if (!prev) return prev; // Guard clause if prev is null/undefined

            // Create a new array with the updated link
            const updatedSocialLinks = prev.socialLinks
                ? [...prev.socialLinks] // Clone the existing array
                : []; // Fallback to empty array if socialLinks doesn't exist

            // Update the specific index
            updatedSocialLinks[index] = value;

            // Return a new object with the updated socialLinks
            return {
                ...prev,
                socialLinks: updatedSocialLinks,
            };
        });
    };

    const headerStyle =
        ".header-content-wrapper{display:flex;flex-direction:column;min-height:100vh}.profile-main-container{flex:1;margin-top:0;padding-top:0}.profile-cover-photo{margin-top:0;padding-top:0}.profile-content *{margin-top:0}.profile-photo-container{position:relative;margin:-3rem auto 1rem;z-index:10;width:fit-content}.edit-profile-image{position:absolute;bottom:0;right:0;background-color:rgba(0,0,0,0.6);color:white;border-radius:50%;padding:0.375rem;transition:all 0.2s}.edit-profile-image:hover{background-color:rgba(0,0,0,0.8)}";
    const handleProfilePhotoUpload = async e => {
        const file = e.target.files?.[0];
        if (!file) return;

        const { payload } = await dispatch(uploadUserImage({ file }));

        setProfileData(prev => ({
            ...prev,
            personal: {
                ...prev.personal,
                photo: payload?.file?.path,
            },
        }));

        const updateImageDataInBackground = {
            ...user,
            photo: {
                id: payload?.file?.id,
                path: payload?.file?.path,
            },
        };

        await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
    };

    const handleCoverPhotoUpload = async e => {
        const file = e.target.files?.[0];
        if (!file) return;

        const { payload } = await dispatch(uploadUserImage({ file }));

        setProfileData(prev => ({
            ...prev,
            personal: {
                ...prev.personal,
                cover: payload?.file?.path,
            },
        }));

        const updateImageDataInBackground = {
            ...user,
            cover: {
                id: payload?.file?.id,
                path: payload?.file?.path,
            },
        };

        await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
    };
    return (
        <>
            {isLoading && (
                <div className="fixed left-[50%] top-[40%] z-[1000px]">
                    <Spinner color="green" />
                </div>
            )}

            <div
                className={`min-h-screen bg-gray-50 w-full overflow-x-hidden header-content-wrapper ${
                    isLoading ? "opacity-25" : "opacity-100"
                }`}>
                <style>{headerStyle}</style>
                <SharedHeader5 />
                <div className="flex min-h-[calc(100vh-64px)] profile-main-container" style={{ textAlign: "left" }}>
                    <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r shadow-sm overflow-y-auto">
                        <nav className="p-4 space-y-1">
                            {sidebarItems.map((item, index) => (
                                <NavLink
                                    key={index}
                                    to={item.href}
                                    className={({ isActive }) =>
                                        `flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${
                                            isActive || item.active
                                                ? "text-blue-600 bg-blue-50 font-medium"
                                                : "text-gray-600 hover:bg-gray-50"
                                        }`
                                    }>
                                    {item.icon}
                                    <span>{item.label}</span>
                                </NavLink>
                            ))}
                        </nav>
                    </aside>
                    <main className="flex-1 lg:pl-64 w-full profile-content">
                        <ImageSection
                            isEditing={isEditing}
                            handleCoverPhotoUpload={handleCoverPhotoUpload}
                            profileData={profileData}
                            editingContact={editingContact}
                            startEditing={startEditing}
                            handleProfilePhotoUpload={handleProfilePhotoUpload}
                        />

                        <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 w-full">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                                <Card color={undefined} className="p-4 bg-blue-50 w-full">
                                    <div className="flex items-center justify-between mb-2">
                                        <DollarSign className="h-5 w-5 text-blue-600" />
                                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">
                                            Total Invested
                                        </Badge>
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">{profileData.stats.totalInvested}</p>
                                    <p className="text-xs text-gray-600">
                                        Across {profileData.stats.totalReviews} projects
                                    </p>
                                </Card>
                                <Card color={undefined} className="p-4 bg-green-50 w-full">
                                    <div className="flex items-center justify-between mb-2">
                                        <Check className="h-5 w-5 text-green-600" />
                                        <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">
                                            Success Rate
                                        </Badge>
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">
                                        {profileData.stats.completionRate}%
                                    </p>
                                    <p className="text-xs text-gray-600">Project completion rate</p>
                                </Card>
                                <Card color={undefined} className="p-4 bg-purple-50 w-full">
                                    <div className="flex items-center justify-between mb-2">
                                        <Briefcase className="h-5 w-5 text-purple-600" />
                                        <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">
                                            Active Projects
                                        </Badge>
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">{profileData.hiring.activeJobs}</p>
                                    <p className="text-xs text-gray-600">Currently in progress</p>
                                </Card>
                                <Card color={undefined} className="p-4 bg-yellow-50 w-full">
                                    <div className="flex items-center justify-between mb-2">
                                        <Users className="h-5 w-5 text-yellow-600" />
                                        <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 text-xs">
                                            Total Hires
                                        </Badge>
                                    </div>
                                    <p className="text-xl font-bold text-gray-900">{profileData.hiring.totalHires}</p>
                                    <p className="text-xs text-gray-600">Professionals hired</p>
                                </Card>
                            </div>
                            <div className="mb-8 border-b overflow-x-auto">
                                <div className="flex gap-4 px-2 min-w-max">
                                    {["overview", "projects", "reviews", "hiring"].map(tab => (
                                        <button
                                            key={tab}
                                            onClick={() => setSelectedTab(tab)}
                                            className={`py-3 px-2 text-sm relative ${
                                                selectedTab === tab
                                                    ? "text-blue-600"
                                                    : "text-gray-600 hover:text-gray-900"
                                            }`}>
                                            <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                                            {selectedTab === tab && (
                                                <motion.div
                                                    layoutId="activeTab"
                                                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                                                />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="flex flex-col lg:flex-row gap-6 w-full">
                                <div className="lg:w-2/3 space-y-6 w-full">
                                    {selectedTab === "overview" && (
                                        <>
                                            <AboutComponent
                                                isEditing={isEditing}
                                                startEditing={startEditing}
                                                handleFieldChange={handleFieldChange}
                                                editedProfile={editedProfile}
                                                profileData={profileData}
                                                validationErrors={validationPersonalErrors.personal}
                                                handleCancelEdit={handleCancelEdit}
                                                handleSaveChanges={handleInfoSaveChanges}
                                            />

                                            <CompanyClientComponent
                                                isEditing={isEditing}
                                                handleCompanyFieldChange={handleCompanyFieldChange}
                                                editedProfile={editedProfile}
                                                profileData={profileData}
                                                validationErrors={validationCompanyErrors.company}
                                                handleCancelEdit={handleCancelEdit}
                                                handleSaveChanges={handleCompanySaveChanges}
                                                showEditIcon={false}
                                                 setEditingCompany={()=>{}}
                                            />
                                            {(selectedTab === "overview" || window.innerWidth >= 1024) && (
                                                <LocationComponent
                                                    editingLocation={editingLocation}
                                                    isEditing={isEditing}
                                                    startEditingLocation={startEditingLocation}
                                                    editedProfile={editedProfile}
                                                    handleFieldChange={handleFieldChange}
                                                    validationPersonalErrors={validationPersonalErrors}
                                                    profileData={profileData}
                                                    handleLocationSaveChanges={handleLocationSaveChanges}
                                                    setEditingLocation={setEditingLocation}
                                                />
                                            )}
                                            <Card color={undefined} className="p-4 w-full">
                                                <div className="flex justify-between items-center">
                                                    <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                                        <FileText className="h-5 w-5 text-blue-600" />
                                                        Project Preferences
                                                    </h2>
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        onClick={() => {
                                                            navigate("/client/profilesettings", {
                                                                state: { activeSection: "preferences" },
                                                            });
                                                        }}
                                                        className="text-blue-600 hover:text-blue-700">
                                                        <Edit className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                                <div className="space-y-4">
                                                    <div>
                                                        <h3 className="font-medium text-gray-900 mb-2 text-sm">
                                                            Project Types
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2">
                                                            {profileData.projectPreferences.projectTypes.map(type => (
                                                                <Badge
                                                                    key={type}
                                                                    variant="secondary"
                                                                    className="bg-blue-50 text-blue-700 text-xs">
                                                                    {type}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-medium text-gray-900 mb-2 text-sm">
                                                            Industries
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2">
                                                            {profileData.projectPreferences.industries.map(industry => (
                                                                <Badge
                                                                    key={industry}
                                                                    variant="secondary"
                                                                    className="bg-purple-50 text-purple-700 text-xs">
                                                                    {industry}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                            <Card color={undefined} className="p-4 w-full">
                                                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                                    <Award className="h-5 w-5 text-blue-600" />
                                                    Achievements
                                                </h2>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                    {profileData.achievements.map((achievement, index) => (
                                                        <div key={index} className="p-3 rounded-lg bg-blue-50">
                                                            <h3 className="font-medium text-gray-900 text-sm">
                                                                {achievement.title}
                                                            </h3>
                                                            <p className="text-xs text-gray-600">
                                                                {achievement.description}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </Card>
                                        </>
                                    )}
                                    {selectedTab === "projects" && (
                                        <Card color={undefined} className="p-4 w-full">
                                            {profileData.activeProjects.map(project => (
                                                <div key={project.id} className="border rounded-lg p-4">
                                                    <div className="flex justify-between items-start gap-2 mb-4">
                                                        <div>
                                                            <h3 className="text-lg font-medium text-gray-900">
                                                                {project.title}
                                                            </h3>
                                                            <p className="text-xs text-gray-500">
                                                                Started {project.startDate}
                                                            </p>
                                                        </div>
                                                        <Badge
                                                            variant={undefined}
                                                            className="bg-blue-100 text-blue-800 text-xs">
                                                            In Progress
                                                        </Badge>
                                                    </div>
                                                    <div className="mb-4">
                                                        <div className="flex justify-between text-xs mb-1">
                                                            <span>Progress</span>
                                                            <span>{project.completion}%</span>
                                                        </div>
                                                        <div className="w-full h-2 bg-gray-200 rounded-full">
                                                            <div
                                                                className="h-full bg-blue-600 rounded-full"
                                                                style={{ width: `${project.completion}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
                                                        <div>
                                                            <p className="text-gray-500">Budget</p>
                                                            <p className="font-medium">
                                                                ${project.budget.toLocaleString()}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500">Timeline</p>
                                                            <p className="font-medium">{project.timeline}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500">Due Date</p>
                                                            <p className="font-medium">{project.dueDate}</p>
                                                        </div>
                                                        <div>
                                                            <p className="text-gray-500">Next Milestone</p>
                                                            <p className="font-medium">{project.nextMilestone}</p>
                                                        </div>
                                                    </div>
                                                    <div className="mb-4">
                                                        <h4 className="font-medium mb-2 text-sm">Team</h4>
                                                        <div className="flex flex-wrap gap-4">
                                                            {project.team.map(member => (
                                                                <div
                                                                    key={member.name}
                                                                    className="flex items-center gap-2">
                                                                    <img
                                                                        src={member.photo}
                                                                        alt={member.name}
                                                                        className="w-8 h-8 rounded-full"
                                                                    />
                                                                    <div>
                                                                        <p className="text-xs font-medium">
                                                                            {member.name}
                                                                        </p>
                                                                        <p className="text-xs text-gray-500">
                                                                            {member.role}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h4 className="font-medium mb-2 text-sm">Technologies</h4>
                                                        <div className="flex flex-wrap gap-2">
                                                            {project.technologies.map(tech => (
                                                                <Badge
                                                                    key={tech}
                                                                    variant="secondary"
                                                                    className="text-xs">
                                                                    {tech}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </Card>
                                    )}
                                    {selectedTab === "reviews" && (
                                        <Card color={undefined} className="p-4 w-full">
                                            <h2 className="text-lg font-semibold mb-4">Reviews</h2>
                                            <div className="space-y-4">
                                                {profileData.reviews.professional.map(review => (
                                                    <div key={review.id} className="border rounded-lg p-4">
                                                        <div className="flex justify-between items-start gap-2 mb-3">
                                                            <div className="flex items-center gap-3">
                                                                <img
                                                                    src={review.freelancer.photo}
                                                                    alt={review.freelancer.name}
                                                                    className="w-10 h-10 rounded-full"
                                                                />
                                                                <div>
                                                                    <h3 className="font-medium text-gray-900 text-sm">
                                                                        {review.freelancer.name}
                                                                    </h3>
                                                                    <p className="text-xs text-gray-500">
                                                                        {review.freelancer.title}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                                <span className="font-medium text-sm">
                                                                    {review.rating}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="mb-3 text-xs">
                                                            <div className="flex items-center gap-2 text-gray-600 mb-1">
                                                                <Briefcase className="w-4 h-4" />
                                                                <span>{review.project}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-gray-600">
                                                                <Calendar className="w-4 h-4" />
                                                                <span>{review.date}</span>
                                                            </div>
                                                        </div>
                                                        <p className="text-gray-600 text-sm">{review.comment}</p>
                                                    </div>
                                                ))}
                                                {profileData.reviews.professional.length === 0 && (
                                                    <div className="text-center py-6">
                                                        <p className="text-gray-500 text-sm">No reviews yet.</p>
                                                    </div>
                                                )}
                                            </div>
                                        </Card>
                                    )}
                                    {selectedTab === "hiring" && (
                                        <>
                                            <Card color={undefined} className="p-4 w-full">
                                                <h2 className="text-lg font-semibold mb-4">Hiring Overview</h2>
                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                                                    <div className="p-3 bg-blue-50 rounded-lg">
                                                        <h3 className="font-medium text-sm mb-1">Active Jobs</h3>
                                                        <p className="text-2xl font-bold">
                                                            {profileData.hiring.activeJobs}
                                                        </p>
                                                        <p className="text-xs text-gray-600">
                                                            Currently open positions
                                                        </p>
                                                    </div>
                                                    <div className="p-3 bg-green-50 rounded-lg">
                                                        <h3 className="font-medium text-sm mb-1">Total Hires</h3>
                                                        <p className="text-2xl font-bold">
                                                            {profileData.hiring.totalHires}
                                                        </p>
                                                        <p className="text-xs text-gray-600">Professionals hired</p>
                                                    </div>
                                                    <div className="p-3 bg-purple-50 rounded-lg">
                                                        <h3 className="font-medium text-sm mb-1">
                                                            Successful Projects
                                                        </h3>
                                                        <p className="text-2xl font-bold">
                                                            {profileData.hiring.successfulProjects}
                                                        </p>
                                                        <p className="text-xs text-gray-600">Completed successfully</p>
                                                    </div>
                                                    <div className="p-3 bg-yellow-50 rounded-lg">
                                                        <h3 className="font-medium text-sm mb-1">Success Rate</h3>
                                                        <p className="text-2xl font-bold">
                                                            {profileData.personal.successRate}%
                                                        </p>
                                                        <p className="text-xs text-gray-600">Project completion rate</p>
                                                    </div>
                                                </div>
                                            </Card>
                                            <Card color={undefined} className="p-4 w-full">
                                                <h2 className="text-lg font-semibold mb-4">Preferred Skills</h2>
                                                <div className="flex flex-wrap gap-2 mb-6">
                                                    {profileData.hiring.preferredSkills.map(skill => (
                                                        <Badge
                                                            key={skill}
                                                            variant="secondary"
                                                            className="bg-green-50 text-green-700 text-xs">
                                                            {skill}
                                                        </Badge>
                                                    ))}
                                                </div>
                                                <h3 className="font-medium text-gray-900 mb-3 text-sm">
                                                    Hiring Statistics
                                                </h3>
                                                <div className="space-y-3">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm text-gray-600">
                                                            Average Project Value
                                                        </span>
                                                        <span className="font-medium text-sm">
                                                            {profileData.stats.avgProjectValue}
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm text-gray-600">Repeat Hire Rate</span>
                                                        <span className="font-medium text-sm">
                                                            {profileData.stats.repeatHireRate}%
                                                        </span>
                                                    </div>
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-sm text-gray-600">
                                                            Average Rating from Freelancers
                                                        </span>
                                                        <div className="flex items-center">
                                                            <span className="font-medium text-sm mr-1">
                                                                {profileData.stats.avgRating}
                                                            </span>
                                                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                            <Card color={undefined} className="p-4 w-full">
                                                <h2 className="text-lg font-semibold mb-4">Project Preferences</h2>
                                                <div className="space-y-4">
                                                    <div>
                                                        <h3 className="font-medium text-gray-900 mb-2 text-sm">
                                                            Project Types
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2">
                                                            {profileData.projectPreferences.projectTypes.map(type => (
                                                                <Badge
                                                                    key={type}
                                                                    variant="secondary"
                                                                    className="bg-blue-50 text-blue-700 text-xs">
                                                                    {type}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-medium text-gray-900 mb-2 text-sm">
                                                            Industries
                                                        </h3>
                                                        <div className="flex flex-wrap gap-2">
                                                            {profileData.projectPreferences.industries.map(industry => (
                                                                <Badge
                                                                    key={industry}
                                                                    variant="secondary"
                                                                    className="bg-purple-50 text-purple-700 text-xs">
                                                                    {industry}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                        </>
                                    )}
                                </div>
                                <div className="lg:w-1/3 space-y-6 w-full">
                                    {(selectedTab === "overview" || window.innerWidth >= 1024) && (
                                        <ContactComponent
                                            editingContact={editingContact}
                                            isEditing={isEditing}
                                            startEditingContact={startEditingContact}
                                            editedProfile={editedProfile}
                                            handleCompanyFieldChange={handleCompanyFieldChange}
                                            validationCompanyErrors={validationCompanyErrors}
                                            handleSocialLinkChange={handleSocialLinkChange}
                                            profileData={profileData}
                                            validationPersonalErrors={validationPersonalErrors}
                                            handleContactSaveChanges={handleContactSaveChanges}
                                            setEditingContact={setEditingContact}
                                        />
                                    )}
                                    <LanguageComponent
                                        isLanguageEditing={isLanguageEditing}
                                        setIsLanguageEditing={setIsLanguageEditing}
                                        setEditingLanguages={setEditingLanguages}
                                        setHasAddedNewLanguage={setHasAddedNewLanguage}
                                        editingLanguages={editingLanguages}
                                        startEditingLanguage={startEditingLanguage}
                                        preferredLanguages={preferredLanguages}
                                        hasAddedNewLanguage={hasAddedNewLanguage}
                                    />
                                    <Card color={undefined} className="p-4 w-full">
                                        <h2 className="text-lg font-semibold mb-4">Account Info</h2>
                                        <div className="space-y-3 text-sm">
                                            <div className="flex justify-between">
                                                <span className="text-gray-500">Member Since</span>
                                                <span className="font-medium">{profileData.personal.joined}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-500">Last Active</span>
                                                <span className="font-medium">{profileData.personal.lastActive}</span>
                                            </div>
                                            <div className="flex justify-between">
                                                <span className="text-gray-500">Projects Posted</span>
                                                <span className="font-medium">
                                                    {profileData.personal.projectsPosted}
                                                </span>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
                <br></br>
                <br></br>
                <br></br>
                <br></br>
            </div>
        </>
    );
};

export default ClientProfile;
