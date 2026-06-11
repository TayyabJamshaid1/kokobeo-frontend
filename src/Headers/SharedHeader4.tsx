import React, { useState, useEffect } from "react";
import { href, Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    Search,
    MessageCircle,
    Bookmark,
    Bell,
    User,
    Settings,
    LogOut,
    ChevronRight,
    Home,
    Users,
    Globe,
    Phone,
    FileText,
    Shield,
    Wallet,
    History,
    Star,
    Lock,
    X,
    UserCog,
    Clock,
    ChevronDown,
    User2,
    Settings2,
    AlertCircle,
    Briefcase,
    FileCheck,
    BarChart as ChartAreaIcon,
    Facebook,
    Twitter,
    Instagram,
    Music,
    AlignCenter,
    StarIcon,
    Verified,
} from "lucide-react";
import { MdReviews } from "react-icons/md";
import { LogoutManually, LogoutUser, useAppDispatch } from "../redux";

const SharedHeader4 = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);

    const languages = [
        { code: "en", name: "English" },
        { code: "es", name: "Español" },
        { code: "fr", name: "Français" },
        { code: "de", name: "Deutsch" },
    ];

    const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);

    const menuItems = [
        { icon: Home, text: "Dashboard", href: "/professionals" },
        { icon: User, text: "Local Customers", href: "/professional" },
        { icon: Bookmark, text: "International Clients", href: "/international-professionals" },
        { icon: MessageCircle, text: "Message or Video Call", href: "/MessageAndVideoCall" },
        { icon: User2, text: "My Profile", href: "/myprofile" },
        { icon: Settings2, text: "My Settings", href: "/Settings" },
        {
            icon: Verified,
            text: "Verify Account",
            href: "/verify",
        },
        { icon: Lock, text: "Change Password", href: "/changepassword" },
        { icon: ChartAreaIcon, text: "Progress", href: "/Progress" },
        { icon: FileCheck, text: "My Orders", href: "/myorders" },
        { icon: MdReviews, text: "Reviews", href: "/professional/reviews" },
        { icon: Bell, text: "My Offers", href: "/myoffers" },
        { icon: FileText, text: "My Proposals", href: "/myproposals" },
        { icon: Shield, text: "Support tickets", href: "/support" },
        { icon: Wallet, text: "Wallet", href: "/wallet" },
        { icon: StarIcon, text: "Favorites", href: "/professional/favorites" },

        { icon: FileText, text: "Withdraw History", href: "/withdrawalhistroy" },
        { icon: FileCheck, text: "Subscriptions", href: "/credits" },
        { icon: Lock, text: "Change Password", href: "/changepassword" },
        { icon: AlertCircle, text: "Account Delete", href: "/DeleteAccount" },
        { icon: LogOut, text: "Log Out", href: "/login" },
    ];

    // Close dropdown when clicking outside
    const handleClickOutside = e => {
        if (isLanguageDropdownOpen) {
            setIsLanguageDropdownOpen(false);
        }
    };

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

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

    // Add event listener for outside clicks
    useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isLanguageDropdownOpen]);

    const StoreLinks = () => (
        <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-4 px-2 sm:px-4 w-full">
            <a href="https://play.google.com/store/apps/details?id=com.kokobeo" className="flex justify-center">
                <img
                    src="https://texttofloss.com/wp-content/uploads/2021/01/Google-Play-Store-Button.png"
                    alt="Get it on Google Play"
                    className="w-full max-w-[140px] h-auto rounded-lg hover:opacity-90 transition-opacity"
                />
            </a>
            <a href="https://apps.apple.com/app/kokobeo" className="flex justify-center">
                <img
                    src="https://e7.pngegg.com/pngimages/422/842/png-clipart-apple-store-logo-app-store-android-google-play-get-started-now-button-text-logo.png"
                    alt="Download on App Store"
                    className="w-full max-w-[140px] h-auto rounded-lg hover:opacity-90 transition-opacity"
                />
            </a>
        </div>
    );

    const SocialIcons = () => (
        <div className="flex justify-center space-x-3 sm:space-x-4 pt-4 border-t border-gray-100 px-2 sm:px-4 pb-6 w-full">
            <a
                href="https://web.facebook.com/profile.php?id=61567111596784"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-600 rounded-full hover:opacity-90 transition-opacity">
                <Facebook className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </a>
            <a
                href="https://www.instagram.com/serviceskokobeo/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full hover:opacity-90 transition-opacity">
                <Instagram className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </a>
            <a
                href="https://x.com/Alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-blue-400 rounded-full hover:opacity-90 transition-opacity">
                <Twitter className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </a>
            <a
                href="https://www.tiktok.com/@alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center bg-black rounded-full hover:opacity-90 transition-opacity">
                <Music className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
            </a>
        </div>
    );

    return (
        <header className="bg-white border-b sticky top-0 z-50 shadow-sm w-full">
            <div className="max-w-7xl mx-auto px-2 sm:px-4 w-full">
                <div className="flex justify-between h-14 sm:h-16 w-full">
                    {/* Left section */}
                    <div className="flex items-center gap-2 sm:gap-4 w-auto">
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="lg:hidden p-1.5 sm:p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            aria-label="Open menu">
                            <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                        </button>

                        <Link to="/professionals" className="flex items-center w-auto">
                            <img
                                src="https://assests.netlify.app/assets/images/logo.png"
                                alt="Kokobeo Logo"
                                className="h-6 w-6 sm:h-8 sm:w-8"
                            />
                            <span className="ml-1 sm:ml-2 text-blue-600 text-lg sm:text-xl font-bold">Kokobeo</span>
                        </Link>
                    </div>

                    {/* Right section */}
                    <div className="flex items-center gap-2 sm:gap-4 w-auto">
                        {/* Language Dropdown */}
                        <div className="relative w-auto">
                            <button
                                onClick={e => {
                                    e.stopPropagation();
                                    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
                                }}
                                className="flex items-center gap-1 sm:gap-2 px-2 py-1.5 sm:px-3 sm:py-2 text-xs sm:text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg border transition-colors w-auto min-w-[80px]"
                                aria-label="Select language">
                                {selectedLanguage.name}
                                <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                            </button>

                            <AnimatePresence>
                                {isLanguageDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-1 sm:mt-2 w-36 sm:w-40 bg-white rounded-lg shadow-lg py-1 z-50 border">
                                        {languages.map(language => (
                                            <button
                                                key={language.code}
                                                onClick={() => {
                                                    setSelectedLanguage(language);
                                                    setIsLanguageDropdownOpen(false);
                                                }}
                                                className="flex items-center w-full px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                                {language.name}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Notification Icon */}
                        <button
                            className="p-1.5 sm:p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative transition-colors"
                            aria-label="Notifications">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 h-2 w-2 bg-red-500 rounded-full"></span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Modal */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                            className="fixed inset-0 left-0 w-[270px] sm:w-[320px] max-w-xs bg-white z-50 shadow-xl flex flex-col">
                            <div className="flex-none p-4 border-b border-gray-100">
                                <div className="flex items-center justify-between w-full">
                                    <div className="flex items-center gap-2">
                                        <img
                                            src="https://assests.netlify.app/assets/images/logo.png"
                                            alt="Logo"
                                            className="h-6 w-6 sm:h-8 sm:w-8"
                                        />
                                        <span className="text-blue-600 text-lg sm:text-xl font-bold">Kokobeo</span>
                                    </div>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                                        aria-label="Close menu">
                                        <X className="h-5 w-5 sm:h-6 sm:w-6 text-gray-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Menu Items - Scrollable Area */}
                            <div className="flex-1 overflow-y-auto">
                                <nav className="p-2 sm:p-3">
                                    {menuItems.map((item, index) =>
                                        item.href == "/login" ? (
                                            <button
                                                key={index}
                                                onClick={handleLogout}
                                                className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                                <item.icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                                                <span>{item.text}</span>
                                            </button>
                                        ) : (
                                            <Link
                                                key={index}
                                                to={item.href}
                                                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors w-full text-sm mb-1.5"
                                                onClick={() => setIsMobileMenuOpen(false)}>
                                                <item.icon className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
                                                <span className="font-medium whitespace-normal break-words">
                                                    {item.text}
                                                </span>
                                            </Link>
                                        )
                                    )}
                                </nav>
                            </div>

                            {/* Footer with store links and social icons */}
                            <div className="flex-none border-t border-gray-100 pt-2 bg-white">
                                <StoreLinks />
                                <SocialIcons />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </header>
    );
};

export default SharedHeader4;
