import React, { useState } from "react";
import { ReactComponent as CloseIcon } from "./../../../assets/icons/close.svg";
import { ReactComponent as FileTextIcon } from "./../../../assets/icons/file-text.svg";
import { ReactComponent as ClockIcon } from "./../../../assets/icons/clock.svg";
import { ReactComponent as CheckBigIcon } from "./../../../assets/icons/check-big.svg";
import { ReactComponent as MailIcon } from "./../../../assets/icons/mail.svg";
import { adminupdateVerification, useAppDispatch } from "../../../redux";
import { VerificationStatusEnum } from "../../shared/model";
import Spinner from "../../shared/components/Spinner";
import { useSelector } from "react-redux";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";

const VerificationRequestModal = ({ isOpen, onClose, request, clickedItem }) => {
    if (!isOpen || !request || !clickedItem) return null;
    const dispatch = useAppDispatch();
    const user = request.userId || {};
    const documents = request[clickedItem] || [];
    const [note, setNote] = useState("");
    const isLoading = useSelector(selectLoaderValue);

    const getDocumentLabel = key => {
        switch (key) {
            case "identityFiles":
                return "Identification";
            case "businessFiles":
                return "Business";
            case "addressProofFiles":
                return "Address Proof";
            default:
                return "Document";
        }
    };

    const getStatus = () => {
        const statusKey = clickedItem.replace("Files", "Status");
        return request[statusKey]?.id;
    };

    const statusBadge = statusId => {
        let text = "Pending";
        let color = "bg-yellow-100 text-yellow-700";
        if (statusId === "2") {
            text = "Accepted";
            color = "bg-green-100 text-green-700";
        } else if (statusId === "3") {
            text = "Rejected";
            color = "bg-red-100 text-red-700";
        }
        return (
            <div className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${color}`}>
                {text}
            </div>
        );
    };
    const handleDecision = async statusId => {
        const payload = {
            userId: { id: user.id },
            identityFiles: request.identityFiles.map(f => ({ id: f.id })),
            businessFiles: request.businessFiles.map(f => ({ id: f.id })),
            addressProofFiles: request.addressProofFiles.map(f => ({ id: f.id })),
            identityStatus: { id: Number(request.identityStatus?.id) || null },
            businessStatus: { id: Number(request.businessStatus?.id) || null },
            addressProofStatus: { id: Number(request.addressProofStatus?.id) || null },
            identityRemarks: request.identityRemarks || "",
            businessRemarks: request.businessRemarks || "",
            addressProofRemarks: request.addressProofRemarks || "",
        };

        const statusField = `${clickedItem.replace("Files", "Status")}`;
        const remarksField = `${clickedItem.replace("Files", "Remarks")}`;

        payload[statusField] = { id: Number(statusId) };
        payload[remarksField] = note;

        await dispatch(adminupdateVerification({ id: request.id, data: payload }));
        setNote("");
        onClose(); // optionally close modal after dispatch
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg w-full max-w-3xl  max-h-[90vh] overflow-y-auto shadow-xl relative">
                {isLoading && (
                    <div className="absolute top-[40%] left-[50%]">
                        <Spinner color="red" />
                    </div>
                )}
                <div className={`${isLoading ? "opacity-25" : "opacity-100"}`}>
                    {/* Header */}
                    <div className="p-6 border-b  top-0 bg-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Verification Request Details</h2>
                                <p className="text-sm text-gray-500">ID: {request.id}</p>
                            </div>
                            <button className="p-2 hover:bg-gray-100 rounded-full" onClick={onClose}>
                                <CloseIcon className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Professional Info */}
                        <div className="space-y-4">
                            <h3 className="font-medium">Professional Information</h3>
                            <div className="bg-gray-50 rounded-lg p-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <span className="text-sm text-gray-500">Name</span>
                                        <p className="font-medium">
                                            {user.firstName} {user.lastName}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">Email</span>
                                        <p className="font-medium">{user.email}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">Phone</span>
                                        <p className="font-medium">{user.phone}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">Profession</span>
                                        <p className="font-medium">{user.bio || "N/A"}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">Hourly Rate</span>
                                        <p className="font-medium">${user.hourlyRate}</p>
                                    </div>
                                    <div>
                                        <span className="text-sm text-gray-500">Type</span>
                                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-blue-100 text-blue-700">
                                            Local
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Submitted Documents */}
                        <div className="space-y-4">
                            <h3 className="font-medium">Submitted Documents ({getDocumentLabel(clickedItem)})</h3>
                            <div className="space-y-3">
                                {documents.map((doc, index) => (
                                    <div
                                        key={doc.id || index}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <FileTextIcon className="h-5 w-5 text-gray-400" />
                                            <div>
                                                <p className="font-medium">Document {index + 1}</p>
                                                <p className="text-sm text-gray-500 capitalize">
                                                    {getDocumentLabel(clickedItem)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {statusBadge(getStatus())}
                                            <button
                                                onClick={() => window.open(doc.path, "_blank")}
                                                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 h-8 px-3">
                                                View
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="font-medium">Verification Progress</h3>
                            <div className="relative flex flex-col gap-4">
                                <div className="flex items-start gap-3">
                                    <div className="mt-1.5 h-4 w-4 rounded-full border-2 bg-green-600 border-green-600"></div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-green-600">Document Submission</p>
                                            <p className="text-sm text-gray-500">2024-01-15</p>
                                        </div>
                                        <div className="absolute left-2 ml-[-1px] w-0.5 h-8 bg-gray-200"></div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="mt-1.5 h-4 w-4 rounded-full border-2 bg-green-600 border-green-600"></div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-green-600">Initial Review</p>
                                            <p className="text-sm text-gray-500">2024-01-16</p>
                                        </div>
                                        <div className="absolute left-2 ml-[-1px] w-0.5 h-8 bg-gray-200"></div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="mt-1.5 h-4 w-4 rounded-full border-2 bg-gray-200 border-gray-200"></div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-yellow-600">Background Check</p>
                                        </div>
                                        <div className="absolute left-2 ml-[-1px] w-0.5 h-8 bg-gray-200"></div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="mt-1.5 h-4 w-4 rounded-full border-2 bg-gray-200 border-gray-200"></div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-yellow-600">Final Approval</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-medium">Notes</h3>
                            <div className="space-y-3">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-2">
                                            <span className="font-medium">Admin</span>
                                            <span className="text-sm text-gray-500">2024-01-16</span>
                                        </div>
                                    </div>
                                    <p className="mt-2 text-gray-700">
                                        Documents received, proceeding with verification
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <input
                                    placeholder="Add a note..."
                                    className="flex-1 px-4 py-2 border rounded-lg"
                                    type="text"
                                    value={note}
                                    onChange={e => setNote(e.target.value)}
                                />

                                <button
                                    className="
                                inline-flex items-center justify-center rounded-md text-sm font-medium
                                transition-colors focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                bg-blue-600 text-white hover:bg-blue-700
                                h-10 px-4 py-2 flex-shrink-0">
                                    Add Note
                                </button>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <h3 className="font-medium">Actions</h3>
                            <div className="flex flex-wrap gap-3">
                                <button
                                    className="
                                inline-flex items-center justify-center rounded-md text-sm font-medium
                                transition-colors focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                h-10 px-4 py-2 flex items-center gap-2">
                                    <MailIcon className="h-4 w-4" />
                                    Request Additional Info
                                </button>
                                <button
                                    onClick={() => handleDecision(VerificationStatusEnum.accepted)}
                                    className=" inline-flex items-center justify-center rounded-md text-sm font-medium
                                transition-colors focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                h-10 px-4 py-2 flex items-center gap-2 text-green-600">
                                    <CheckBigIcon className="h-4 w-4" />
                                    Approve Request
                                </button>
                                <button
                                    onClick={() => handleDecision(VerificationStatusEnum.rejected)}
                                    className=" inline-flex items-center justify-center rounded-md text-sm font-medium
                                transition-colors focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                h-10 px-4 py-2 flex items-center gap-2 text-red-600">
                                    <CloseIcon className="h-4 w-4" />
                                    Reject Request
                                </button>
                                <button
                                    className="
                                inline-flex items-center justify-center rounded-md text-sm font-medium
                                transition-colors focus-visible:outline-none focus-visible:ring-2
                                focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                h-10 px-4 py-2 flex items-center gap-2">
                                    <FileTextIcon className="h-4 w-4" />
                                    Extend Deadline
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VerificationRequestModal;
