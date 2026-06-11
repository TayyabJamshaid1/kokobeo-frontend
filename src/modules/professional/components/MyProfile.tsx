import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    User,
    Edit,
    MapPin,
    Star,
    Shield,
    Link as LinkIcon,
    Check,
    X,
    Camera,
    MessageSquare,
    ChartAreaIcon,
    Clock,
    FileText,
    Home,
    Settings,
} from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import Experience from "../../user/components/ProfessionalProfileComponents/Experience";
import Portfolio from "../../user/components/ProfessionalProfileComponents/Portfolio";
import Certificate from "../../user/components/ProfessionalProfileComponents/Certificate";
import Education from "../../user/components/ProfessionalProfileComponents/Education";
import { useSelector } from "react-redux";
import {
    createUserCompany,
    getAllCurrencies,
    getAllLanguages,
    getAllTimezones,
    getUserCompanies,
    getUserGeneralSetting,
    getUserGeneralSettingAll,
    updateUserCompanies,
    UpdateUserProfile,
    uploadUserImage,
    useAppDispatch,
} from "../../../redux";
import EditProfileModal from "../../user/modals/EditProfileModal";
import Availability from "../../user/components/ProfessionalProfileComponents/Availability";
import Skills from "../../user/components/ProfessionalProfileComponents/Skills";
import SharedHeader4 from "../../../Headers/SharedHeader4";
import Spinner from "../../shared/components/Spinner";
import { hideLoader, selectLoaderValue, showLoader } from "../../../redux/Slices/loadingSlice";
import LocationComponent from "../../client/components/ClientProfileComponents/LocationComponent";
import { ValidationCompanyErrors, ValidationPersonalErrors } from "../../user";
import EmergencyAvailability from "../../user/components/ProfessionalProfileComponents/EmergencyAvailability";
import ContactComponent from "../../client/components/ClientProfileComponents/ContactComponent";
import LanguageComponent from "../../client/components/ClientProfileComponents/LanguageComponent";
import CompanyClientComponent from "../../client/components/ClientProfileComponents/CompanyClientComponent";
import { RoleEnum } from "../../shared/model";

const MyProfile = () => {
    const isLoading = useSelector(selectLoaderValue);
    const { company } = useSelector((state: any) => state.client);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [imageFile, setImageFile] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editedProfile, setEditedProfile] = useState(null);
    const { user, generalSetting, allgeneralSetting,token } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
    const [editingContact, setEditingContact] = useState(false);
    const [editingCompany, setEditingCompany] = useState(false);
    const [isLanguageEditing, setIsLanguageEditing] = useState(false);
    const [hasAddedNewLanguage, setHasAddedNewLanguage] = useState(false);

    const preferredLanguages =
        allgeneralSetting?.map(setting => ({
            id: setting.id, // Keep the ID for updates
            language: setting.languageId.id,
            languagePreferences: setting.languageLevel,
        })) || [];
console.log(token);

    const sidebarItems = [
        { icon: <Home className="h-5 w-5" />, label: "Dashboard", href: "/professionals" },
        { icon: <MessageSquare className="h-5 w-5" />, label: "Messages", href: "/MessageAndVideoCall" },
        { icon: <FileText className="h-5 w-5" />, label: "My Orders", href: "/myorders" },
        { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", href: "/Progress" },
        { icon: <Shield className="h-5 w-5" />, label: "Support Tickets", href: "/support" },
        { icon: <User className="h-5 w-5" />, label: "My Profile", href: "/myprofile", active: true },
        {
            icon: <Clock className="h-5 w-5" />,
            label: "Emergency Hours",
            onClick: () => setShowAvailabilityModal(true),
        },
        { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "/Settings" },
    ];
    const [editingLanguages, setEditingLanguages] = useState([]);

    const [editingLocation, setEditingLocation] = useState(false);
    const [validationPersonalErrors, setValidationPersonalErrors] = useState<ValidationPersonalErrors>({
        personal: {},
    });
    const [validationCompanyErrors, setValidationCompanyErrors] = useState<ValidationCompanyErrors>({
        company: {},
    });

    const [profileData, setProfileData] = useState({
        serviceCategories: ["Web Development", "Mobile Development", "Cloud Architecture"],
        reviews: [
            {
                id: 1,
                clientName: "Sarah Johnson",
                clientImage: "https://i.pravatar.cc/150?img=1",
                clientCompany: "Tech Solutions Inc.",
                rating: 5,
                projectTitle: "Complete Website Redesign",
                date: "October 2023",
                projectBudget: "$5,000",
                projectDuration: "2 months",
                review: "Exceptional work! The attention to detail and commitment to quality was outstanding.",
                skills: ["Web Design", "React", "UI/UX"],
                verifiedHire: true,
            },
        ],
        badges: { topRatedPlus: true, topRated: true, risingTalent: false, expertVerified: true },
        stats: { totalJobs: 186, inProgress: 3, completionRate: 98, onBudget: 95, onTime: 97, rehireRate: 85 },
        personal: {
            name: user?.firstName + " " + user?.lastName,
            title: user?.title,
            phone: user?.phone,
            email: user?.email,
            timezone: "UTC-5",
            photo:
                user?.photo?.path ||
                "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg",
            hourlyRate: user?.hourlyRate,
            socialLinks: user?.socialLinks || [],
            company: {
                name: "",
                industry: "",
                size: "",
                founded: "",
                website: "",
                description: "",
            },
            location: user?.address || "",
            bio: user?.bio,
            languages: ["English (Native)", "French (Professional)", "Spanish (Conversational)"],
            joined: "January 2023",
            lastActive: "Currently Active",
            verified: true,
            rating: 4.9,
            completedProjects: 0,
            totalEarned: "0K+",
            successRate: 0,
        },
        privacy: { profileVisibility: "public", showEmail: false, showPhone: false },
        notifications: { newMessages: true, projectUpdates: true, newsletters: false, marketing: false },
        security: { twoFactorEnabled: false, lastPasswordChange: "2024-01-15" },
    });

    const handlePersonalInfoEdit = () => {
        setShowProfileModal(true);
        // setShowEditModal(true);
    };
    const handlePhotoUpload = async e => {
        const file = e.target.files?.[0];
        const { payload } = await dispatch(uploadUserImage({ file }));
        if (file) {
            setProfileData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    photo: payload?.file?.path,
                },
            }));
        }
        const updateImageDataInBackground = {
            ...user,
            photo: {
                id: payload?.file?.id,
                path: payload?.file?.path,
            },
        };

        await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
    };
    const startEditingLocation = () => {
        if (!editedProfile) {
            setEditedProfile({ ...profileData.personal });
        }
        setEditingLocation(true);
    };
    const handleFieldChange = (field, value) => {
        setEditedProfile(prev => ({ ...prev, [field]: value }));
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
        setEditingCompany(false);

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
    useEffect(() => {
        getAllFieldsValue();
    }, []);

    const getAllFieldsValue = async () => {
        dispatch(showLoader());
        await dispatch(getUserCompanies({ id: user.id, isShowLoader: false }));
        await dispatch(getAllLanguages({ isShowLoader: false }));
        await dispatch(getAllCurrencies({ isShowLoader: false }));
        await dispatch(getAllTimezones({ isShowLoader: false }));
        await dispatch(getUserGeneralSettingAll({ id: user.id, isShowLoader: false }));
        await dispatch(getUserGeneralSetting({ id: user.id, isShowLoader: false }));
        dispatch(hideLoader());
    };
    useEffect(() => {
        const formatJoinedDate = (dateString: string) => {
            if (!dateString) return "January 2023"; // Default fallback

            const date = new Date(dateString);
            const options: Intl.DateTimeFormatOptions = {
                year: "numeric",
                month: "long",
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
        }));
    }, [user, company]);
    const startEditingContact = () => {
        if (!editedProfile) {
            setEditedProfile({ ...profileData.personal });
        }
        setEditingContact(true);
    };
    const handleCompanyFieldChange = (companyField, value) => {
        setEditedProfile(prev => ({
            ...prev,
            company: { ...prev.company, [companyField]: value },
        }));
    };

    const handleSocialLinkChange = (index, value) => {
        setEditedProfile(prev => {
            if (!prev) return prev;
            const updatedSocialLinks = prev.socialLinks ? [...prev.socialLinks] : [];
            updatedSocialLinks[index] = value;
            return {
                ...prev,
                socialLinks: updatedSocialLinks,
            };
        });
    };
    const startEditingLanguage = () => {
        // Start with current languages or empty array if none exist
        setEditingLanguages(
            preferredLanguages.length > 0 ? [...preferredLanguages] : [{ language: "", languagePreferences: "" }]
        );
        setIsLanguageEditing(true);
    };
    const handleCancelEdit = () => {
        setEditingCompany(false);
    };
    const startEditingCompany = () => {
        if (!editedProfile) {
            setEditedProfile({ ...profileData.personal });
        }
        setEditingCompany(true);
    };
    return (
        <>
            {isLoading && (
                <div className="absolute top-[50%] left-[50%]">
                    <Spinner color="gray" />
                </div>
            )}
            <div
                className={`min-h-screen bg-gray-50 ${isLoading ? "opacity-25" : "opacity-100"}`}
                style={{ textAlign: "left" }}>
                {/* Fixed Header */}
                <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16">
                    <SharedHeader4 />
                </div>

                <div className="flex min-h-[calc(100vh-64px)] pt-16">
                    {/* Desktop Sidebar */}
                    <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r shadow-sm overflow-y-auto">
                        <nav className="p-4 space-y-1">
                            <nav className="p-4 space-y-1">
                                {sidebarItems.map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            if (item.href) {
                                                window.location.href = item.href;
                                            } else if (item.onClick) {
                                                item.onClick();
                                            }
                                        }}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors w-full text-left ${
                                            item.active
                                                ? "text-blue-600 bg-blue-50 font-medium"
                                                : "text-gray-600 hover:bg-gray-50"
                                        }`}>
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </button>
                                ))}
                            </nav>
                        </nav>
                    </aside>

                    {/* Mobile Sidebar */}
                    <AnimatePresence>
                        {isMobileMenuOpen && (
                            <>
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                                />
                                <motion.aside
                                    initial={{ x: "-100%" }}
                                    animate={{ x: 0 }}
                                    exit={{ x: "-100%" }}
                                    transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                                    className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl z-50 lg:hidden overflow-y-auto">
                                    <div className="p-4">
                                        <div className="flex items-center justify-between mb-6">
                                            <div className="flex items-center gap-3">
                                                <img
                                                    src="https://assests.netlify.app/assets/images/logo.png"
                                                    alt="Logo"
                                                    className="h-8 w-8"
                                                />
                                                <span className="text-blue-600 text-lg font-bold">Kokobeo</span>
                                            </div>
                                            <button
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                                                <X className="h-6 w-6" />
                                            </button>
                                        </div>
                                        <nav className="space-y-1">
                                            {sidebarItems.map((item, index) => (
                                                <button
                                                    key={index}
                                                    onClick={() => {
                                                        window.location.href = item.href;
                                                        setIsMobileMenuOpen(false);
                                                    }}
                                                    className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors w-full text-left ${
                                                        item.active
                                                            ? "text-blue-600 bg-blue-50 font-medium"
                                                            : "text-gray-600 hover:bg-gray-50"
                                                    }`}>
                                                    {item.icon}
                                                    <span>{item.label}</span>
                                                </button>
                                            ))}
                                        </nav>
                                    </div>
                                </motion.aside>
                            </>
                        )}
                    </AnimatePresence>

                    {/* Main Content */}
                    <main className="flex-1 lg:pl-64 px-6 py-8 max-w-6xl mx-auto">
                        <div className="space-y-6">
                            {/* Profile Header */}
                            <Card color={undefined} className="p-6">
                                <div className="flex flex-col md:flex-row gap-6 items-start">
                                    <div className="relative">
                                        <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center">
                                            {imageFile || profileData.personal.photo ? (
                                                <img
                                                    src={imageFile || profileData.personal.photo}
                                                    alt={profileData.personal.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <User className="w-16 h-16 text-gray-400" />
                                            )}
                                            <label
                                                htmlFor="profile-image-upload"
                                                className="absolute bottom-2 right-2 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-700 cursor-pointer">
                                                <Camera className="w-4 h-4" />
                                                <input
                                                    id="profile-image-upload"
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={handlePhotoUpload}
                                                />
                                            </label>
                                        </div>
                                        {profileData.personal.verified && (
                                            <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full">
                                                <Shield className="w-4 h-4" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <div className="flex">
                                                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                                        {profileData.personal.name}
                                                        {profileData.personal.verified && (
                                                            <Check className="w-5 h-5 text-green-500" />
                                                        )}
                                                    </h1>
                                                </div>

                                                <p className="text-lg text-gray-600">{profileData.personal.title}</p>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4" />
                                                        {profileData.personal.location.length > 0
                                                            ? profileData.personal.location
                                                            : "No Location"}
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-4 h-4 text-yellow-400" />
                                                        {/* {profileData.personal.rating} ({profileData.personal.completedProjects}{" "}
                                            reviews) */}
                                                        No reviews yet
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                                    <div className="flex items-center gap-1">
                                                        Timezone :
                                                        <h4 className="gap-2  items-center">
                                                            {generalSetting?.timezoneId?.name && (
                                                                <span>({generalSetting.timezoneId.name})</span>
                                                            )}{" "}
                                                        </h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-3">
                                                <Button
                                                    onClick={handlePersonalInfoEdit}
                                                    variant="outline"
                                                    className="hidden md:flex items-center gap-2">
                                                    <Edit className="w-4 h-4" />
                                                    Edit Profile
                                                </Button>
                                                <Button className="hidden md:flex items-center gap-2">
                                                    <MessageSquare className="w-4 h-4" />
                                                    Contact
                                                </Button>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                            <div className="bg-blue-50 p-4 rounded-lg">
                                                <div className="text-2xl font-bold text-blue-600">
                                                    ${profileData.personal.totalEarned}
                                                </div>
                                                <div className="text-sm text-gray-600">Total Earned</div>
                                            </div>
                                            <div className="bg-green-50 p-4 rounded-lg">
                                                <div className="text-2xl font-bold text-green-600">
                                                    {profileData.personal.completedProjects}
                                                </div>
                                                <div className="text-sm text-gray-600">Projects Completed</div>
                                            </div>
                                            <div className="bg-purple-50 p-4 rounded-lg">
                                                <div className="text-2xl font-bold text-purple-600">
                                                    {profileData.personal.successRate}%
                                                </div>
                                                <div className="text-sm text-gray-600">Success Rate</div>
                                            </div>
                                            <div className="bg-orange-50 p-4 rounded-lg">
                                                <div className="text-2xl font-bold text-orange-600">
                                                    ${profileData.personal.hourlyRate}
                                                </div>
                                                <div className="text-sm text-gray-600">Hourly Rate</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <div className="flex flex-col lg:flex-row gap-8">
                                <div className="lg:w-2/3 space-y-6">
                                    <Card color={undefined} className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <h2 className="text-xl font-semibold">About</h2>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-blue-600 hover:text-blue-700"
                                                onClick={handlePersonalInfoEdit}>
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                        </div>
                                        <p className="text-gray-600">{profileData.personal.bio}</p>
                                    </Card>
                                    <CompanyClientComponent
                                        showEditIcon={true}
                                        isEditing={editingCompany}
                                        handleCompanyFieldChange={handleCompanyFieldChange}
                                        editedProfile={editedProfile}
                                        profileData={profileData}
                                        validationErrors={validationCompanyErrors.company}
                                        handleCancelEdit={handleCancelEdit}
                                        handleSaveChanges={handleCompanySaveChanges}
                                        setEditingCompany={startEditingCompany}
                                    />
                                    <LocationComponent
                                        editingLocation={editingLocation}
                                        isEditing={editingLocation}
                                        startEditingLocation={startEditingLocation}
                                        editedProfile={editedProfile}
                                        handleFieldChange={handleFieldChange}
                                        validationPersonalErrors={validationPersonalErrors}
                                        profileData={profileData}
                                        handleLocationSaveChanges={handleLocationSaveChanges}
                                        setEditingLocation={setEditingLocation}
                                    />

                                    <Availability />
                                    <EmergencyAvailability
                                        isModalOpen={showAvailabilityModal}
                                        onModalOpen={() => setShowAvailabilityModal(true)}
                                        onModalClose={() => setShowAvailabilityModal(false)}
                                    />
                                    <Skills />
                                    <Experience />
                                    <Portfolio />
                                </div>

                                <div className="lg:w-1/3 space-y-6">
                                    <Certificate />
                                    <Education />
                                    <ContactComponent
                                        editingContact={editingContact}
                                        isEditing={editingContact}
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
                                                <span className="font-medium">0</span>
                                            </div>
                                        </div>
                                    </Card>
                                </div>
                            </div>
                        </div>

                        {/* Edit Modal */}
                        {showEditModal && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 sm:p-6 z-50 overflow-y-auto">
                                <motion.div
                                    initial={{ scale: 0.95, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0.95, opacity: 0 }}
                                    className="relative w-full max-w-3xl mx-auto my-8">
                                    <div className="bg-white rounded-lg shadow-xl overflow-hidden">
                                        <button
                                            onClick={() => setShowEditModal(false)}
                                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700">
                                            <X className="w-6 h-6" />
                                        </button>
                                    </div>
                                </motion.div>
                            </div>
                        )}

                        {/* Delete Account Confirmation Modal */}
                        {showDeleteConfirm && (
                            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                                <div className="bg-white rounded-lg max-w-md w-full p-6">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Delete Account</h3>
                                    <p className="text-gray-600 mb-6">
                                        Are you sure you want to delete your account? This action cannot be undone.
                                    </p>
                                    <div className="flex justify-end gap-4">
                                        <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                                            Cancel
                                        </Button>
                                        <Button variant="destructive" onClick={() => setShowDeleteConfirm(false)}>
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                        <EditProfileModal
                            isOpen={showProfileModal}
                            onClose={() => setShowProfileModal(false)}
                            profileData={profileData.personal}
                            setProfileData={setProfileData}
                        />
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

export default MyProfile;
