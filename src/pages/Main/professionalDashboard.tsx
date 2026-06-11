import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom"; // Ensure this is correctly imported from react-router-dom
import {
  Verified,
    Home,
    Wallet,
    MessageCircle,
    User,
    FileText,
    Shield,
    Bell,
    Search,
    Bookmark,
    LogOut,
    Settings,
    Lock,
    AlertCircle,
    Briefcase,
    FileCheck,
    Menu,
    X,
    ChevronRight,
    Globe,
    Facebook,
    Twitter,
    Instagram,
    Music,
    UserSearchIcon,
    User2,
    Settings2,
    ChartAreaIcon,
    StarIcon,
} from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import PolicyModals from "./PolicyModals";
import SharedHeader4 from "../../Headers/SharedHeader4";
import SharedFooter3 from "../../Footer/SharedFooter3";
import { MdReviews } from "react-icons/md";
import ProfessionalReviewsSection from "../../components/ui/ProfessionalReviewsSection";
import { GiProgression } from "react-icons/gi";
import { LogoutManually, LogoutUser, useAppDispatch } from "../../redux";
import { useSelector } from "react-redux";

const InfoPopup = ({ isOpen, onClose, title, content }) => {
    if (!isOpen) return null;
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-white rounded-xl max-w-lg w-full p-6 relative">
                <button onClick={onClose} className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full">
                    <X className="h-5 w-5" />
                </button>
                <h3 className="text-xl font-semibold mb-4">{title}</h3>
                <div className="prose max-w-none">{content}</div>
            </motion.div>
        </motion.div>
    );
};

const FreelancerDashboard = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [showHowItWorks, setShowHowItWorks] = useState(false);
    const [showHiring, setShowHiring] = useState(false);
    const [showQuotes, setShowQuotes] = useState(false);
    const [showReviews, setShowReviews] = useState(false);
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { user, token } = useSelector((state: any) => state.auth);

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
        } finally {
            navigate("/");
        }
    };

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

    const sidebarItems = [
        { icon: <Home className="h-5 w-5" />, label: "Dashboard", href: "/professionals", active: true },
        { icon: <UserSearchIcon className="h-5 w-5" />, label: "Local Customers", href: "/professional" },
        {
            icon: <Bookmark className="h-5 w-5" />,
            label: "International Clients",
            href: "/international-professionals",
        },
        { icon: <MessageCircle className="h-5 w-5" />, label: "Message or Video Call", href: "/MessageAndVideoCall" },
        {
            icon: <Verified className="h-5 w-5" />,
            label: "Verify Account",
            href: "/verify",
        },
        { icon: <User2 className="h-5 w-5" />, label: "My Profile", href: "/myprofile" },
        { icon: <Settings2 className="h-5 w-5" />, label: "My Settings", href: "/Settings" },
        { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", href: "/Progress" },
        { icon: <FileCheck className="h-5 w-5" />, label: "My Orders", href: "/myorders" },
        { icon: <MdReviews className="h-5 w-5" />, label: "Reviews", href: "/professional/reviews" },
        { icon: <Bell className="h-5 w-5" />, label: "My Offers", href: "/myoffers" },
        { icon: <FileText className="h-5 w-5" />, label: "My Proposals", href: "/myproposals" },
        { icon: <Shield className="h-5 w-5" />, label: "Support tickets", href: "/support" },
        { icon: <Wallet className="h-5 w-5" />, label: "Wallet", href: "/wallet" },
        { icon: <StarIcon className="h-5 w-5" />, label: "Favorites", href: "/professional/favorites" },
        // { icon: <Wallet className="h-5 w-5" />, label: "Report", href: "/client/reports" },
        { icon: <FileText className="h-5 w-5" />, label: "Withdraw History", href: "/withdrawalhistroy" },
        { icon: <FileCheck className="h-5 w-5" />, label: "Subscriptions", href: "/credits" },
        { icon: <Lock className="h-5 w-5" />, label: "Change Password", href: "/changepassword" },
        { icon: <AlertCircle className="h-5 w-5" />, label: "Account Delete", href: "/DeleteAccount" },
        { icon: <LogOut className="h-5 w-5" />, label: "Log Out", href: "/login" },
    ];

    const stats = [
        {
            icon: <Wallet className="h-6 w-6 text-blue-600" />,
            title: "Wallet Balance",
            value: "$791.50",
            bgColor: "bg-blue-50",
        },
        {
            icon: <Briefcase className="h-6 w-6 text-green-600" />,
            title: "Total Projects",
            value: "32",
            bgColor: "bg-green-50",
        },
        {
            icon: <FileCheck className="h-6 w-6 text-yellow-600" />,
            title: "Complete Order",
            value: "24",
            bgColor: "bg-yellow-50",
        },
        {
            icon: <AlertCircle className="h-6 w-6 text-purple-600" />,
            title: "Active Order",
            value: "30",
            bgColor: "bg-purple-50",
        },
    ];

    const orders = [
        { budget: "$100.00", time: "Less than a week", status: "complete", date: "Dec 30, 2024", id: "627" },
        { budget: "$40.00", time: "1 Days", status: "complete", date: "Dec 28, 2024", id: "626" },
        { budget: "$40.00", time: "1 Days", status: "complete", date: "Dec 26, 2024", id: "625" },
        { budget: "$533.00", time: "less than a week", status: "complete", date: "Dec 23, 2024", id: "624" },
        { budget: "$20.00", time: "1 Days", status: "complete", date: "Dec 21, 2024", id: "623" },
    ];

    const projects = ["Project1", "Project2", "Project3", "Project4", "Project5"];

    return (
        <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
            {/* Fixed Header */}
            <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16 w-full">
                <SharedHeader4 />
            </div>

            <div className="flex min-h-[calc(100vh-64px)] pt-16">
                {/* Desktop Sidebar - Fixed, Independent Scroll */}
                <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r overflow-y-auto h-[calc(100vh-64px)]">
                    <nav className="p-4 space-y-1 h-full flex flex-col">
                        <div className="flex-1 overflow-y-auto">
                            {sidebarItems.map((item, index) =>
                                item.href == "/login" ? (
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
                                        to={item.href}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                            item.active
                                                ? "text-blue-600 bg-blue-50 font-medium"
                                                : "text-gray-600 hover:bg-gray-50"
                                        }`}>
                                        {item.icon}
                                        <span>{item.label}</span>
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

                {/* Mobile Sidebar - Slide-in, Independent Scroll, Full Width */}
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
                                className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl z-50 lg:hidden flex flex-col"
                                style={{ top: "64px", height: "calc(100% - 64px)" }}>
                                <div className="flex items-center justify-between p-4 border-b">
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
                                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                                        <X className="h-6 w-6" />
                                    </button>
                                </div>

                                {/* Scrollable menu items */}
                                <div className="flex-1 overflow-y-auto">
                                    <nav className="p-4">
                                        {sidebarItems.map((item, index) => (
                                            <Link
                                                key={index}
                                                to={item.href}
                                                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors mb-1 ${
                                                    item.active
                                                        ? "text-blue-600 bg-blue-50 font-medium"
                                                        : "text-gray-600 hover:bg-gray-50"
                                                }`}
                                                onClick={() => setIsMobileMenuOpen(false)}>
                                                {item.icon}
                                                <span>{item.label}hhh</span>
                                            </Link>
                                        ))}
                                    </nav>
                                </div>

                                {/* Fixed bottom section */}
                                <div className="p-4 border-t bg-white">
                                    <StoreLinks />
                                    <SocialIcons />
                                </div>
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* Main Content - Independent Scroll, Mobile-Friendly */}
                <div className="flex-1 w-full lg:pl-64">
                    <main className="p-4 lg:p-8 overflow-y-auto h-[calc(100vh-64px)] w-full">
                        <div className="max-w-7xl mx-auto space-y-8 w-full">
                            {/* Welcome Section */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">
                                        Welcome back, {user?.firstName}!
                                    </h1>
                                    <p className="text-gray-600 mt-1">
                                        Here&apos;s what&apos;s happening with your projects today.
                                    </p>
                                </div>
                                <div className="lg:hidden">
                                    {/* <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu className="h-5 w-5 mr-2" />
                    Menu
                  </Button> */}
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                                {stats.map((stat, index) => (
                                    <Card
                                        key={index}
                                        className={`${stat.bgColor} p-6 transition-all hover:shadow-lg w-full`}>
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                                                {stat.icon}
                                            </div>
                                        </div>
                                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                                        <div className="mt-1 text-sm text-gray-600">{stat.title}</div>
                                    </Card>
                                ))}
                            </div>

                            {/* Orders Section */}
                            <Card className="overflow-hidden w-full">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b gap-4 w-full">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">Latest Orders</h2>
                                        <p className="text-sm text-gray-600 mt-1">
                                            Track and manage your recent orders
                                        </p>
                                    </div>
                                    <Button className="w-full sm:w-auto">View All Orders</Button>
                                </div>
                                <div className="overflow-x-auto w-full">
                                    <div className="inline-block min-w-full align-middle">
                                        <table className="min-w-full divide-y divide-gray-200 w-full">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th
                                                        scope="col"
                                                        className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Order ID
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Budget
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="hidden md:table-cell px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Delivery Time
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="hidden sm:table-cell px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Status
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="hidden lg:table-cell px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Date
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {orders.map((order, index) => (
                                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                            #{order.id}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                                            {order.budget}
                                                        </td>
                                                        <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                            {order.time}
                                                        </td>
                                                        <td className="hidden sm:table-cell px-6 py-4 whitespace-nowrap">
                                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                                {order.status}
                                                            </span>
                                                        </td>
                                                        <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                                                            {order.date}
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                                            <Button variant="outline" size="sm">
                                                                View Details
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </Card>

                            {/* Projects Section */}
                            <Card className="overflow-hidden w-full">
                                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b gap-4 w-full">
                                    <div>
                                        <h2 className="text-xl font-bold text-gray-900">Active Projects</h2>
                                        <p className="text-sm text-gray-600 mt-1">Your ongoing project activities</p>
                                    </div>
                                    <Button className="w-full sm:w-auto">View All Projects</Button>
                                </div>
                                <div className="overflow-x-auto w-full">
                                    <div className="inline-block min-w-full align-middle">
                                        <table className="min-w-full divide-y divide-gray-200 w-full">
                                            <thead className="bg-gray-50">
                                                <tr>
                                                    <th
                                                        scope="col"
                                                        className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Project Title
                                                    </th>
                                                    <th
                                                        scope="col"
                                                        className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                                        Action
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-white divide-y divide-gray-200">
                                                {projects.map((project, index) => (
                                                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                            <div className="text-sm text-gray-900 line-clamp-1">
                                                                {project}
                                                            </div>
                                                        </td>
                                                        <td className="px-6 py-4 whitespace-nowrap text-right">
                                                            <Button variant="outline" size="sm">
                                                                Edit Project
                                                            </Button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </main>

                    {/* Footer */}
                    <footer className="bg-white border-t mt-auto w-full">
                        <div className="max-w-7xl mx-auto">
                            <SharedFooter3 />
                        </div>
                    </footer>
                </div>
            </div>

            {/* Modals */}
            <PolicyModals
                showPrivacyModal={showPrivacyModal}
                showTermsModal={showTermsModal}
                onClosePrivacy={() => setShowPrivacyModal(false)}
                onCloseTerms={() => setShowTermsModal(false)}
            />
        </div>
    );
};

export default FreelancerDashboard;
