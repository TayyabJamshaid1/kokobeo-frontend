import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    MapPin,
    Clock,
    AlertCircle,
    Phone,
    Mail,
    Camera,
    Video,
    ChevronLeft,
    ChevronRight,
    X,
    Check,
    Shield,
    Star,
    FileText,
    MessageSquare,
    DollarSign,
    UserCheck,
    Settings,
    Calendar,
    Bell,
    LogOut,
    User,
    Briefcase,
    Cog,
    CreditCard,
    HelpCircle,
    ChevronDown,
    Lock,
    BookOpen,
    FileCheck,
    AlertTriangle,
    Award,
    Building,
    Zap,
    Hammer,
    Plus,
    Clock3,
    Globe,
    Languages,
    ArrowUpCircle,
    Building2,
    MoveUp,
    ArrowUpDown,
} from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import Alert from "../../../components/ui/alert";
import { Switch } from "../../../components/ui/switch";
import { Textarea } from "../../../components/ui/Textarea";
import { AlertDescription } from "../../../components/ui/alert";
import { Input } from "../../../components/ui/input";
// import SettingsModal from "./SettingsModal";
// import ProfileModal from "./ProfileModal";
// import Tooltip from "./../../shared/components/Tooltip";
// import SharedFooter from "../../main/components/footer/SharedFooter";
import { getAllJobs, LogoutManually, LogoutUser, useAppDispatch } from "../../../redux";
import { useSelector } from "react-redux";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import Tooltip from "../../../components/ui/Tooltips";
import SharedFooter from "../../../Footer/SharedFooter";
import ProfileModal from "../../../pages/Main/ProfileModal";
import SettingsModal from "../../../pages/Main/SettingsModal";
import SharedHeader10 from "../../../Headers/SharedHeader10";
import Spinner from "../../shared/components/Spinner";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
dayjs.extend(relativeTime);

// Mock user data
const mockUserData = {
    hasSubscription: false,
    credits: 250,
    name: "John Smith",
    email: "john@example.com",
    profileImage: null,
    company: "Smith Plumbing Services",
    location: "Toronto, ON",
    isVerified: true,
    emergencyAvailable: true,
};

// Language options (English first)
const languages = [
    { code: "en", name: "English", short: "ENG" },
    { code: "es", name: "Español", short: "ESP" },
    { code: "fr", name: "Français", short: "FRA" },
    { code: "de", name: "Deutsch", short: "DEU" },
    { code: "it", name: "Italiano", short: "ITA" },
    { code: "pt", name: "Português", short: "POR" },
    { code: "nl", name: "Nederlands", short: "NLD" },
    { code: "cs", name: "Čeština", short: "CES" },
];

const AllJobsComponent = () => {
    // State management
    const { jobs } = useSelector((state: any) => state.auth);
    const isLoading = useSelector(selectLoaderValue);
    const [activeTab, setActiveTab] = useState("quotes");
    const [professionalSearch, setProfessionalSearch] = useState("");
    const [provinceSearch, setProvinceSearch] = useState("");
    const [municipalitySearch, setMunicipalitySearch] = useState("");
    const [showQuoteDetails, setShowQuoteDetails] = useState(null);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [showFilters, setShowFilters] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [selectedArea, setSelectedArea] = useState("all");
    const [showSettings, setShowSettings] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [requestType, setRequestType] = useState("quote");
    const [paymentMethod, setPaymentMethod] = useState("dollars");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedLanguage, setSelectedLanguage] = useState("English");
    const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
    const [showChat, setShowChat] = useState(false);
    const dispatch = useAppDispatch();
    const handleLogout = async () => {
        try {
            const response = await dispatch(LogoutUser({})).unwrap();
        } catch (error: any) {
            if (error === 401) {
                dispatch(LogoutManually());
                console.log("Token expired");
            } else {
                console.log("Logout failed:", error);
            }
        }
    };
    // Menu items with notifications included
    const menuItems = [
        { icon: Globe, label: "About Kokobeo", href: "/about" },
        { icon: HelpCircle, label: "How it Works", href: "/how-it-works" },
        { icon: MessageSquare, label: "Messages", href: "menu/messages", badge: "3" },
        { icon: Bell, label: "Notifications", href: "/notifications", badge: "2" },
        { icon: Mail, label: "Contact Us", href: "menu/contact" },
        { icon: FileText, label: "Help Center", href: "/help" },
        { icon: User, label: "My Profile", href: "/client/profile" },
        { icon: Shield, label: "Verify Account", href: "/verify" },
        { icon: Star, label: "Subscription Plans", href: "/plans" },
        { icon: CreditCard, label: "My Credits", href: "/credits", badge: mockUserData.credits },
        { icon: Briefcase, label: "My Projects", href: "/client/myorders", badge: "2 Active" },
    ];
    useEffect(() => {
        getAllUserJobs();
    }, []);
    const getAllUserJobs = async () => {
        await dispatch(getAllJobs({}));
    };
    const mappedQuotes = jobs
        // .filter((job: any) => job.isQuote)
        .map((job: any) => ({
            id: job.id,
            type: job.isEmergency ? "emergency" : "standard",
            category: job.categoryId || "General",
            address: job.address || "",
            title: job.title || "Untitled Job",
            description: job.description || "No description provided.",
            location: job.city || "Unknown",
            municipality: job.province || "Unknown",
            timePosted: dayjs(job.createdAt).fromNow(),
            customer: {
                name: job.userId?.firstName || "N/A",
                phone: job.userId?.phone || "Hidden",
                email: job.userId?.email || "Hidden",
                address: job.address || "N/A",
            },
            hasPhotos: true,
            hasVideos: job.isEmergency ? true : false,
            price: job.budget || 0,
            hiring: true,
            status: "New",
        }));
    const itemsPerPage = 3;
    const totalPages = Math.ceil(mappedQuotes.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedQuotes = mappedQuotes.slice(startIndex, startIndex + itemsPerPage);
    console.log(jobs);

    // Function to mask private information
    const maskPrivateInfo = (info, type) => {
        if (!info || typeof info !== "string") return "Hidden";

        switch (type) {
            case "name":
                return info.replace(/(?!^.).(?!$)/g, "*");

            case "email": {
                const [localPart, domainPart] = info.split("@");
                if (!localPart || !domainPart || !domainPart.includes(".")) return "Hidden";

                const [domain, tld] = domainPart.split(".");
                return `${localPart[0] || "*"}***@${domain?.[0] || "*"}***.${tld || "*"}`;
            }

            case "phone":
                return info.replace(/\d(?=\d{4})/g, "*");

            case "address":
                return info.replace(/\d+|[a-zA-Z]+(?= )/g, "***");

            default:
                return info;
        }
    };

    // Quote card component
    const renderQuoteCard = quote => (
        <Card
            color={undefined}
            key={quote.id}
            className={`border ${
                quote.type === "emergency"
                    ? "border-red-200 hover:border-red-300"
                    : "border-blue-200 hover:border-blue-300"
            } transition-all duration-300 hover:shadow-lg`}>
            <div className="p-6 space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <Badge
                            variant={quote.type === "emergency" ? "destructive" : "default"}
                            className={quote.type === "emergency" ? "bg-red-50" : "bg-blue-50"}>
                            {quote.type === "emergency" ? "Emergency" : "Normal"}
                        </Badge>
                        {quote.hiring && (
                            <Badge variant="outline" className="border-green-200 text-green-700">
                                Available for Hiring
                            </Badge>
                        )}
                    </div>
                    <div className="flex space-x-2">
                        {quote.hasPhotos && (
                            <Tooltip content="Photos Available">
                                <Camera className="h-5 w-5 text-gray-500" />
                            </Tooltip>
                        )}
                        {quote.hasVideos && (
                            <Tooltip content="Videos Available">
                                <Video className="h-5 w-5 text-gray-500" />
                            </Tooltip>
                        )}
                    </div>
                </div>

                {/* Content */}
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 text-center">{quote?.title}</h3>
                    <p className="text-gray-600 mt-1 text-center">{quote?.description}</p>
                </div>

                {/* Customer Details */}
                <div className="space-y-3 pt-3 border-t">
                    <div className="grid grid-cols-2 gap-4 px-7">
                        <div>
                            <span className="text-gray-500 text-sm">Name:</span>
                            <p className="font-medium">{maskPrivateInfo(quote?.customer?.name, "name")}</p>
                        </div>
                        <div className="text-right">
                            <Button variant="link" className="text-blue-600" onClick={() => setShowQuoteDetails(quote)}>
                                See Details
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 px-7">
                        <div>
                            <span className="text-gray-500 text-sm">Email:</span>
                            <p className="text-blue-600">{maskPrivateInfo(quote.customer.email, "email")}</p>
                        </div>
                        <div className="text-right">
                            <Button variant="link" className="text-blue-600" onClick={() => setShowQuoteDetails(quote)}>
                                See Details
                            </Button>
                        </div>
                    </div>

                    <div className="flex justify-center flex-col items-center">
                        <span className="text-gray-500 text-sm">Phone:</span>
                        <p>{maskPrivateInfo(quote.customer.phone, "phone")}</p>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                        {quote?.location !== "Unknown" && (
                            <div className="flex items-center text-gray-500">
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>
                                    {quote.location} - {quote.municipality}
                                </span>
                            </div>
                        )}
                        <span className="text-gray-400">{quote.timePosted}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t">
                    {quote.type === "emergency" ? (
                        <Button
                            className="w-full bg-red-600 hover:bg-red-700 text-white"
                            onClick={() => setShowQuoteDetails(quote)}>
                            Respond Now
                        </Button>
                    ) : (
                        <Button
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => setShowQuoteDetails(quote)}>
                            Purchase Quote (${quote.price})
                        </Button>
                    )}
                </div>
            </div>
        </Card>
    );

    // Chat Modal Component
    const ChatModal = ({ isOpen, onClose }) => {
        if (!isOpen) return null;

        return (
            <AnimatePresence>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ scale: 0.95 }}
                        animate={{ scale: 1 }}
                        exit={{ scale: 0.95 }}
                        className="bg-white rounded-xl max-w-2xl w-full h-[600px] flex flex-col">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h3 className="text-lg font-semibold">Chat with Client</h3>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div className="flex-1 p-4 overflow-y-auto">
                            <div className="space-y-4">
                                <div className="bg-gray-100 rounded-lg p-3 max-w-[80%]">
                                    <p className="text-sm">Hello! I&apos;m interested in your services.</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-4 border-t">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Type your message..."
                                    className="flex-1 border rounded-lg px-4 py-2"
                                />
                                <Button>Send</Button>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>
        );
    };

    const QuoteDetailsModal = ({
        quote,
        isOpen,
        onClose,
        mockUserData = { hasSubscription: false },
        showChat,
        setShowChat,
    }) => {
        const [requestType, setRequestType] = useState("quote");
        const [paymentMethod, setPaymentMethod] = useState("dollars");
        console.log(quote);

        if (!quote) return null;
        const handleHiringAction = () => {
            if (requestType === "hiring") {
                setShowChat(true);
            } else {
                onClose();
            }
        };

        const getExitCost = () => {
            if (quote.type === "emergency") {
                return quote.exitCost || 80;
            }
            return quote.exitCost || 0;
        };

        return (
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.95 }}
                            className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            {/* Header */}
                            <div className="p-6 border-b" style={{ textAlign: "left" }}>
                                <div className="flex items-center justify-between">
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-semibold">{quote.title || "Plumbing"}</h3>
                                        <div className="flex flex-wrap gap-2">
                                            <Badge
                                                variant={quote.type === "emergency" ? "destructive" : "default"}
                                                className={
                                                    quote.type === "emergency"
                                                        ? "bg-red-50 text-red-700"
                                                        : "bg-blue-50 text-blue-700"
                                                }>
                                                {quote.type === "emergency" ? "Emergency" : "Normal"}
                                            </Badge>
                                            <Badge variant="outline" className="border-green-200 text-green-700">
                                                Available for Hiring
                                            </Badge>
                                            <Badge variant="default" className="bg-purple-50 text-purple-700">
                                                Customer Choice: Information Only
                                            </Badge>
                                        </div>
                                    </div>
                                    <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                                        <X className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-6 space-y-6" style={{ textAlign: "left" }}>
                                {/* Emergency Notice */}
                                {quote.type === "emergency" && (
                                    <Alert className="bg-red-50 border-red-200 flex items-center">
                                        <AlertCircle className="h-4 w-4 text-red-600" />
                                        <AlertDescription className="text-red-700 pl-2">
                                            Emergency Service: Client agreed to pay ${getExitCost()} outgoing fee
                                        </AlertDescription>
                                    </Alert>
                                )}

                                {/* Request Type Tabs - For all services */}
                                <div className="space-y-4">
                                    <h4 className="font-medium">Request Type</h4>
                                    <div className="grid grid-cols-2 gap-4">
                                        <Button
                                            variant={requestType === "quote" ? "default" : "outline"}
                                            onClick={() => setRequestType("quote")}
                                            className="w-full p-3 text-center">
                                            Request Quote
                                        </Button>
                                        <Button
                                            variant={requestType === "hiring" ? "default" : "outline"}
                                            onClick={() => setRequestType("hiring")}
                                            className="w-full p-3 text-center">
                                            Direct Hiring
                                        </Button>
                                    </div>
                                </div>

                                {/* Direct Hiring Features */}
                                {requestType === "hiring" && (
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Direct hiring includes:</h4>
                                        <div className="space-y-3">
                                            <div className="flex items-center text-sm text-gray-600 space-x-2">
                                                <MessageSquare className="h-4 w-4 text-blue-500 shrink-0" />
                                                <span>Immediate chat with Customer</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600 space-x-2">
                                                <Clock className="h-4 w-4 text-blue-500 shrink-0" />
                                                <span>Real-time service coordination</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600 space-x-2">
                                                <Calendar className="h-4 w-4 text-blue-500 shrink-0" />
                                                <span>Direct scheduling</span>
                                            </div>
                                            <div className="flex items-center text-sm text-gray-600 space-x-2">
                                                <Zap className="h-4 w-4 text-blue-500 shrink-0" />
                                                <span>Instant professional assistance</span>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Service Location */}
                                <div className="space-y-4">
                                    <h4 className="font-medium">Service Location</h4>
                                    <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <span className="text-gray-500 text-sm">Floor Level</span>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <MoveUp className="h-4 w-4 text-gray-500" />
                                                    <p className="font-medium">Ground Floor</p>
                                                </div>
                                            </div>
                                            <div className="flex gap-4">
                                                <div className="flex items-center gap-2">
                                                    <Building2 className="h-5 w-5 text-gray-500" />
                                                    <span className="text-sm text-gray-700">No Elevator</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <ArrowUpDown className="h-5 w-5 text-gray-500" />
                                                    <span className="text-sm text-gray-700">No Stairs</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <span className="text-gray-500 text-sm">Address</span>
                                                <p className="font-medium">{quote?.address}</p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 text-sm">Building Type</span>
                                                <p className="font-medium">Residential</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Request Details */}
                                <div className="space-y-4">
                                    <h4 className="font-medium">Request Details</h4>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <p className="text-gray-700">
                                            {quote.description ||
                                                "Major water leak in master bathroom requiring immediate attention."}
                                        </p>
                                    </div>
                                </div>

                                {/* Customer Details */}
                                <div className="space-y-4">
                                    <h4 className="font-medium">Customer Details</h4>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <span className="text-gray-500 text-sm">Name</span>
                                                <p className="font-medium">
                                                    {" "}
                                                    {maskPrivateInfo(quote?.customer?.name, "name")}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 text-sm">Phone</span>
                                                <p className="font-medium">
                                                    {" "}
                                                    {maskPrivateInfo(quote?.customer?.phone, "phone")}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 text-sm">Email</span>
                                                <p className="font-medium">
                                                    {maskPrivateInfo(quote?.customer?.email, "email")}
                                                </p>
                                            </div>
                                            <div>
                                                <span className="text-gray-500 text-sm">Preferred Contact</span>
                                                <p className="font-medium">Anytime</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Attachments */}
                                <div className="space-y-4">
                                    <h4 className="font-medium">Attachments</h4>
                                    <div className="flex gap-4">
                                        <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-2">
                                            <Camera className="h-5 w-5 text-blue-500" />
                                            <span>Photos Available</span>
                                        </div>
                                        <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-2">
                                            <Video className="h-5 w-5 text-blue-500" />
                                            <span>Videos Available</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Payment Method */}
                                {requestType !== "hiring" && (
                                    <div className="space-y-4">
                                        <h4 className="font-medium">Payment Method</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <button
                                                onClick={() => setPaymentMethod("dollars")}
                                                className={`flex items-center justify-center gap-2 p-4 rounded-lg border transition-all ${
                                                    paymentMethod === "dollars"
                                                        ? "bg-blue-600 text-white border-blue-600"
                                                        : "border-gray-200 hover:border-blue-200"
                                                }`}>
                                                <span className="text-xl">$</span>
                                                <span className="font-medium">Pay with Dollars</span>
                                            </button>
                                            <button
                                                onClick={() => setPaymentMethod("credits")}
                                                className={`flex items-center justify-center gap-2 p-4 rounded-lg border transition-all ${
                                                    paymentMethod === "credits"
                                                        ? "bg-blue-600 text-white border-blue-600"
                                                        : "border-gray-200 hover:border-blue-200"
                                                }`}>
                                                <span className="text-xl">💎</span>
                                                <span className="font-medium">Pay with Credits</span>
                                                {mockUserData?.hasSubscription && (
                                                    <span className="ml-1 px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full text-xs">
                                                        Locked
                                                    </span>
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* Action Footer */}
                                <div className="pt-6 mt-6 border-t">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            {requestType === "hiring" ? (
                                                <p className="text-2xl font-bold">FREE CHAT</p>
                                            ) : (
                                                <>
                                                    <p className="text-2xl font-bold">
                                                        {paymentMethod === "dollars"
                                                            ? `$${quote?.price} USD`
                                                            : "20 Credits"}
                                                    </p>
                                                    <p className="text-sm text-gray-500">One-time quote fee</p>
                                                </>
                                            )}
                                        </div>

                                        <Button
                                            onClick={handleHiringAction}
                                            size="lg"
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2">
                                            {requestType === "hiring" ? "Start Chat" : "Purchase Quote"}
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        );
    };

    return (
             <>
                    {isLoading && (
                        <div className="fixed left-[50%] top-[40%] z-[1000px]">
                            <Spinner color="green" />
                        </div>
                    )}
        <div className={`min-h-screen bg-gray-50 ${isLoading ? "opacity-25" : "opacity-100"}`}>
            <SharedHeader10 mockUserData={mockUserData} menuItems={menuItems} />
            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 py-8">
                {/* Search Section */}
                <div className="mb-8 space-y-4 md:space-y-0 md:flex md:gap-4">
                    <div className="flex-1">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Search professional type..."
                                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={professionalSearch}
                                onChange={e => setProfessionalSearch(e.target.value)}
                            />
                            <Search className="absolute left-3 top-3.5 text-gray-400 h-5 w-5" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 md:flex gap-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Province..."
                                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={provinceSearch}
                                onChange={e => setProvinceSearch(e.target.value)}
                            />
                            <MapPin className="absolute left-3 top-3.5 text-gray-400 h-5 w-5" />
                        </div>

                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Municipality..."
                                className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={municipalitySearch}
                                onChange={e => setMunicipalitySearch(e.target.value)}
                            />
                            <Building className="absolute left-3 top-3.5 text-gray-400 h-5 w-5" />
                        </div>
                    </div>
                </div>

                {/* Quotes Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {paginatedQuotes?.map(quote => renderQuoteCard(quote))}
                </div>

                {/* Pagination */}
                <div className="mt-8 flex justify-center gap-2">
                    {/* Previous Button */}
                    <button
                        className="p-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                        disabled={currentPage === 1}>
                        <ChevronLeft className="h-5 w-5" />
                    </button>

                    {/* Page Numbers */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                        <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-4 py-2 rounded-lg ${
                                currentPage === page
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-gray-600 hover:bg-gray-50"
                            }`}>
                            {page}
                        </button>
                    ))}

                    {/* Next Button */}
                    <button
                        className="p-2 rounded-lg hover:bg-gray-100"
                        onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                        disabled={currentPage === totalPages}>
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>
            </main>

            {/* Footer */}
            {/* <footer className="mt-auto bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col items-center gap-4">
            <nav className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <a href="/how-it-works" className="text-sm text-gray-600 hover:text-gray-900">How it Works</a>
              <a href="/emergency" className="text-sm text-gray-600 hover:text-gray-900">Emergency Services</a>
              <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900">Privacy</a>
              <a href="/terms" className="text-sm text-gray-600 hover:text-gray-900">Terms</a>
            </nav>
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Kokobeo - Goldman Services INC
            </p>
          </div>
        </div>
      </footer> */}

            {/* Modals */}
            <QuoteDetailsModal
                quote={showQuoteDetails}
                isOpen={!!showQuoteDetails}
                onClose={() => setShowQuoteDetails(null)}
                showChat={showChat}
                setShowChat={setShowChat}
            />
            <ChatModal isOpen={showChat} onClose={() => setShowChat(false)} />
            <SettingsModal isOpen={showSettings} onClose={() => setShowSettings(false)} />
            <ProfileModal isOpen={showProfile} onClose={() => setShowProfile(false)} />
            <br></br>
            <br></br>
            <br></br>
            <br></br>

            <SharedFooter />
        </div>
        </>
    );
};

export default AllJobsComponent;
