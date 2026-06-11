import React from "react";
import { ReactComponent as CloseIcon } from "./../../../assets/icons/close.svg";
import { ReactComponent as CircleDollarIcon } from "./../../../assets/icons/circle-dollar.svg";
import { ReactComponent as PhoneIcon } from "./../../../assets/icons/phone.svg";
import { ReactComponent as UserIcon } from "./../../../assets/icons/user.svg";
import { ReactComponent as StarIcon } from "./../../../assets/icons/star.svg";
import { ReactComponent as SquareCheckBigIcon } from "./../../../assets/sidebar-icons/square-check-big.svg";
import { ReactComponent as FileTextIcon } from "./../../../assets/sidebar-icons/file-text.svg";
import { ReactComponent as SettingsIcon } from "./../../../assets/sidebar-icons/settings.svg";
import { ReactComponent as CheckBigIcon } from "./../../../assets/icons/check-big.svg";
import { ReactComponent as SquarePenIcon } from "./../../../assets/icons/square-pen.svg";
import { ReactComponent as BanIcon } from "./../../../assets/icons/ban.svg";
import { ReactComponent as MessageSquareIcon } from "./../../../assets/sidebar-icons/message-square.svg";

const QuoteDetailComponent = () => {
    return (
        <>
            <div className="p-6 border-b sticky top-0 bg-white">
                <div className="flex justify-between items-start">
                    <div>
                        <div className="flex items-center gap-3">
                            <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-yellow-100 text-yellow-700">
                                PENDING REVIEW
                            </div>
                        </div>
                        <h2 className="text-xl font-semibold mt-2">Plumbing Service</h2>
                        <p className="text-sm text-gray-500">Quote ID: QT-2024-001</p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-full">
                        <CloseIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>

            <div className="p-6 space-y-6 bg-white">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <CircleDollarIcon className="h-5 w-5 text-blue-600" />
                            <div>
                                <span className="font-medium text-blue-800">Proposed Price: $150</span>
                            </div>
                        </div>
                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-blue-100 text-blue-700">Due: 2/9/2024</div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="font-medium">Customer Information</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-sm text-gray-500">Name</span>
                                <p className="font-medium">John Smith</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500">Phone</span>
                                <div className="flex items-center gap-2">
                                    <p className="font-medium">+1 234 567 8900</p>
                                    <button className="
                                        inline-flex items-center justify-center rounded-md text-sm font-medium
                                        transition-colors focus-visible:outline-none focus-visible:ring-2
                                        focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                        border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 h-8 px-3 h-8 ">
                                        <PhoneIcon className="h-3 w-3" />
                                    </button>
                                </div>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500">Email</span>
                                <p className="font-medium">john@example.com</p>
                            </div>
                            <div>
                                <span className="text-sm text-gray-500">Address</span>
                                <p className="font-medium">123 Main St, Toronto, ON</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="font-medium">Service Provider</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                                    <UserIcon className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <h4 className="font-medium">Mike Wilson</h4>
                                    <p className="text-sm text-gray-500">Wilson Plumbing Co.</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <StarIcon className="h-4 w-4 text-yellow-400 fill-current" />
                                <span>4.8</span>
                                <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-green-100 text-green-700">Verified</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="font-medium">Service Details</h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        <div>
                            <span className="text-sm text-gray-500">Description</span>
                            <p className="mt-1">Full bathroom plumbing inspection and maintenance</p>
                        </div>
                        <div>
                            <span className="text-sm text-gray-500">Requirements</span>
                            <ul className="mt-2 space-y-2">
                                <li className="flex items-center gap-2">
                                    <SquareCheckBigIcon className="h-4 w-4 text-green-500" />
                                    <span>Pipe inspection</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <SquareCheckBigIcon className="h-4 w-4 text-green-500" />
                                    <span>Leak detection</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <SquareCheckBigIcon className="h-4 w-4 text-green-500" />
                                    <span>Pressure testing</span>
                                </li>
                            </ul>
                        </div>
                        <div className="flex items-center gap-2">
                            <FileTextIcon className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">2 attachments</span>
                        </div>
                    </div>
                </div>
                <div className="space-y-4">
                    <h3 className="font-medium">Activity Log</h3>
                    <div className="space-y-4">
                        <div className="flex gap-3">
                            <div className="p-2 rounded-lg bg-gray-100">
                                <SettingsIcon className="h-4 w-4 text-gray-600" />
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">2/7/2024, 10:35:00 AM</div>
                                <p className="mt-1">Quote request received</p>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <div className="p-2 rounded-lg bg-blue-100">
                                <UserIcon className="h-4 w-4 text-blue-600" />
                            </div>
                            <div>
                                <div className="text-sm text-gray-500">2/7/2024, 10:40:00 AM</div>
                                <p className="mt-1">Initial assessment completed</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="space-y-4 pt-4 border-t">
                    <h3 className="font-medium">Quote Actions</h3>
                    <div className="flex flex-wrap gap-3">
                        <button className="
                            inline-flex items-center justify-center rounded-md text-sm font-medium
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                            bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 flex items-center gap-2">
                            <CheckBigIcon className="h-4 w-4" />
                            Approve Quote
                        </button>
                        <button className="
                            inline-flex items-center justify-center rounded-md text-sm font-medium
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                            border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                            h-10 px-4 py-2 flex items-center gap-2">
                            <SquarePenIcon className="h-4 w-4" />
                            Edit Price
                        </button>
                        <button className="
                            inline-flex items-center justify-center rounded-md text-sm font-medium
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                            border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                            h-10 px-4 py-2 flex items-center gap-2">
                            <MessageSquareIcon className="h-4 w-4" />
                            Request Changes
                        </button>
                        <button className="
                            inline-flex items-center justify-center rounded-md text-sm font-medium
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                            border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                            h-10 px-4 py-2 flex items-center gap-2 text-red-600">
                            <BanIcon className="h-4 w-4" />
                            Reject Quote
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default QuoteDetailComponent;