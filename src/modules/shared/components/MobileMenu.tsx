import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    Home,
    MapPin,
    MessageSquare,
    UserPlus,
    Grid,
    Facebook,
    Instagram,
    Twitter,
    Music,
    User,
    LogOut,
} from "lucide-react";
import { GiWorld } from "react-icons/gi";
import { Link, useNavigate } from "react-router-dom";
import { RoleEnum } from "../model/role.enum";
import { LogoutManually, LogoutUser, useAppDispatch } from "./../../../redux";

const MobileMenu2 = ({ isOpen, onClose, isAuthenticated = false, onLogout, currentUser }) => {
    const [showLoginPopup, setShowLoginPopup] = useState(false);
    const navigate = useNavigate();
    const isProfessional = Number(currentUser?.role?.id) === RoleEnum.professional||Number(currentUser?.role?.id) === RoleEnum.internationl_professional;

    if (!isOpen) return null;

    const handleMyAccountClick = () => {
        if (!isAuthenticated) {
            navigate("/auth/login");
        } else {
            handleAccountClick();
            // If authenticated, navigate directly to dashboard
            onClose();
        }
    };

    const handleContinueWithEmail = () => {
        window.location.href = "/register";
        setShowLoginPopup(false);
    };

    const handleLogin = () => {
        window.location.href = "/auth/login";
        setShowLoginPopup(false);
    };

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
        finally {
            navigate("/");
        }
    };
    const handleAccountClick = () => {
        if (isProfessional) {
            navigate("/professionals");
        } else if (Number(currentUser?.role?.id) === RoleEnum.client) {
            navigate("/clients");
        }
    };

    return (
        <>
            {/* Overlay */}
            <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />

            {/* Mobile Menu */}
            <div className="fixed right-0 top-0 w-[280px] sm:w-[320px] h-full bg-white z-50 overflow-y-auto border-l border-gray-200 shadow-lg">
                {/* Header */}
                <div className="sticky top-0 bg-white p-4 border-b border-gray-100">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
                        <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                            <X className="h-5 w-5 text-gray-600" />
                        </button>
                    </div>
                    {isAuthenticated && currentUser && (
                        <div className="mt-3 flex items-center">
                            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                                {currentUser.profilePhoto ? (
                                    <img
                                        src={currentUser.profilePhoto}
                                        alt={`${currentUser.firstName || ""} ${currentUser.lastName || ""}`}
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                ) : (
                                    <User className="h-5 w-5 text-blue-600" />
                                )}
                            </div>
                            <div className="ml-3">
                                <div className="font-medium text-sm">{`${currentUser.firstName || ""} ${currentUser.lastName || ""
                                    }`}</div>
                                <div className="text-xs text-gray-500">{currentUser.email}</div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="p-4">
                    <nav className="space-y-6">
                        {/* Main Navigation */}
                        <div className="space-y-1">
                            <button
                                onClick={e => {
                                    e.preventDefault();
                                    handleMyAccountClick();
                                }}
                                className="w-full flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <Home className="h-5 w-5" />
                                <span className="font-medium">{"My Account"}</span>
                            </button>

                            <a
                                href="/"
                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <MapPin className="h-5 w-5" />
                                <span className="font-medium">Local Services</span>
                            </a>

                            <a
                                href="/internationalhompage"
                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <GiWorld className="h-5 w-5" />
                                <span className="font-medium">International Services</span>
                            </a>

                            <a
                                href="/menu/contact"
                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <MessageSquare className="h-5 w-5" />
                                <span className="font-medium">Contact Us</span>
                            </a>

                            {isAuthenticated && (
                                <a
                                    href="/MessageAndVideoCall"
                                    className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                    <MessageSquare className="h-5 w-5" />
                                    <span className="font-medium">Messages</span>
                                    <span className="ml-auto bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                        3
                                    </span>
                                </a>
                            )}

                            <a
                                href="/invite"
                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <UserPlus className="h-5 w-5" />
                                <span className="font-medium">Invite Friends</span>
                            </a>

                            <a
                                href="/categories"
                                className="flex items-center space-x-3 p-3 rounded-lg text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
                                <Grid className="h-5 w-5" />
                                <span className="font-medium">Categories and Locations</span>
                            </a>
                        </div>

                        {/* Auth Buttons */}
                        <div className="flex space-x-3 pt-4 border-t border-gray-100">
                            {isAuthenticated ? (
                                <div className="w-full flex gap-1 justify-between items-center">
                                    <button
                                        onClick={() => handleAccountClick()}
                                        className="w-[47%] flex-1 text-white border border-gray-200  text-center rounded-lg bg-blue-600 hover:bg-blue-700  py-2.5   transition-colors text-sm font-medium flex items-center justify-center">
                                        <User className="h-4 w-4 mr-1" />
                                        My Account
                                    </button>
                                    <button
                                        onClick={handleLogout}
                                        className="w-[47%] flex-1 text-gray-700 border border-gray-200  text-center rounded-lg hover:bg-gray-50   py-2.5   transition-colors text-sm font-medium flex items-center justify-center">
                                        <LogOut className="h-4 w-4 mr-1" />
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <Link
                                        to={"/auth/register"}
                                        className="flex-1 px-4 py-2.5 bg-blue-600 text-white text-center rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                                        Register
                                    </Link>
                                    <Link
                                        to={"/auth/login"}
                                        className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 text-center rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium">
                                        Login
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* App Store Buttons */}
                        <div className="grid grid-cols-2 gap-3 pt-4">
                            <a href="https://play.google.com/store/apps/details?id=com.kokobeo">
                                <img
                                    src="https://texttofloss.com/wp-content/uploads/2021/01/Google-Play-Store-Button.png"
                                    alt="Get it on Google Play"
                                    className="w-full h-auto rounded-lg hover:opacity-90 transition-opacity"
                                />
                            </a>
                            <a href="https://apps.apple.com/app/kokobeo">
                                <img
                                    src="https://e7.pngegg.com/pngimages/422/842/png-clipart-apple-store-logo-app-store-android-google-play-get-started-now-button-text-logo.png"
                                    alt="Download on App Store"
                                    className="w-full h-auto rounded-lg hover:opacity-90 transition-opacity"
                                />
                            </a>
                        </div>

                        {/* Social Media Icons */}
                        <div className="flex justify-center space-x-4 pt-4 border-t border-gray-100">
                            <a
                                href="https://web.facebook.com/profile.php?id=61567111596784"
                                className="w-10 h-10 flex items-center justify-center bg-blue-600 rounded-full hover:opacity-90 transition-opacity">
                                <Facebook className="h-5 w-5 text-white" />
                            </a>
                            <a
                                href="https://www.instagram.com/serviceskokobeo/"
                                className="w-10 h-10 flex items-center justify-center bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full hover:opacity-90 transition-opacity">
                                <Instagram className="h-5 w-5 text-white" />
                            </a>
                            <a
                                href="https://x.com/Alldresskokobeo"
                                className="w-10 h-10 flex items-center justify-center bg-blue-400 rounded-full hover:opacity-90 transition-opacity">
                                <Twitter className="h-5 w-5 text-white" />
                            </a>
                            <a
                                href="https://www.tiktok.com/@alldresskokobeo"
                                className="w-10 h-10 flex items-center justify-center bg-black rounded-full hover:opacity-90 transition-opacity">
                                <Music className="h-5 w-5 text-white" />
                            </a>
                        </div>
                    </nav>
                </div>
            </div>

            {/* Login/Registration Popup - Only shown when not authenticated */}
            {!isAuthenticated && (
                <AnimatePresence>
                    {showLoginPopup && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
                            <motion.div
                                initial={{ scale: 0.95 }}
                                animate={{ scale: 1 }}
                                exit={{ scale: 0.95 }}
                                className="bg-white rounded-[20px] max-w-[90%] sm:max-w-md w-full shadow-lg">
                                <div className="p-4 sm:p-6">
                                    <div className="flex items-center justify-between mb-2 sm:mb-4">
                                        <div className="flex items-center">
                                            <img
                                                src="https://assests.netlify.app/assets/images/logo.png"
                                                alt="Kokobeo"
                                                className="h-6 sm:h-8"
                                            />
                                            <span className="ml-2 font-semibold text-base sm:text-lg">Kokobeo</span>
                                        </div>
                                        <button
                                            onClick={() => setShowLoginPopup(false)}
                                            className="p-1 sm:p-2 hover:bg-gray-100 rounded-full bg-red-500 text-white">
                                            <X className="h-3 sm:h-5 w-3 sm:w-5" />
                                        </button>
                                    </div>
                                    <h3 className="text-base sm:text-xl font-semibold mb-2 sm:mb-4">
                                        Create an Account
                                    </h3>
                                    <p className="text-gray-600 text-sm sm:text-base mb-2 sm:mb-4">I want to...</p>
                                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4 sm:mb-6">
                                        <button
                                            onClick={() => console.log("Hire Professional clicked")}
                                            className="w-full sm:flex-1 bg-white border border-gray-300 rounded-lg p-2 sm:p-4 flex flex-col items-center hover:bg-gray-50">
                                            <User className="h-4 sm:h-6 w-4 sm:w-6 text-gray-500 mb-1 sm:mb-2" />
                                            <span className="text-xs sm:text-sm text-gray-700">Hire Professional</span>
                                        </button>
                                        <button
                                            onClick={() => console.log("Work as Professional clicked")}
                                            className="w-full sm:flex-1 bg-white border border-gray-300 rounded-lg p-2 sm:p-4 flex flex-col items-center hover:bg-gray-50">
                                            <User className="h-4 sm:h-6 w-4 sm:w-6 text-gray-500 mb-1 sm:mb-2" />
                                            <span className="text-xs sm:text-sm text-gray-700">
                                                Work as Professional
                                            </span>
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-2 sm:mb-4">
                                        <button className="w-[48%] sm:flex-1 bg-white border border-gray-300 rounded-lg p-1 sm:p-2 flex items-center justify-center hover:bg-gray-50">
                                            <img
                                                src="https://cdn1.iconfinder.com/data/icons/google-s-logo/150/Google_Icons-09-512.png"
                                                alt="Google"
                                                className="h-4 sm:h-5 w-4 sm:w-5 mr-1 sm:mr-2"
                                            />
                                            Google
                                        </button>
                                        <button className="w-[48%] sm:flex-1 bg-white border border-gray-300 rounded-lg p-1 sm:p-2 flex items-center justify-center hover:bg-gray-50">
                                            <svg viewBox="0 0 384 512" width="16" height="16" className="mr-1 sm:mr-2">
                                                <path
                                                    fill="currentColor"
                                                    d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"
                                                />
                                            </svg>
                                            Apple
                                        </button>
                                        <button className="w-[48%] sm:flex-1 bg-white border border-gray-300 rounded-lg p-1 sm:p-2 flex items-center justify-center hover:bg-gray-50">
                                            <img
                                                src="https://cdn2.iconfinder.com/data/icons/social-media-2210/24/Facebook-512.png"
                                                alt="Facebook"
                                                className="h-4 sm:h-5 w-4 sm:w-5 mr-1 sm:mr-2"
                                            />
                                            Facebook
                                        </button>
                                        <button className="w-[48%] sm:flex-1 bg-white border border-gray-300 rounded-lg p-1 sm:p-2 flex items-center justify-center hover:bg-gray-50">
                                            <img
                                                src="https://cdn3.iconfinder.com/data/icons/social-media-2210/24/Instagram-512.png"
                                                alt="Instagram"
                                                className="h-4 sm:h-5 w-4 sm:w-5 mr-1 sm:mr-2"
                                            />
                                            Instagram
                                        </button>
                                    </div>
                                    <p className="text-gray-500 text-xs sm:text-sm mb-2 sm:mb-4">or</p>
                                    <button
                                        onClick={handleContinueWithEmail}
                                        className="w-full bg-blue-600 text-white py-1.5 sm:py-2 rounded-lg hover:bg-blue-700 transition-colors text-xs sm:text-sm">
                                        Continue with Email
                                    </button>
                                    <p className="text-sm text-gray-600 mt-2 text-center text-xs sm:text-sm">
                                        Already have an account?
                                        <button
                                            onClick={handleLogin}
                                            className="text-blue-600 hover:text-blue-800 text-xs sm:text-sm ml-1">
                                            Log in
                                        </button>
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            )}
        </>
    );
};

export default MobileMenu2;
