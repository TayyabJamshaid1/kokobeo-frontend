import React, { useState } from "react";
import { CreditCard, Globe, Smartphone, AlertCircle, Laptop } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import {Badge} from "../../../components/ui/badge";
import {Switch} from "../../../components/ui/switch";

import { useSelector } from "react-redux";
import { selectedProfileSetting } from "../../../redux";
import NotificationComponent from "../../client/components/NotificationComponent";
import PrivacyComponent from "../../client/components/PrivacyComponent";
import ProfileSidebarComponent from "./ProfileSidebarComponent";
import SharedHeader4 from "../../../Headers/SharedHeader4";
import GeneralSetting from "./GeneralSetting";
import SharedFooter2 from "../../../Footer/SharedFooter2";
import CompanyProfileSetting from "../../client/components/CompanyProfileSetting";

const MySettings = () => {
    // State for various settings
    const [settings, setSettings] = useState({
        notifications: {
            email: {
                newMessages: true,
                projectInvites: true,
                projectUpdates: true,
                marketing: false,
            },
            push: {
                newMessages: true,
                projectInvites: true,
                projectUpdates: false,
                marketing: false,
            },
            desktop: {
                enabled: true,
                soundEnabled: true,
            },
        },
        privacy: {
            profileVisibility: "public",
            showEarnings: true,
            showLastSeen: true,
            showAvailability: true,
        },
        communication: {
            preferredLanguage: "English",
            timezone: "America/New_York",
            currency: "USD",
        },
        security: {
            twoFactorEnabled: true,
            loginNotifications: true,
            devices: [
                {
                    id: 1,
                    name: "MacBook Pro",
                    lastActive: "2 hours ago",
                    location: "Toronto, Canada",
                    current: true,
                },
                {
                    id: 2,
                    name: "iPhone 13",
                    lastActive: "5 mins ago",
                    location: "Toronto, Canada",
                    current: true,
                },
            ],
        },
        billing: {
            defaultPayment: {
                type: "credit_card",
                last4: "4242",
                expiryDate: "12/24",
            },
            billingAddress: {
                street: "123 Main St",
                city: "Toronto",
                state: "ON",
                zip: "M5V 2T6",
                country: "Canada",
            },
            taxId: "TAX123456",
            autoRecharge: true,
            rechargeThreshold: 100,
            rechargeAmount: 500,
        },
    });

    const activeSection = useSelector(selectedProfileSetting);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    return (
        <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
            <SharedHeader4 />
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-6">
                    <ProfileSidebarComponent />
                    {/* Settings Content */}
                    <div className="flex-1 space-y-6">
                        {activeSection === "general" && <GeneralSetting />}

                        {activeSection === "notifications" && <NotificationComponent />}

                        {activeSection === "privacy" && <PrivacyComponent />}
                        {activeSection === "company" && <CompanyProfileSetting />}
                        {activeSection === "security" && (
                            <>
                                {/* Security Settings */}
                                <Card color={undefined} className="p-6">
                                    <h2 className="text-xl font-semibold mb-6">Security Settings</h2>
                                    <div className="space-y-6">
                                        {/* Two-Factor Authentication */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-medium">Two-Factor Authentication</h3>
                                                <p className="text-sm text-gray-500">
                                                    Add an extra layer of security to your account
                                                </p>
                                            </div>
                                            <Switch
                                                checked={settings.security.twoFactorEnabled}
                                                onCheckedChange={() =>
                                                    setSettings(prev => ({
                                                        ...prev,
                                                        security: {
                                                            ...prev.security,
                                                            twoFactorEnabled: !prev.security.twoFactorEnabled,
                                                        },
                                                    }))
                                                }
                                            />
                                        </div>

                                        {/* Login Notifications */}
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="font-medium">Login Notifications</h3>
                                                <p className="text-sm text-gray-500">
                                                    Get notified of new sign-ins to your account
                                                </p>
                                            </div>
                                            <Switch
                                                checked={settings.security.loginNotifications}
                                                onCheckedChange={() =>
                                                    setSettings(prev => ({
                                                        ...prev,
                                                        security: {
                                                            ...prev.security,
                                                            loginNotifications: !prev.security.loginNotifications,
                                                        },
                                                    }))
                                                }
                                            />
                                        </div>

                                        {/* Active Sessions */}
                                        <div className="border-t pt-6">
                                            <h3 className="font-medium mb-4">Active Sessions</h3>
                                            <div className="space-y-4">
                                                {settings.security.devices.map(device => (
                                                    <div
                                                        key={device.id}
                                                        className="flex items-center justify-between bg-gray-50 p-4 rounded-lg">
                                                        <div className="flex items-center gap-4">
                                                            {device.name.includes("iPhone") ? (
                                                                <Smartphone className="h-5 w-5 text-gray-500" />
                                                            ) : (
                                                                <Laptop className="h-5 w-5 text-gray-500" />
                                                            )}
                                                            <div>
                                                                <div className="font-medium">{device.name}</div>
                                                                <div className="text-sm text-gray-500">
                                                                    {device.location} • {device.lastActive}
                                                                </div>
                                                            </div>
                                                        </div>
                                                        {!device.current && (
                                                            <Button variant="outline" size="sm">
                                                                Revoke Access
                                                            </Button>
                                                        )}
                                                        {device.current && (
                                                            <Badge
                                                                variant={undefined}
                                                                className="bg-green-50 text-green-700">
                                                                Current Device
                                                            </Badge>
                                                        )}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                            </>
                        )}

                        {activeSection === "billing" && (
                            <>
                                {/* Billing Settings */}
                                <Card color={undefined} className="p-6">
                                    <h2 className="text-xl font-semibold mb-6">Billing Settings</h2>

                                    {/* Payment Method */}
                                    <div className="space-y-6">
                                        <div>
                                            <h3 className="font-medium mb-4">Default Payment Method</h3>
                                            <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <CreditCard className="h-8 w-8 text-blue-600" />
                                                    <div>
                                                        <div className="font-medium">
                                                            •••• •••• •••• {settings.billing.defaultPayment.last4}
                                                        </div>
                                                        <div className="text-sm text-gray-500">
                                                            Expires {settings.billing.defaultPayment.expiryDate}
                                                        </div>
                                                    </div>
                                                </div>
                                                <Button variant="outline" size="sm">
                                                    Update
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Billing Address */}
                                        <div>
                                            <h3 className="font-medium mb-4">Billing Address</h3>
                                            <div className="bg-gray-50 p-4 rounded-lg">
                                                <div className="space-y-1">
                                                    <div>{settings.billing.billingAddress.street}</div>
                                                    <div>
                                                        {settings.billing.billingAddress.city},{" "}
                                                        {settings.billing.billingAddress.state}
                                                    </div>
                                                    <div>{settings.billing.billingAddress.zip}</div>
                                                    <div>{settings.billing.billingAddress.country}</div>
                                                </div>
                                                <Button variant="outline" size="sm" className="mt-4">
                                                    Edit Address
                                                </Button>
                                            </div>
                                        </div>

                                        {/* Auto-Recharge */}
                                        <div>
                                            <div className="flex items-center justify-between mb-4">
                                                <div>
                                                    <h3 className="font-medium">Auto-Recharge</h3>
                                                    <p className="text-sm text-gray-500">
                                                        Automatically add funds when balance is low
                                                    </p>
                                                </div>
                                                <Switch
                                                    checked={settings.billing.autoRecharge}
                                                    onCheckedChange={() =>
                                                        setSettings(prev => ({
                                                            ...prev,
                                                            billing: {
                                                                ...prev.billing,
                                                                autoRecharge: !prev.billing.autoRecharge,
                                                            },
                                                        }))
                                                    }
                                                />
                                            </div>

                                            {settings.billing.autoRecharge && (
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Threshold
                                                        </label>
                                                        <select
                                                            value={settings.billing.rechargeThreshold}
                                                            onChange={e =>
                                                                setSettings(prev => ({
                                                                    ...prev,
                                                                    billing: {
                                                                        ...prev.billing,
                                                                        rechargeThreshold: parseInt(e.target.value),
                                                                    },
                                                                }))
                                                            }
                                                            className="w-full rounded-lg border-gray-300">
                                                            <option value="50">$50</option>
                                                            <option value="100">$100</option>
                                                            <option value="200">$200</option>
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                                            Recharge Amount
                                                        </label>
                                                        <select
                                                            value={settings.billing.rechargeAmount}
                                                            onChange={e =>
                                                                setSettings(prev => ({
                                                                    ...prev,
                                                                    billing: {
                                                                        ...prev.billing,
                                                                        rechargeAmount: parseInt(e.target.value),
                                                                    },
                                                                }))
                                                            }
                                                            className="w-full rounded-lg border-gray-300">
                                                            <option value="100">$100</option>
                                                            <option value="500">$500</option>
                                                            <option value="1000">$1,000</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </Card>
                            </>
                        )}

                        {activeSection === "connected" && (
                            <>
                                {/* Connected Accounts */}
                                <Card color={undefined} className="p-6">
                                    <h2 className="text-xl font-semibold mb-6">Connected Accounts</h2>
                                    <div className="space-y-4">
                                        {/* GitHub */}
                                        {/* <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Github className="h-6 w-6" />
                        <div>
                          <h3 className="font-medium">GitHub</h3>
                          <p className="text-sm text-gray-500">
                            Connect your GitHub account
                          </p>
                        </div>
                      </div>
                      <Button variant="outline">Connect</Button>
                    </div> */}

                                        {/* LinkedIn */}
                                        {/* <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-4">
                        <Linkedin className="h-6 w-6" />
                        <div>
                          <h3 className="font-medium">LinkedIn</h3>
                          <p className="text-sm text-gray-500">
                            Connect your LinkedIn account
                          </p>
                        </div>
                      </div>
                      <Button variant="outline">Connect</Button>
                    </div> */}

                                        {/* StackOverflow */}
                                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                            <div className="flex items-center gap-4">
                                                <Globe className="h-6 w-6" />
                                                <div>
                                                    <h3 className="font-medium">StackOverflow</h3>
                                                    <p className="text-sm text-gray-500">
                                                        Connect your StackOverflow account
                                                    </p>
                                                </div>
                                            </div>
                                            <Button variant="outline">Connect</Button>
                                        </div>
                                    </div>
                                </Card>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Delete Account Confirmation Modal */}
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

            <br></br>
            <br></br>
            <br></br>
            <br></br>

            {/* Footer Actions - Mobile Only */}
            <SharedFooter2 />
        </div>
    );
};

export default MySettings;
