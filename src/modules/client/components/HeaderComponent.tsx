import React, { useState } from "react";
import { Link } from "react-router-dom";
// import { ReactComponent as MenuIcon } from "./../../../assets/icons/menu.svg";
// import { ReactComponent as SheildIcon } from "./../../../assets/icons/sheild.svg";
// import { ReactComponent as UserIcon } from "./../../../assets/icons/user.svg";
// import { ReactComponent as ChevronDownIcon } from "./../../../assets/icons/chevron-down.svg";
const HeaderComponent = () => {
    const [showUserMenu, setShowUserMenu] = useState(false);
    return (
        <header className="bg-white border-b fixed top-0 inset-x-0 z-40 h-16">
            <div className="flex items-center justify-between h-full px-4">
                <div className="flex items-center gap-4">
                    <button className="lg:hidden p-2">
                        {/* <MenuIcon /> */}
                    </button>
                    <Link className="flex items-center gap-2" to="/clients" data-discover="true">
                        {/* <SheildIcon /> */}
                        <span className="text-xl font-bold text-blue-600">Kokobeo</span>
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <button className="flex items-center gap-2" onClick={() => setShowUserMenu(!showUserMenu)}>
                            <div className="h-8 w-8 bg-gray-100 rounded-full flex items-center justify-center">
                                {/* <UserIcon /> */}
                            </div>
                            <span className="font-medium">Admin</span>
                            {/* <ChevronDownIcon /> */}
                        </button>
                        {showUserMenu && (
                            <div className="absolute right-0 mt-2 w-48 bg-white rounded shadow-lg border">
                                <div className="p-4 border-b">
                                    <p className="font-medium">Admin Account</p>
                                    <p className="text-sm text-gray-500">admin@kokobeo.com</p>
                                </div>
                                <a className="block px-4 py-2 hover:bg-gray-50" href="/admin/settings" data-discover="true">Settings</a>
                                <a className="block px-4 py-2 hover:bg-gray-50" href="/admin/security" data-discover="true">Security</a>
                                <button className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 border-t">Log Out</button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default HeaderComponent;