import React, { useState } from "react";
import { adminupdateVerification, useAppDispatch } from "../../redux";
import { useSelector } from "react-redux";
import { selectLoaderValue } from "../../redux/Slices/loadingSlice";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/Button";
import { motion, AnimatePresence } from "framer-motion";
import {
    Mail,
    X,
    CheckCircle,
    Clock,
    FileText,
} from "lucide-react";
import Spinner from "../../modules/shared/components/Spinner";
import { VerificationStatusEnum } from "../../modules/shared/model";
 const VerificationDetailModal = ({ isOpen, onClose, request, clickedItem }) => {
        const [note, setNote] = useState("");
        const dispatch = useAppDispatch();
        const isLoading = useSelector(selectLoaderValue);

        if (!isOpen || !request || !clickedItem) return null;

        const user = request.userId || {};
        const documents = request[clickedItem] || [];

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

        const getDocumentStatusBadge = statusId => {
            let text = "Pending";
            let color = "bg-yellow-100 text-yellow-700";
            if (statusId === "2") {
                text = "Approved";
                color = "bg-green-100 text-green-700";
            } else if (statusId === "3") {
                text = "Rejected";
                color = "bg-red-100 text-red-700";
            }
            return (
                <Badge variant={undefined} className={color}>
                    {text}
                </Badge>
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
            onClose();
        };

        const getStatusColor = status => {
            switch (status) {
                case "completed":
                    return "text-green-600";
                case "in_progress":
                    return "text-blue-600";
                case "pending":
                    return "text-yellow-600";
                default:
                    return "text-gray-600";
            }
        };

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
                    className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="p-6 border-b sticky top-0 bg-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">Verification Request Details</h2>
                                <p className="text-sm text-gray-500">ID: {request.id}</p>
                            </div>
                            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-6">
                        {isLoading && (
                            <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-70 z-10">
                                <Spinner color="red" />
                            </div>
                        )}

                        {/* Professional Information */}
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
                                        <Badge variant={undefined} className="bg-blue-100 text-blue-700">
                                            Local
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Documents */}
                        <div className="space-y-4">
                            <h3 className="font-medium">Submitted Documents ({getDocumentLabel(clickedItem)})</h3>
                            <div className="space-y-3">
                                {documents.map((doc, index) => (
                                    <div
                                        key={doc.id || index}
                                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                        <div className="flex items-center gap-3">
                                            <FileText className="h-5 w-5 text-gray-400" />
                                            <div>
                                                <p className="font-medium">Document {index + 1}</p>
                                                <p className="text-sm text-gray-500 capitalize">
                                                    {getDocumentLabel(clickedItem)}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            {getDocumentStatusBadge(getStatus())}
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => window.open(doc.path, "_blank")}>
                                                View
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Verification Progress */}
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

                        {/* Notes */}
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
                                    type="text"
                                    value={note}
                                    onChange={e => setNote(e.target.value)}
                                    placeholder="Add a note..."
                                    className="flex-1 px-4 py-2 border rounded-lg"
                                />
                                <Button className="flex-shrink-0">Add Note</Button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="space-y-4">
                            <h3 className="font-medium">Actions</h3>
                            <div className="flex flex-wrap gap-3">
                                <Button variant="outline" className="flex items-center gap-2">
                                    <Mail className="h-4 w-4" />
                                    Request Additional Info
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex items-center gap-2 text-green-600"
                                    onClick={() => handleDecision(VerificationStatusEnum.accepted)}>
                                    <CheckCircle className="h-4 w-4" />
                                    Approve Request
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex items-center gap-2 text-red-600"
                                    onClick={() => handleDecision(VerificationStatusEnum.rejected)}>
                                    <X className="h-4 w-4" />
                                    Reject Request
                                </Button>
                                <Button variant="outline" className="flex items-center gap-2">
                                    <Clock className="h-4 w-4" />
                                    Extend Deadline
                                </Button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        );
    };

    export default VerificationDetailModal;