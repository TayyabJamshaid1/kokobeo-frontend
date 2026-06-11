import { User, Building, Settings, VerifiedIcon, Bell, Lock, AlertCircle, } from "lucide-react";
import { Card } from "primereact/card";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectedProfileSetting, setProfileSetting } from "../../../redux";
import Button from "../../../components/ui/Button";

const ProfileSidebarComponent = () => {
    const dispatch = useDispatch();
    const activeSection = useSelector(selectedProfileSetting);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    const navItems = [
        { id: "general", label: "Profile Settings", icon: User },
        { id: "company", label: "Company Details", icon: Building },
        { id: "preferences", label: "Preferences", icon: Settings },
        // { id: "verify", label: "Verify Account", icon: VerifiedIcon },
        { id: "notifications", label: "Notifications", icon: Bell },
        { id: "privacy", label: "Privacy", icon: Lock }
    ];
    return (
        <>
            <aside className="md:w-64">
                <Card color={undefined} className="p-2">
                    <nav className="space-y-1">
                        {navItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => dispatch(setProfileSetting(item.id))}
                                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm
                      ${activeSection === item.id ? "bg-blue-50 text-blue-700" : "text-gray-600 hover:bg-gray-50"}`}>
                                <item.icon className="h-5 w-5" />
                                {item.label}
                            </button>
                        ))}
                    </nav>
                </Card>

                {/* Danger Zone */}
                <Card color={undefined} className="p-4 mt-6 border-red-200">
                    <h3 className="text-sm font-medium text-red-700 mb-4">Danger Zone</h3>
                    <Button
                        variant="destructive"
                        className="w-full justify-start"
                        onClick={() => setShowDeleteConfirm(true)}>
                        Delete Account
                    </Button>
                </Card>
            </aside>
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <Card color={undefined} className="w-full max-w-md mx-4 p-6">
                        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-red-600">
                            <AlertCircle className="h-5 w-5" />
                            Delete Account
                        </h2>
                        <p className="text-gray-600 mb-6">
                            Are you sure you want to delete your account? This action cannot be undone and all your data
                            will be permanently removed.
                        </p>
                        <div className="flex justify-end gap-4">
                            <Button variant="outline" onClick={() => setShowDeleteConfirm(false)}>
                                Cancel
                            </Button>
                            <Button
                                variant="destructive"
                                onClick={() => {
                                    // Handle account deletion
                                    setShowDeleteConfirm(false);
                                }}>
                                Delete Account
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </>


    );
};

export default ProfileSidebarComponent;