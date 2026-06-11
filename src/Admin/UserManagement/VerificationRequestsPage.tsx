import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Search,
    Filter,
    ChevronDown,
    MoreVertical,
    Shield,
    UserCheck,
    UserX,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Download,
    Trash2,
    Edit,
    Eye,
    X,
    CheckCircle,
    AlertTriangle,
    Users,
    ArrowUpDown,
    Ban,
    Lock,
    Unlock,
    AlertCircle,
    Clock,
    User,
    FileText,
    BadgeCheck,
    FileCheck,
    ExternalLink,
    UserIcon,
} from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/badge";
import AdminHeader from "../../Headers/AdminHeader";
import { getAllVerifications, useAppDispatch } from "../../redux";
import { useSelector } from "react-redux";
import { VerificationStatusEnum } from "../../modules/shared/model";
import { selectLoaderValue } from "../../redux/Slices/loadingSlice";
import Spinner from "../../modules/shared/components/Spinner";
import VerificationRequestTable from "./VerificationRequestTable";
import VerificationDetailModal from "../Modals/VerificationDetailModal";
const statusStyles = {
    [VerificationStatusEnum.pending]: "bg-yellow-100 text-yellow-700",
    [VerificationStatusEnum.accepted]: "bg-green-100 text-green-700",
    [VerificationStatusEnum.rejected]: "bg-red-100 text-red-700",
};
const VerificationRequestsPage = () => {
    const [selectedRequests, setSelectedRequests] = useState([]);
    const [showFilters, setShowFilters] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [requestType, setRequestType] = useState("all");
    const [currentUserInfo, setCurrentUserInfo] = useState({});
    const [clickedItem, setClickedItem] = useState(null);
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState("all");
    const [sortBy, setSortBy] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const dispatch = useAppDispatch();
    const { verifications } = useSelector((state: any) => state.admin);
    const isLoading = useSelector(selectLoaderValue);

    useEffect(() => {
        getAllVerificationUsers();
    }, []);
    const getAllVerificationUsers = async () => {
        await dispatch(getAllVerifications({}));
    };
    const getStatusInfo = (verification: any, type: string) => {
        const statusField = type.replace("Files", "Status"); // e.g. identityFiles -> identityStatus
        const statusObj = verification[statusField];
        const statusId = statusObj?.id ? parseInt(statusObj.id, 10) : VerificationStatusEnum.pending;

        // Map enum id to string (capitalized)
        const statusText =
            Object.keys(VerificationStatusEnum).find(
                key => VerificationStatusEnum[key as keyof typeof VerificationStatusEnum] === statusId
            ) || "pending";

        return {
            text: statusText.charAt(0).toUpperCase() + statusText.slice(1), // capitalize
            className: statusStyles[statusId] || statusStyles[VerificationStatusEnum.pending],
        };
    };

    const verificationRequests: any[] = [];
    verifications?.map((verification: any, index: number) => {
        ["identity", "business", "addressProof"].forEach(docType => {
            const files = verification[docType + "Files"];
            if (files?.length) {
                verificationRequests.push(verification);
            }
        });
    });

    // Calculate total number of files across all verification requests
    const totalFiles = verifications.reduce((total, verification) => {
        return (
            total +
            (verification.identityFiles?.length || 0) +
            (verification.businessFiles?.length || 0) +
            (verification.addressProofFiles?.length || 0)
        );
    }, 0);

    // Count files by status
    const pendingFiles = verifications.reduce((count, verification) => {
        // Count pending identity files
        if (verification.identityStatus?.id === "1") {
            count += verification.identityFiles?.length || 0;
        }
        // Count pending business files
        if (verification.businessStatus?.id === "1") {
            count += verification.businessFiles?.length || 0;
        }
        // Count pending address proof files
        if (verification.addressProofStatus?.id === "1") {
            count += verification.addressProofFiles?.length || 0;
        }
        return count;
    }, 0);

    const approvedFiles = verifications.reduce((count, verification) => {
        // Count approved identity files
        if (verification.identityStatus?.id === "2") {
            count += verification.identityFiles?.length || 0;
        }
        // Count approved business files
        if (verification.businessStatus?.id === "2") {
            count += verification.businessFiles?.length || 0;
        }
        // Count approved address proof files
        if (verification.addressProofStatus?.id === "2") {
            count += verification.addressProofFiles?.length || 0;
        }
        return count;
    }, 0);

    const rejectedFiles = verifications.reduce((count, verification) => {
        // Count rejected identity files
        if (verification.identityStatus?.id === "3") {
            count += verification.identityFiles?.length || 0;
        }
        // Count rejected business files
        if (verification.businessStatus?.id === "3") {
            count += verification.businessFiles?.length || 0;
        }
        // Count rejected address proof files
        if (verification.addressProofStatus?.id === "3") {
            count += verification.addressProofFiles?.length || 0;
        }
        return count;
    }, 0);
    return (
        <>
            {isLoading && (
                <div className="fixed left-[50%] top-[40%] z-[1000px]">
                    <Spinner color="green" />
                </div>
            )}
            <div
                className={`min-h-screen bg-gray-50 flex flex-col ${isLoading ? "opacity-25" : "opacity-100"}`}
                style={{ textAlign: "left" }}>
                <AdminHeader />
                <main className="flex-1 lg:pl-64 pt-16">
                    <div className="p-6">
                        <div className="max-w-7xl mx-auto space-y-6">
                            {/* Header */}
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900">Verification Requests</h1>
                                    <p className="text-gray-600 mt-1">
                                        Review and manage verification requests from professionals
                                    </p>
                                </div>
                                <div className="flex gap-3">
                                    <Button variant="outline" className="flex items-center gap-2">
                                        <Download className="h-4 w-4" />
                                        Export List
                                    </Button>
                                </div>
                            </div>

                            {/* Stats Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                <Card className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-blue-100 rounded-lg">
                                            <FileText className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <Badge variant={undefined}>Past 30 days</Badge>
                                    </div>
                                    <h3 className="text-2xl font-semibold mt-4">{totalFiles}</h3>
                                    <p className="text-gray-600">Total Requests</p>
                                </Card>

                                <Card className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-yellow-100 rounded-lg">
                                            <Clock className="h-5 w-5 text-yellow-600" />
                                        </div>
                                        <Badge variant={undefined}>Past 30 days</Badge>
                                    </div>
                                    <h3 className="text-2xl font-semibold mt-4">{pendingFiles}</h3>
                                    <p className="text-gray-600">Pending Review</p>
                                </Card>

                                <Card className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-green-100 rounded-lg">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                        </div>
                                        <Badge variant={undefined}>Past 30 days</Badge>
                                    </div>
                                    <h3 className="text-2xl font-semibold mt-4">{approvedFiles}</h3>
                                    <p className="text-gray-600">Approved</p>
                                </Card>

                                <Card className="p-6">
                                    <div className="flex justify-between items-start">
                                        <div className="p-2 bg-red-100 rounded-lg">
                                            <AlertTriangle className="h-5 w-5 text-red-600" />
                                        </div>
                                        <Badge variant={undefined}>Past 30 days</Badge>
                                    </div>
                                    <h3 className="text-2xl font-semibold mt-4">{rejectedFiles}</h3>
                                    <p className="text-gray-600">Rejected</p>
                                </Card>
                            </div>

                            {/* Main Content Card */}
                            <Card className="overflow-hidden">
                                {/* Search and Filters */}
                                <div className="p-4 border-b">
                                    <div className="flex flex-col sm:flex-row justify-between gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="relative flex-1 sm:min-w-[300px]">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                                <input
                                                    type="text"
                                                    placeholder="Search requests..."
                                                    value={searchQuery}
                                                    onChange={e => setSearchQuery(e.target.value)}
                                                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                                                />
                                            </div>
                                            <Button
                                                variant="outline"
                                                onClick={() => setShowFilters(!showFilters)}
                                                className="flex items-center gap-2">
                                                <Filter className="h-5 w-5" />
                                                Filters
                                            </Button>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <select
                                                value={sortBy}
                                                onChange={e => setSortBy(e.target.value)}
                                                className="px-4 py-2 border rounded-lg">
                                                <option value="newest">Newest First</option>
                                                <option value="oldest">Oldest First</option>
                                                <option value="priority">Priority</option>
                                                <option value="deadline">Deadline</option>
                                            </select>
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {showFilters && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="mt-4 pt-4 border-t">
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                                            Request Type
                                                        </label>
                                                        <select
                                                            value={requestType}
                                                            onChange={e => setRequestType(e.target.value)}
                                                            className="w-full px-4 py-2 border rounded-lg">
                                                            <option value="all">All Types</option>
                                                            <option value="identity">Identity Verification</option>
                                                            <option value="business">Business Verification</option>
                                                            <option value="professional">Professional License</option>
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                                            Status
                                                        </label>
                                                        <select
                                                            value={status}
                                                            onChange={e => setStatus(e.target.value)}
                                                            className="w-full px-4 py-2 border rounded-lg">
                                                            <option value="all">All Status</option>
                                                            <option value="pending">Pending</option>
                                                            <option value="in_review">In Review</option>
                                                            <option value="approved">Approved</option>
                                                            <option value="rejected">Rejected</option>
                                                        </select>
                                                    </div>

                                                    <div>
                                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                                            Professional Type
                                                        </label>
                                                        <select className="w-full px-4 py-2 border rounded-lg">
                                                            <option value="all">All Types</option>
                                                            <option value="local">Local Professional</option>
                                                            <option value="international">
                                                                International Professional
                                                            </option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>

                                {/* Requests Table */}
                                <div className="overflow-x-auto">
                                    <VerificationRequestTable
                                        verifications={verifications}
                                        getStatusInfo={getStatusInfo}
                                        setCurrentUserInfo={setCurrentUserInfo}
                                        setOpen={setOpen}
                                        setClickedItem={setClickedItem}
                                    />
                                </div>

                                {/* Pagination */}
                                <div className="px-6 py-4 border-t flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <span className="text-sm text-gray-700">Showing page {currentPage} of 10</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                            disabled={currentPage === 1}>
                                            Previous
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => setCurrentPage(currentPage + 1)}
                                            disabled={currentPage === 10}>
                                            Next
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </main>
                <br></br>
                <br></br>
                <br></br>
                <br></br>

                {/* Modals */}
                <AnimatePresence>
                    <VerificationDetailModal
                        isOpen={open}
                        onClose={() => setOpen(false)}
                        request={currentUserInfo}
                        clickedItem={clickedItem}
                    />
                </AnimatePresence>

                {/* Footer */}
                {/* <SharedFooter2 /> */}
            </div>
        </>
    );
};

export default VerificationRequestsPage;
