import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    Menu,
    Bell,
    User,
    Settings,
    LogOut,
    Home,
    Users,
    Globe,
    FileText,
    Shield,
    Wallet,
    History,
    Star,
    X,
    User2,
    Settings2,
    Clock,
    ChevronDown,
    MessageCircle,
    Facebook,
    Twitter,
    Instagram,
    Music,
    StarIcon,
    Verified,
    Lock,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { MdReviews } from "react-icons/md";

// Fix the ChartAreaIcon import
import { BarChart as ChartAreaIcon } from "lucide-react";
import { useAppDispatch, LogoutUser, LogoutManually } from "../redux";

const LANGUAGES = [
    { code: "en", name: "English" },
    { code: "es", name: "Español" },
    { code: "fr", name: "Français" },
    { code: "de", name: "Deutsch" },
];

const MENU_ITEMS = [
    { icon: Home, text: "Dashboard", href: "/clients" },
    { icon: Users, text: "Find your local professionals", href: "/local-professionals" },
    { icon: Globe, text: "Finds your international professionals", href: "/professional-international" },
    { icon: FileText, text: "Post a Job: Quote or Hire International", href: "/clients/postajob" },
    { icon: MessageCircle, text: "Post a Job: Quote or Hire Local", href: "/internationalhompage" },
    { icon: User2, text: "My profile", href: "/client/profile" },
    { icon: Shield, text: "Profile Settings", href: "/client/profilesettings" },
    {
        icon: Verified,
        text: "Verify Account",
        href: "/verify",
    },
    { icon: Lock, text: "Change Password", href: "/changepassword"},
    { icon: Shield, text: "Report", href: "/client/reports" },
    { icon: Settings2, text: "My settings", href: "/client/settings" },
    { icon: StarIcon, text: "Favorites", href: "/client/favorites" },

    { icon: ChartAreaIcon, text: "Progress", href: "/client/progress" },
    { icon: FileText, text: "Message or Video Call", href: "/client/MessageAndVideoCall" },
    { icon: Shield, text: "My Orders", href: "/client/myorders" },
    { icon: MdReviews, text: "Reviews", href: "/client/reviews" },
    { icon: Wallet, text: "My Offers", href: "/client/myoffers" },
    { icon: History, text: "Wallet", href: "/client/Wallet" },
    { icon: Star, text: "Support tickets", href: "/client/support" },
    { icon: User, text: "Log Out", href: "/login" },
];

const StoreLinks = () => (
    <div className="grid grid-cols-2 gap-3 pt-4">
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
    <div className="flex justify-center space-x-4 pt-4 border-t border-gray-100">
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

const SharedHeader5 = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
    const [selectedLanguage, setSelectedLanguage] = useState(LANGUAGES[0]);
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

    const handleNavigateBack = () => navigate(-1);

    // Close dropdown when clicking outside
    const handleClickOutside = e => {
        if (isLanguageDropdownOpen) {
            setIsLanguageDropdownOpen(false);
        }
    };

    // Add event listener for outside clicks
    React.useEffect(() => {
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isLanguageDropdownOpen]);

    return (
        <header className="bg-white border-b sticky top-0 z-50 shadow-sm" style={{ textAlign: "center" }}>
            <div className="max-w-7xl mx-auto px-2 sm:px-4">
                <div className="flex justify-between h-14 sm:h-16">
                    {/* Left side controls */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* Menu button - visible only on mobile and tablet (hidden on desktop >= 1024px) */}
                        <button
                            onClick={() => setIsMobileMenuOpen(true)}
                            className="p-1.5 sm:p-2 text-gray-600 hover:bg-gray-100 rounded-lg lg:hidden"
                            aria-label="Open menu">
                            <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
                        </button>
                        {/* Logo */}
                        <button
                            onClick={handleNavigateBack}
                            className="flex items-center gap-1 sm:gap-2 cursor-pointer group">
                            <img
                                src="https://assests.netlify.app/assets/images/logo.png"
                                alt="Kokobeo Logo"
                                className="h-6 w-6 sm:h-8 sm:w-8"
                            />
                            <span className="text-blue-600 text-lg sm:text-xl font-bold group-hover:text-blue-700">
                                Kokobeo
                            </span>
                        </button>
                    </div>

                    {/* Right side controls */}
                    <div className="flex items-center gap-2 sm:gap-4">
                        {/* Language selector - hidden on smallest screens */}
                        <div className="relative hidden xs:block">
                            <Button
                                variant="outline"
                                onClick={e => {
                                    e.stopPropagation();
                                    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
                                }}
                                className="flex items-center gap-1 sm:gap-2 px-2 py-1 sm:px-3 sm:py-2 text-sm">
                                {selectedLanguage.name}
                                <ChevronDown className="h-3 w-3 sm:h-4 sm:w-4 text-gray-400" />
                            </Button>

                            <AnimatePresence>
                                {isLanguageDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 10 }}
                                        className="absolute right-0 mt-1 sm:mt-2 w-36 sm:w-40 bg-white rounded-lg shadow-lg py-1 z-50">
                                        {LANGUAGES.map(language => (
                                            <button
                                                key={language.code}
                                                onClick={() => {
                                                    setSelectedLanguage(language);
                                                    setIsLanguageDropdownOpen(false);
                                                }}
                                                className="flex items-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-gray-700 hover:bg-gray-50">
                                                {language.name}
                                            </button>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Notification bell */}
                        <Button
                            variant="ghost"
                            className="p-1.5 sm:p-2 text-gray-600 hover:bg-gray-100 rounded-lg relative"
                            aria-label="Notifications">
                            <Bell className="h-5 w-5" />
                            <span className="absolute top-1 right-1 sm:top-1.5 sm:right-1.5 h-2 w-2 bg-red-500 rounded-full"></span>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Mobile menu slide-in panel */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop overlay */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 z-50"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />

                        {/* Slide-in menu panel */}
                        <motion.div
                            initial={{ x: -320 }}
                            animate={{ x: 0 }}
                            exit={{ x: -320 }}
                            transition={{ type: "tween" }}
                            className="fixed left-0 top-0 w-[270px] sm:w-[320px] h-full bg-white z-50 overflow-y-auto border-r border-gray-200 shadow-lg">
                            {/* Menu header */}
                            <div className="sticky top-0 bg-white p-4 border-b border-gray-100">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                                    <button
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                        aria-label="Close menu">
                                        <X className="h-5 w-5 text-gray-600" />
                                    </button>
                                </div>
                            </div>

                            {/* Menu content */}
                            <div className="p-4">
                                <nav className="space-y-1">
                                    {MENU_ITEMS.map((item, index) =>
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
                                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors text-sm sm:text-base mb-2"
                                                onClick={() => setIsMobileMenuOpen(false)}>
                                                <item.icon className="h-5 w-5 flex-shrink-0" />
                                                <span className="font-medium whitespace-normal break-words">
                                                    {item.text}
                                                </span>
                                            </Link>
                                        )
                                    )}
                                </nav>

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

export default SharedHeader5;
