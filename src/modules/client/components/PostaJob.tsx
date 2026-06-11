import React, { useState } from "react";
import {
    X as CloseIcon,
    DollarSign,
    MapPin,
    Globe,
    Shield,
    Clock,
    Briefcase,
    TextSelectionIcon,
    LogOut,
    Wallet,
    Bell,
    FileCheck,
    MessageCircle,
    StarIcon,
    SettingsIcon,
    UserIcon,
    User2Icon,
    Lock,
    Verified,
    FileTextIcon,
    Home,
    Music,
    Twitter,
    Instagram,
    Facebook,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { createUserJobs, getTypeCategories, LogoutManually, LogoutUser, useAppDispatch } from "../../../redux";
import { useSelector } from "react-redux";
import { TypeEnum } from "../../categories";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Card from "../../../components/ui/card";
import Button from "../../../components/ui/Button";
import SharedFooter2 from "../../../Footer/SharedFooter2";
import SharedHeader5 from "../../../Headers/SharedHeader5";
import { Link, useNavigate } from "react-router-dom";
import Spinner from "../../shared/components/Spinner";

const PostJobPage = () => {
    const [step, setStep] = useState(1);
    const { user } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const { typeCategories } = useSelector((state: any) => state.client);
    const isLoading = useSelector(selectLoaderValue);
    const [errors, setErrors] = useState<any>({});
    const [formData, setFormData] = useState({
        requestType: "", // 'quote' or 'hire'
        serviceLocation: 0, // 'local' or 'international'
        urgency: "normal", // 'normal' or 'emergency'
        category: "",
        title: "",
        description: "",
        budget: "",
        timeline: "",
        location: {
            address: "",
            city: "",
            province: "",
            postcode: "",
        },
    });
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await dispatch(LogoutUser({})).unwrap();
            navigate("/auth/login");
        } catch (error) {
            if (error === 401) {
                dispatch(LogoutManually());
                console.log("Token expired");
            } else {
                console.log("Logout failed:", error);
            }
        }
    };
    const sidebarClientItems = [
        {
            icon: <Home className="h-5 w-5" />,
            label: "Dashboard",
            path: user?.role?.id === "4" ? "/professionals" : "/clients",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Find your local professionals",
            path: "/local-professionals",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Find your international professionals",
            path: "/professional-international",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Post a Job: Quote or Hire Local",
            path: "/clients/postajob",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Post a Job: Quote or Hire International",
            path: "/internationalhompage",
            align: "left",
        },
        {
            icon: <Verified className="h-5 w-5" />,
            label: "Verify Account",
            path: "/verify",
            align: "center",
        },
        { icon: <Lock className="h-5 w-5" />, label: "Change Password", path: "/changepassword", align: "center" },
        {
            icon: <User2Icon className="h-5 w-5" />,
            label: "My Profile",
            path: "/client/profile",
            align: "left",
        },
        {
            icon: <UserIcon className="h-5 w-5" />,
            label: "Profile Settings",
            path: "/client/profilesettings",
            align: "left",
        },
        {
            icon: <UserIcon className="h-5 w-5" />,
            label: "Report",
            path: "/client/reports",
            align: "left",
        },
        {
            icon: <SettingsIcon className="h-5 w-5" />,
            label: "My Settings",
            path: "/client/settings",
            align: "left",
        },
        {
            icon: <StarIcon className="h-5 w-5" />,
            label: "Favorites",
            path: "/client/favorites",
            align: "left",
        },
        {
            icon: <MessageCircle className="h-5 w-5" />,
            label: "Message or Video Call",
            path: "/client/MessageAndVideoCall",
            align: "left",
        },
        {
            icon: <FileCheck className="h-5 w-5" />,
            label: "My Orders",
            path: "/client/myorders",
            align: "left",
        },
        {
            icon: <Bell className="h-5 w-5" />,
            label: "My Offers",
            path: "/client/myoffers",
            align: "left",
        },
        {
            icon: <Wallet className="h-5 w-5" />,
            label: "Wallet",
            path: "/client/Wallet",
            align: "left",
        },
        {
            icon: <LogOut className="h-5 w-5" />,
            label: "Log Out",
            path: "/logout",
            align: "left",
        },
    ];
    const validateForm = () => {
        const newErrors: any = {};

        if (!formData.title.trim()) newErrors.title = "Title is required.";
        if (!formData.description.trim()) newErrors.description = "Description is required.";
        if (!formData.budget || parseFloat(formData.budget) <= 0) newErrors.budget = "Enter a valid budget.";

        if (formData.serviceLocation === TypeEnum.Local_Service) {
            if (!formData.location.address.trim()) newErrors.address = "Address is required.";
            if (!formData.location.city.trim()) newErrors.city = "City is required.";
            if (!formData.location.province.trim()) newErrors.province = "Province is required.";
            if (!formData.location.postcode.trim()) newErrors.postcode = "Postal code is required.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;

        const { requestType, urgency, serviceLocation, category, title, description, budget, location } = formData;

        const payload = {
            userId: {
                id: user?.id,
            },
            isQuote: requestType === "quote",
            isEmergency: urgency === "emergency",
            categoryId: { id: category },
            postalCode: serviceLocation === 1 ? parseInt(location.postcode || "0", 10) : 0,
            province: serviceLocation === 1 ? location.province : "",
            address: serviceLocation === 1 ? location.address : "",
            city: serviceLocation === 1 ? location.city : "",
            budget: parseFloat(budget || "0"),
            description,
            title,
        };

        await dispatch(createUserJobs({ data: payload }));
        setStep(1);
        setFormData({
            requestType: "", // 'quote' or 'hire'
            serviceLocation: 0, // 'local' or 'international'
            urgency: "normal", // 'normal' or 'emergency'
            category: "",
            title: "",
            description: "",
            budget: "",
            timeline: "",
            location: {
                address: "",
                city: "",
                province: "",
                postcode: "",
            },
        });
    };

    const renderStep1 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">What would you like to do?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card
                    color={undefined}
                    className={`p-6 cursor-pointer transition-all ${
                        formData.requestType === "quote" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                    }`}
                    onClick={() => {
                        setFormData({ ...formData, requestType: "quote" });
                        setStep(2);
                    }}>
                    <div className="space-y-3">
                        <DollarSign className="h-8 w-8 text-blue-600" />
                        <h3 className="font-semibold text-lg">Get Quotes</h3>
                        <p className="text-sm text-gray-600">Receive competitive quotes from multiple professionals</p>
                    </div>
                </Card>

                <Card
                    color={undefined}
                    className={`p-6 cursor-pointer transition-all ${
                        formData.requestType === "hire" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                    }`}
                    onClick={() => {
                        setFormData({ ...formData, requestType: "hire" });
                        setStep(2);
                    }}>
                    <div className="space-y-3">
                        <Briefcase className="h-8 w-8 text-blue-600" />
                        <h3 className="font-semibold text-lg">Hire Professional</h3>
                        <p className="text-sm text-gray-600">Directly hire your preferred professional</p>
                    </div>
                </Card>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Where do you need the service?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card
                    color={undefined}
                    className={`p-6 cursor-pointer transition-all ${
                        formData.serviceLocation === TypeEnum.Local_Service
                            ? "ring-2 ring-blue-500 bg-blue-50"
                            : "hover:bg-gray-50"
                    }`}
                    onClick={async () => {
                        await dispatch(getTypeCategories({ id: TypeEnum.Local_Service }));
                        setFormData({ ...formData, serviceLocation: TypeEnum.Local_Service });
                        setStep(3);
                    }}>
                    <div className="space-y-3">
                        <MapPin className="h-8 w-8 text-blue-600" />
                        <h3 className="font-semibold text-lg">Local Service</h3>
                        <p className="text-sm text-gray-600">Find professionals in your area for in-person services</p>
                    </div>
                </Card>

                <Card
                    color={undefined}
                    className={`p-6 cursor-pointer transition-all ${
                        formData.serviceLocation === TypeEnum.International_Service
                            ? "ring-2 ring-blue-500 bg-blue-50"
                            : "hover:bg-gray-50"
                    }`}
                    onClick={async () => {
                        await dispatch(getTypeCategories({ id: TypeEnum.International_Service }));
                        setFormData({ ...formData, serviceLocation: TypeEnum.International_Service });
                        setStep(3);
                    }}>
                    <div className="space-y-3">
                        <Globe className="h-8 w-8 text-blue-600" />
                        <h3 className="font-semibold text-lg">International Service</h3>
                        <p className="text-sm text-gray-600">Access global expertise and remote services</p>
                    </div>
                </Card>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-6">
            <h2 className="text-xl font-semibold">Service Type & Urgency</h2>

            {/* Category Selection */}
            <div>
                <label className="block text-sm font-medium mb-2">Select Category</label>
                {/* <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {(formData.serviceLocation === TypeEnum.Local_Service
                        ? localCategories
                        : internationalCategories
                    ).map(category => (
                        <Card
                            color={undefined}
                            key={category.id}
                            className={`p-4 cursor-pointer transition-all ${
                                formData.category === category.id
                                    ? "ring-2 ring-blue-500 bg-blue-50"
                                    : "hover:bg-gray-50"
                            }`}
                            onClick={() => setFormData({ ...formData, category: category.id })}>
                            <div className="flex items-center gap-3">
                                <category.icon className="h-5 w-5 text-blue-600" />
                                <span className="text-sm font-medium">{category.label}</span>
                            </div>
                        </Card>
                    ))}
                </div> */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {typeCategories.map(category => (
                        <Card
                            color={undefined}
                            key={category.id}
                            className={`p-4 cursor-pointer transition-all ${
                                formData.category === category.id
                                    ? "ring-2 ring-blue-500 bg-blue-50"
                                    : "hover:bg-gray-50"
                            }`}
                            onClick={() => setFormData({ ...formData, category: category.id })}>
                            <div className="flex items-center gap-3">
                                <TextSelectionIcon className="h-5 w-5 text-blue-600" />
                                <span className="text-sm font-medium">
                                    {category.description || "Unnamed Category"}
                                </span>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Urgency Selection */}
            <div>
                <label className="block text-sm font-medium mb-2">Service Urgency</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card
                        color={undefined}
                        className={`p-4 cursor-pointer transition-all ${
                            formData.urgency === "normal" ? "ring-2 ring-blue-500 bg-blue-50" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setFormData({ ...formData, urgency: "normal" })}>
                        <div className="flex items-center gap-3">
                            <Clock className="h-5 w-5 text-blue-600" />
                            <div>
                                <p className="font-medium">Normal Service</p>
                                <p className="text-sm text-gray-600">Standard response time</p>
                            </div>
                        </div>
                    </Card>

                    <Card
                        color={undefined}
                        className={`p-4 cursor-pointer transition-all ${
                            formData.urgency === "emergency" ? "ring-2 ring-red-500 bg-red-50" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setFormData({ ...formData, urgency: "emergency" })}>
                        <div className="flex items-center gap-3">
                            <Shield className="h-5 w-5 text-red-600" />
                            <div>
                                <p className="font-medium">Emergency Service</p>
                                <p className="text-sm text-gray-600">Immediate assistance needed</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>

            {formData.category && (
                <div className="flex justify-end">
                    <Button onClick={() => setStep(4)}>Continue</Button>
                </div>
            )}
        </div>
    );

    const renderStep4 = () => (
        <div className="space-y-6 mb-6">
            <h2 className="text-xl font-semibold">Service Details</h2>

            {/* Title */}
            <div>
                <label className="block text-sm font-medium mb-2">Title</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={e => {
                        setFormData({ ...formData, title: e.target.value });
                        if (errors.title) setErrors({ ...errors, title: undefined });
                    }}
                    className={`w-full p-3 border rounded-lg ${errors.title ? "border-red-500" : ""}`}
                    placeholder="Brief title for your request"
                />
                {errors.title && <p className="text-sm text-red-500 mt-1">{errors.title}</p>}
            </div>

            {/* Description */}
            <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                    value={formData.description}
                    onChange={e => {
                        setFormData({ ...formData, description: e.target.value });
                        if (errors.description) setErrors({ ...errors, description: undefined });
                    }}
                    rows={4}
                    className={`w-full p-3 border rounded-lg ${errors.description ? "border-red-500" : ""}`}
                    placeholder="Describe what you need..."
                />
                {errors.description && <p className="text-sm text-red-500 mt-1">{errors.description}</p>}
            </div>

            {/* Budget */}
            <div>
                <label className="block text-sm font-medium mb-2">Budget</label>
                <div className="relative">
                    <DollarSign className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input
                        type="number"
                        value={formData.budget}
                        onChange={e => {
                            setFormData({ ...formData, budget: e.target.value });
                            if (errors.budget) setErrors({ ...errors, budget: undefined });
                        }}
                        className={`w-full pl-10 p-3 border rounded-lg ${errors.budget ? "border-red-500" : ""}`}
                        placeholder="Enter your budget"
                    />
                    {errors.budget && <p className="text-sm text-red-500 mt-1">{errors.budget}</p>}
                </div>
            </div>

            {formData.serviceLocation === TypeEnum.Local_Service && (
                <div>
                    <label className="block text-sm font-medium mb-2">Location Details</label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <input
                                type="text"
                                value={formData.location.address}
                                onChange={e => {
                                    setFormData({
                                        ...formData,
                                        location: { ...formData.location, address: e.target.value },
                                    });
                                    if (errors.address) setErrors({ ...errors, address: undefined });
                                }}
                                className={`p-3 border rounded-lg w-full ${errors.address ? "border-red-500" : ""}`}
                                placeholder="Street Address"
                            />
                            {errors.address && <p className="text-sm text-red-500 mt-1">{errors.address}</p>}
                        </div>
                        <div>
                            <input
                                type="text"
                                value={formData.location.city}
                                onChange={e => {
                                    setFormData({
                                        ...formData,
                                        location: { ...formData.location, city: e.target.value },
                                    });
                                    if (errors.city) setErrors({ ...errors, city: undefined });
                                }}
                                className={`p-3 border rounded-lg w-full ${errors.city ? "border-red-500" : ""}`}
                                placeholder="City"
                            />
                            {errors.city && <p className="text-sm text-red-500 mt-1">{errors.city}</p>}
                        </div>
                        <div>
                            <input
                                type="text"
                                value={formData.location.province}
                                onChange={e => {
                                    setFormData({
                                        ...formData,
                                        location: { ...formData.location, province: e.target.value },
                                    });
                                    if (errors.province) setErrors({ ...errors, province: undefined });
                                }}
                                className={`p-3 border rounded-lg w-full ${errors.province ? "border-red-500" : ""}`}
                                placeholder="Province"
                            />
                            {errors.province && <p className="text-sm text-red-500 mt-1">{errors.province}</p>}
                        </div>
                        <div>
                            <input
                                type="text"
                                value={formData.location.postcode}
                                onChange={e => {
                                    setFormData({
                                        ...formData,
                                        location: { ...formData.location, postcode: e.target.value },
                                    });
                                    if (errors.postcode) setErrors({ ...errors, postcode: undefined });
                                }}
                                className={`p-3 border rounded-lg w-full ${errors.postcode ? "border-red-500" : ""}`}
                                placeholder="Postal Code"
                            />
                            {errors.postcode && <p className="text-sm text-red-500 mt-1">{errors.postcode}</p>}
                        </div>
                    </div>
                </div>
            )}

            <div className="flex justify-end">
                <Button onClick={() => handleSubmit()}>
                    {formData.requestType === "quote"
                        ? "Request Quotes"
                        : formData.urgency === "emergency"
                        ? "Request Emergency Service"
                        : "Continue to Hiring"}
                </Button>
            </div>
        </div>
    );
    console.log(formData);

    const renderStepIndicator = () => (
        <div className="flex items-center justify-center mb-8">
            {[1, 2, 3, 4].map(stepNumber => (
                <React.Fragment key={stepNumber}>
                    <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            stepNumber === step
                                ? "bg-blue-600 text-white"
                                : stepNumber < step
                                ? "bg-green-100 text-green-600"
                                : "bg-gray-100 text-gray-400"
                        }`}>
                        {stepNumber < step ? "✓" : stepNumber}
                    </div>
                    {stepNumber < 4 && (
                        <div className={`w-12 h-1 ${stepNumber < step ? "bg-green-100" : "bg-gray-100"}`} />
                    )}
                </React.Fragment>
            ))}
        </div>
    );
    const StoreLinks = () => (
        <div className="flex justify-center gap-2 pt-6 px-4">
            <a href="https://play.google.com/store/apps/details?id=com.kokobeo" className="w-1/2">
                <img
                    src="https://texttofloss.com/wp-content/uploads/2021/01/Google-Play-Store-Button.png"
                    alt="Get it on Google Play"
                    className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
                    style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
                />
            </a>
            <a href="https://apps.apple.com/app/kokobeo" className="w-1/2">
                <img
                    src="https://e7.pngegg.com/pngimages/422/842/png-clipart-apple-store-logo-app-store-android-google-play-get-started-now-button-text-logo.png"
                    alt="Download on App Store"
                    className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
                    style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
                />
            </a>
        </div>
    );

    const SocialIcons = () => (
        <div className="flex justify-center space-x-4 pt-4 px-4 pb-6">
            <a
                href="https://web.facebook.com/profile.php?id=61567111596784"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
                    <Facebook className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://www.instagram.com/serviceskokobeo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
                    <Instagram className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://x.com/Alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center overflow-hidden">
                    <Twitter className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://www.tiktok.com/@alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center overflow-hidden">
                    <Music className="h-4 w-4 text-white" />
                </div>
            </a>
        </div>
    );
    return (
        <>
            {isLoading && (
                <div className="fixed left-[50%] top-[40%] z-[1000px]">
                    <Spinner color="green" />
                </div>
            )}
            <div
                className={`min-h-screen bg-gray-50 ${isLoading ? "opacity-25" : "opacity-100"}`}
                style={{ textAlign: "left" }}>
                <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16 w-full">
                    <SharedHeader5 />
                </div>
                {/* {isLoading && (
                <div className="absolute top-[50%] left-[50%]">
                    <Spinner color="gray" />
                </div>
            )} */}
                <div className="flex min-h-[calc(100vh-64px)] pt-16">
                    <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r overflow-y-auto h-[calc(100vh-64px)]">
                        <nav className="p-4 space-y-1 h-full flex flex-col">
                            <div className="flex-1 overflow-y-auto">
                                {sidebarClientItems.map((item, index) =>
                                    item.path === "/logout" ? (
                                        <button
                                            key={index}
                                            onClick={handleLogout}
                                            className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                            {item.icon}
                                            <span>{item.label}</span>
                                        </button>
                                    ) : (
                                        <Link
                                            key={index}
                                            to={item.path}
                                            className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                                location.pathname === item.path
                                                    ? "text-blue-600 bg-blue-50 font-medium"
                                                    : "text-gray-600 hover:bg-gray-50"
                                            } ${item.align === "center" ? "justify-center-important" : ""}`}>
                                            <span
                                                className="flex items-center gap-3"
                                                style={
                                                    item.align === "center"
                                                        ? { justifyContent: "center !important" }
                                                        : { justifyContent: "flex-start" }
                                                }>
                                                {item.icon}
                                                {item.label}
                                            </span>
                                        </Link>
                                    )
                                )}
                            </div>
                            <div className="mt-auto w-full">
                                <StoreLinks />
                                <SocialIcons />
                            </div>
                        </nav>
                    </aside>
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
                                    className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl z-50 lg:hidden overflow-y-auto h-[calc(100vh-64px)]">
                                    <div className="p-4 h-full flex flex-col">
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
                                                <CloseIcon className="h-6 w-6" />
                                            </button>
                                        </div>
                                        <nav className="space-y-1 flex-1 overflow-y-auto">
                                            {sidebarClientItems.map((item, index) =>
                                                item.path === "/logout" ? (
                                                    <button
                                                        key={index}
                                                        onClick={handleLogout}
                                                        className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                                        {item.icon}
                                                        <span>{item.label}</span>
                                                    </button>
                                                ) : (
                                                    <Link
                                                        key={index}
                                                        to={item.path}
                                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                                            location.pathname === item.path
                                                                ? "text-blue-600 bg-blue-50 font-medium"
                                                                : "text-gray-600 hover:bg-gray-50"
                                                        } ${item.align === "center" ? "justify-center-important" : ""}`}
                                                        style={
                                                            item.align === "center"
                                                                ? { justifyContent: "center !important" }
                                                                : { justifyContent: "flex-start" }
                                                        }
                                                        onClick={() => setIsMobileMenuOpen(false)}>
                                                        <span className="flex items-center gap-3">
                                                            {item.icon}
                                                            {item.label}
                                                        </span>
                                                    </Link>
                                                )
                                            )}
                                        </nav>
                                    </div>
                                </motion.aside>
                            </>
                        )}
                    </AnimatePresence>
                    <div className="flex-1 w-full lg:pl-64">
                        <main className="p-4 lg:p-8 overflow-y-auto h-[calc(100vh-64px)] w-full">
                            <div className="max-w-4xl mx-auto">
                                {renderStepIndicator()}

                                {step === 1 && renderStep1()}
                                {step === 2 && renderStep2()}
                                {step === 3 && renderStep3()}
                                {step === 4 && renderStep4()}
                            </div>
                        </main>
                    </div>
                </div>
                <SharedFooter2 />
            </div>
        </>
    );
};

export default PostJobPage;