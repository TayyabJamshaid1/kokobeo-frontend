import React, { useEffect, useState } from "react";
import {
    Shield,
    Upload,
    Check,
    X,
    AlertCircle,
    FileText,
    Camera,
    Mail,
    Building,
    MapPin,
    Info,
    ChevronRight,
    InfoIcon,
    Home,
    Wallet,
    MessageCircle,
    User,
    FileText as FileTextIcon,
    Bell,
    LogOut,
    Settings,
    Lock,
    Briefcase,
    FileCheck,
    Menu,
    X as CloseIcon,
    User as UserIcon,
    Settings as SettingsIcon,
    Star as StarIcon,
    Verified,
    User as User2Icon,
    User2,
    Settings2,
    ChartAreaIcon,
    Bookmark,
    UserSearchIcon,
    Facebook,
    Instagram,
    Music,
    Twitter,
} from "lucide-react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Spinner from "../../../shared/components/Spinner";
import {
    createUserVerificationData,
    currentUserVerificationData,
    updateUserVerification,
    uploadUserImage,
    useAppDispatch,
} from "../../../../redux";
import { useSelector } from "react-redux";
import { RoleEnum, VerificationStatusEnum } from "../../../shared/model";
import { selectLoaderValue } from "../../../../redux/Slices/loadingSlice";
import Card from "../../../../components/ui/card";
import Button from "../../../../components/ui/Button";
import Alert, { AlertDescription } from "../../../../components/ui/alert";
import SharedHeader5 from "../../../../Headers/SharedHeader5";
import { LogoutManually, LogoutUser } from "../../../../redux";
import { MdReviews } from "react-icons/md";
import SharedHeader4 from "../../../../Headers/SharedHeader4";
import { GlobalService } from "../../../shared";

const VerificationStep = ({
    icon: Icon,
    title,
    description,
    status = "pending",
    isUploading = false,
    onUpload,
    inputId,
    onFileSelect,
    documents = [],
    uploadedFileName,
    isUploaded,
    isIdentity = false,
}) => {
    return (
        <Card color={undefined} className="p-6">
            <div className="flex items-start gap-4">
                <div
                    className={`p-2 rounded-lg ${
                        status === "verified"
                            ? "bg-green-50"
                            : status === "pending"
                            ? "bg-blue-50"
                            : status === "rejected"
                            ? "bg-red-50"
                            : "bg-gray-50"
                    }`}>
                    <Icon
                        className={`h-6 w-6 ${
                            status === "verified"
                                ? "text-green-500"
                                : status === "pending"
                                ? "text-blue-500"
                                : status === "rejected"
                                ? "text-red-500"
                                : "text-gray-500"
                        }`}
                    />
                </div>

                <div className="flex-1 space-y-4">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-medium text-gray-900">{title}</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                {description}
                                {isIdentity && (
                                    <span className="block mt-1 text-xs text-gray-400">
                                        {documents.length === 0
                                            ? "Please upload at least 2 identity documents"
                                            : documents.length === 1
                                            ? "Please upload 1 more identity document"
                                            : ""}
                                    </span>
                                )}
                            </p>
                        </div>
                        {status === "verified" && (
                            <span className="flex items-center text-sm font-medium text-green-600">
                                <Check className="h-4 w-4 mr-1" />
                                Verified
                            </span>
                        )}
                        {status === "rejected" && (
                            <span className="flex items-center text-sm font-medium text-red-600">
                                <X className="h-4 w-4 mr-1" />
                                Rejected
                            </span>
                        )}
                        {documents.length > 0 && status === "pending" && (
                            <span className="flex items-center text-sm font-medium text-blue-500">
                                <InfoIcon className="h-4 w-4 mr-1" />
                                Pending
                            </span>
                        )}
                    </div>

                    {documents.length > 0 && (
                        <div className="space-y-2">
                            {documents.map((doc, index) => (
                                <div key={index} className="flex items-center p-2 bg-gray-50 rounded-lg">
                                    <FileText className="h-5 w-5 text-gray-400 mr-2" />
                                    <span className="text-sm text-gray-600 flex-1 break-all">{doc.name}</span>
                                    <Check className="h-4 w-4 text-green-500" />
                                </div>
                            ))}
                        </div>
                    )}
                    {uploadedFileName?.length > 0 &&
                        uploadedFileName.map((name, i) => (
                            <div key={i} className="flex items-center p-2 bg-green-50 rounded-lg">
                                <FileText className="h-5 w-5 text-green-400 mr-2" />
                                <span className="text-sm text-green-700 flex-1 break-all">{name}</span>
                                <Check className="h-4 w-4 text-green-600" />
                            </div>
                        ))}

                    {status !== "verified" && (
                        <div className="flex flex-wrap gap-2">
                            <Button
                                onClick={() => {
                                    if (isIdentity && documents.length >= 2 && uploadedFileName?.length === 0) {
                                        GlobalService.showToast(
                                            "info",
                                            "Info",
                                            "You've already uploaded the required identity documents"
                                        );
                                        return;
                                    }
                                    onUpload();
                                }}
                                disabled={
                                    isUploading || (isIdentity && documents.length >= 2 && !uploadedFileName?.length)
                                }
                                className="inline-flex items-center text-sm">
                                {isUploading ? (
                                    <>
                                        <Spinner size={4} />
                                        Uploading...
                                    </>
                                ) : (
                                    <>
                                        <Upload className="h-4 w-4 mr-2" />
                                        {isUploaded ? "Document Uploaded" : "Upload Document"}
                                    </>
                                )}
                            </Button>

                            <input
                                id={inputId}
                                type="file"
                                className="hidden"
                                accept="*/*"
                                multiple
                                onChange={onFileSelect}
                            />

                            {status === "rejected" && (
                                <Button
                                    variant="outline"
                                    className="inline-flex items-center text-sm text-red-600 border-red-200 hover:bg-red-50">
                                    <Info className="h-4 w-4 mr-2" />
                                    View Issue
                                </Button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
};

const VerifyAccount = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [uploadingSection, setUploadingSection] = useState<{
        [key in "identity" | "business" | "addressProof"]?: boolean;
    }>({});
    const [isNewVerificationSubmitted, setIsNewVerificationSubmitted] = useState(false);

    const { user } = useSelector((state: any) => state.auth);
    const isProfessional =
        Number(user?.role?.id) === RoleEnum.professional ||
        Number(user?.role?.id) === RoleEnum.internationl_professional;
    const rawVerificationData = useSelector((state: any) => state.client.verificationData);
    const verificationData =
        Array.isArray(rawVerificationData) && rawVerificationData.length > 0
            ? rawVerificationData[0]
            : rawVerificationData ?? null;

    const isLoading = useSelector(selectLoaderValue);

    const [uploadedFiles, setUploadedFiles] = useState({
        identity: [] as string[],
        business: [] as string[],
        addressProof: [] as string[],
    });

    const [uploadedFileNames, setUploadedFileNames] = useState({
        identity: [] as string[],
        business: [] as string[],
        addressProof: [] as string[],
    });

    const sidebarClientItems = [
        {
            icon: <Home className="h-5 w-5" />,
            label: "Dashboard",
            path: user?.role?.id === "4" ? "/professionals" : "/clients",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Find your local professionals",
            path: "/local-professionals",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Find your international professionals",
            path: "/professional-international",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Post a Job: Quote or Hire Local",
            path: "/clients/postajob",
            align: "center",
        },
        {
            icon: <FileTextIcon className="h-5 w-5" />,
            label: "Post a Job: Quote or Hire International",
            path: "/internationalhompage",
            align: "left",
        },
        {
            icon: <Verified className="h-5 w-5" />,
            label: "Verify Account",
            path: "/verify",
            align: "center",
        },
        { icon: <Lock className="h-5 w-5" />, label: "Change Password", path: "/changepassword" , align: "center"},
        {
            icon: <User2Icon className="h-5 w-5" />,
            label: "My Profile",
            path: "/client/profile",
            align: "left",
        },
        {
            icon: <UserIcon className="h-5 w-5" />,
            label: "Profile Settings",
            path: "/client/profilesettings",
            align: "left",
        },
        {
            icon: <UserIcon className="h-5 w-5" />,
            label: "Report",
            path: "/client/reports",
            align: "left",
        },
        {
            icon: <SettingsIcon className="h-5 w-5" />,
            label: "My Settings",
            path: "/client/settings",
            align: "left",
        },
        {
            icon: <StarIcon className="h-5 w-5" />,
            label: "Favorites",
            path: "/client/favorites",
            align: "left",
        },
        {
            icon: <MessageCircle className="h-5 w-5" />,
            label: "Message or Video Call",
            path: "/client/MessageAndVideoCall",
            align: "left",
        },
        {
            icon: <FileCheck className="h-5 w-5" />,
            label: "My Orders",
            path: "/client/myorders",
            align: "left",
        },
        {
            icon: <Bell className="h-5 w-5" />,
            label: "My Offers",
            path: "/client/myoffers",
            align: "left",
        },
        {
            icon: <Wallet className="h-5 w-5" />,
            label: "Wallet",
            path: "/client/Wallet",
            align: "left",
        },
        {
            icon: <LogOut className="h-5 w-5" />,
            label: "Log Out",
            path: "/logout",
            align: "left",
        },
    ];
    const sidebarProfessionalItems = [
        { icon: <Home className="h-5 w-5" />, label: "Dashboard", href: "/professionals" },
        { icon: <UserSearchIcon className="h-5 w-5" />, label: "Local Customers", href: "/professional" },
        {
            icon: <Bookmark className="h-5 w-5" />,
            label: "International Clients",
            href: "/international-professionals",
        },
        { icon: <MessageCircle className="h-5 w-5" />, label: "Message or Video Call", href: "/MessageAndVideoCall" },
        {
            icon: <Verified className="h-5 w-5" />,
            label: "Verify Account",
            href: "/verify",
        },
        { icon: <Lock className="h-5 w-5" />, label: "Change Password", path: "/changepassword" , },
        { icon: <User2 className="h-5 w-5" />, label: "My Profile", href: "/myprofile" },
        { icon: <Settings2 className="h-5 w-5" />, label: "My Settings", href: "/Settings" },
        { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", href: "/Progress" },
        { icon: <FileCheck className="h-5 w-5" />, label: "My Orders", href: "/myorders" },
        { icon: <MdReviews className="h-5 w-5" />, label: "Reviews", href: "/professional/reviews" },
        { icon: <Bell className="h-5 w-5" />, label: "My Offers", href: "/myoffers" },
        { icon: <FileText className="h-5 w-5" />, label: "My Proposals", href: "/myproposals" },
        { icon: <Shield className="h-5 w-5" />, label: "Support tickets", href: "/support" },
        { icon: <Wallet className="h-5 w-5" />, label: "Wallet", href: "/wallet" },
        { icon: <StarIcon className="h-5 w-5" />, label: "Favorites", href: "/professional/favorites" },
        // { icon: <Wallet className="h-5 w-5" />, label: "Report", href: "/client/reports" },
        { icon: <FileText className="h-5 w-5" />, label: "Withdraw History", href: "/withdrawalhistroy" },
        { icon: <FileCheck className="h-5 w-5" />, label: "Subscriptions", href: "/credits" },
        { icon: <Lock className="h-5 w-5" />, label: "Change Password", href: "/changepassword" },
        { icon: <AlertCircle className="h-5 w-5" />, label: "Account Delete", href: "/DeleteAccount" },
        { icon: <LogOut className="h-5 w-5" />, label: "Log Out", href: "/login" },
    ];
    const calculateVerificationProgress = () => {
        if (!verificationSteps.length) return 0;

        // Email verification is always considered verified
        const totalSteps = isProfessional ? 4 : 3; // Professional has business step
        const verifiedSteps = verificationSteps.filter(step => step.status === "verified").length;

        // Calculate percentage (email is always verified so we don't need special handling)
        return Math.round((verifiedSteps / totalSteps) * 100);
    };
    const handleLogout = async () => {
        try {
            const response = await dispatch(LogoutUser({})).unwrap();
            navigate("/auth/login");
        } catch (error) {
            if (error === 401) {
                dispatch(LogoutManually());
                console.log("Token expired");
            } else {
                console.log("Logout failed:", error);
            }
        }
    };

    useEffect(() => {
        if (user?.id) {
            dispatch(currentUserVerificationData({ id: user.id }));
        }
    }, [dispatch, user?.id]);

    const handleDocumentUpload =
        (type: "identity" | "business" | "addressProof" | any) => async (e: React.ChangeEvent<HTMLInputElement>) => {
            const files = e.target.files;
            if (!files || files.length === 0) return;

            setUploadingSection(prev => ({ ...prev, [type]: true }));

            try {
                // Special handling for identity documents
                if (type === "identity") {
                    const existingIdentityDocs = verificationData?.identityFiles?.length || 0;
                    const alreadyUploadedNew = uploadedFiles.identity.length;
                    const newFilesCount = files.length;
                    const totalAfterUpload = existingIdentityDocs + alreadyUploadedNew + newFilesCount;

                    // Case 1: No existing documents - need exactly 2
                    if (existingIdentityDocs === 0) {
                        if (totalAfterUpload > 2) {
                            GlobalService.showToast("error", "Error", "Please upload exactly 2 identity documents");
                            return;
                        }
                    }
                    // Case 2: 1 existing document - need exactly 1 more
                    else if (existingIdentityDocs === 1) {
                        if (totalAfterUpload > 2) {
                            GlobalService.showToast(
                                "error",
                                "Error",
                                "You only need to upload 1 more identity document"
                            );
                            return;
                        }
                    }
                    // Case 3: Already has 2+ documents - no more needed
                    else if (existingIdentityDocs >= 2) {
                        GlobalService.showToast(
                            "info",
                            "Info",
                            "You've already uploaded the required identity documents"
                        );
                        return;
                    }
                }

                const uploadedIds: string[] = [];
                const fileNames: string[] = [];

                // Process all files for non-identity, or limited files for identity
                const filesToProcess =
                    type === "identity"
                        ? Array.from(files).slice(
                              0,
                              2 - ((verificationData?.identityFiles?.length || 0) + uploadedFiles.identity.length)
                          )
                        : Array.from(files);

                for (const file of filesToProcess) {
                    const { payload } = await dispatch(uploadUserImage({ file }));
                    const fileId = payload?.file?.id;

                    if (fileId) {
                        uploadedIds.push(fileId);
                        fileNames.push(file.name);
                    }
                }

                setUploadedFiles(prev => ({
                    ...prev,
                    [type]: [...prev[type], ...uploadedIds],
                }));

                setUploadedFileNames(prev => ({
                    ...prev,
                    [type]: [...prev[type], ...fileNames],
                }));

                // Show info message if identity documents are still needed
                if (type === "identity") {
                    const totalIdentityDocs =
                        (verificationData?.identityFiles?.length || 0) +
                        uploadedFiles.identity.length +
                        uploadedIds.length;
                    if (totalIdentityDocs === 1) {
                        GlobalService.showToast("info", "Info", "Please upload 1 more identity document");
                    }
                }
            } finally {
                setUploadingSection(prev => ({ ...prev, [type]: false }));
                e.target.value = ""; // Clear the input
            }
        };
    const verificationSteps = [
        {
            key: "identity",
            icon: Camera,
            title: "Identity Verification",
            description:
                "Upload a clear photo of your government-issued ID (front and back of the document must be uploaded)",
            status:
                Number(verificationData?.identityStatus?.id) === VerificationStatusEnum.accepted
                    ? "verified"
                    : Number(verificationData?.identityStatus?.id) === VerificationStatusEnum.rejected
                    ? "rejected"
                    : "pending",
            documents: Array.isArray(verificationData?.identityFiles)
                ? verificationData.identityFiles.map((file: any) => ({
                      name: file.path,
                      verified: Number(verificationData?.identityStatus?.id) === VerificationStatusEnum.accepted,
                  }))
                : [],
        },
        ...(user?.role.id != RoleEnum.client
            ? [
                  {
                      key: "business",
                      icon: Building,
                      title: "Business Registration",
                      description: "Upload your business registration or Chamber of Commerce certificate",
                      status:
                          Number(verificationData?.businessStatus?.id) === VerificationStatusEnum.accepted
                              ? "verified"
                              : Number(verificationData?.businessStatus?.id) === VerificationStatusEnum.rejected
                              ? "rejected"
                              : "pending",
                      documents: Array.isArray(verificationData?.businessFiles)
                          ? verificationData.businessFiles.map((file: any) => ({
                                name: file.path,
                                verified:
                                    Number(verificationData?.businessStatus?.id) === VerificationStatusEnum.accepted,
                            }))
                          : [],
                  },
              ]
            : []),
        {
            key: "addressProof",
            icon: MapPin,
            title: "Proof of Address",
            description: "Upload a recent utility bill or bank statement showing your address",
            status:
                Number(verificationData?.addressProofStatus?.id) === VerificationStatusEnum.accepted
                    ? "verified"
                    : Number(verificationData?.addressProofStatus?.id) === VerificationStatusEnum.rejected
                    ? "rejected"
                    : "pending",
            documents: Array.isArray(verificationData?.addressProofFiles)
                ? verificationData.addressProofFiles.map((file: any) => ({
                      name: file.path,
                      verified: Number(verificationData?.addressProofStatus?.id) === VerificationStatusEnum.accepted,
                  }))
                : [],
        },
        {
            key: "email",
            icon: Mail,
            title: "Email Verification",
            description: "Verify your email address to receive important notifications",
            status: "verified",
            documents: [],
        },
    ];
    console.log(verificationSteps);

    const hasNewUploads = Object.values(uploadedFiles).some(fileList => fileList.length > 0);
    const validateIdentityDocuments = () => {
        const existingIdentityDocs = verificationData?.identityFiles?.length || 0;
        const newIdentityDocs = uploadedFiles.identity.length;
        const totalIdentityDocs = existingIdentityDocs + newIdentityDocs;

        // Case 1: No existing documents - need at least 2
        if (existingIdentityDocs === 0 && newIdentityDocs < 2) {
            GlobalService.showToast("error", "Error", "Please upload at least 2 identity documents");
            return false;
        }

        // Case 2: Some existing documents - need at least 1 more to make total >= 2
        if (existingIdentityDocs > 0 && existingIdentityDocs < 2 && totalIdentityDocs < 2) {
            GlobalService.showToast(
                "error",
                "Error",
                `Please upload at least ${2 - existingIdentityDocs} more identity document(s)`
            );
            return false;
        }

        // Case 3: User uploaded more than 2 new documents when none existed before
        if (existingIdentityDocs === 0 && newIdentityDocs > 2) {
            GlobalService.showToast("error", "Error", "Maximum 2 identity documents allowed for initial upload");
            return false;
        }

        return true;
    };
    const handleSaveChanges = async () => {
        if (!validateIdentityDocuments()) {
            return;
        }
        const payload = {
            addressProofStatus: { id: VerificationStatusEnum.pending },
            businessStatus: { id: VerificationStatusEnum.pending },
            identityStatus: { id: VerificationStatusEnum.pending },
            addressProofRemarks: "",
            businessRemarks: "",
            identityRemarks: "",
            addressProofFiles: uploadedFiles.addressProof.map(id => ({ id })),
            businessFiles: uploadedFiles.business.map(id => ({ id })),
            identityFiles: uploadedFiles.identity.map(id => ({ id })),
            userId: { id: user?.id },
        };

        const { payload: response } = await dispatch(createUserVerificationData({ data: payload }));

        if (response?.id) {
            setIsNewVerificationSubmitted(true);
            await dispatch(currentUserVerificationData({ id: user.id }));
            setUploadedFiles({
                identity: [],
                business: [],
                addressProof: [],
            });
            setUploadedFileNames({
                identity: [],
                business: [],
                addressProof: [],
            });
        }
    };

    const handleUpdateChanges = async () => {
        if (!validateIdentityDocuments()) {
            return;
        }
        const getStatus = (statusId: number) => {
            if (
                Number(statusId) === VerificationStatusEnum.pending ||
                Number(statusId) === VerificationStatusEnum.accepted ||
                Number(statusId) === VerificationStatusEnum.rejected
            ) {
                return { id: Number(statusId) };
            }
            return { id: VerificationStatusEnum.pending };
        };

        const mergeFiles = (existing: any[] = [], uploaded: string[] = []) => {
            const uploadedObjects = uploaded.map(id => ({ id }));
            const existingIds = new Set(uploadedObjects.map(file => file.id));
            const preservedExisting = existing.filter(file => !existingIds.has(file.id));
            return [...preservedExisting, ...uploadedObjects];
        };

        const payload = {
            addressProofStatus: getStatus(verificationData?.addressProofStatus?.id),
            businessStatus: getStatus(verificationData?.businessStatus?.id),
            identityStatus: getStatus(verificationData?.identityStatus?.id),
            addressProofRemarks: verificationData?.addressProofRemarks,
            businessRemarks: verificationData?.businessRemarks,
            identityRemarks: verificationData?.identityRemarks,
            addressProofFiles: mergeFiles(verificationData?.addressProofFiles, uploadedFiles.addressProof),
            businessFiles: mergeFiles(verificationData?.businessFiles, uploadedFiles.business),
            identityFiles: mergeFiles(verificationData?.identityFiles, uploadedFiles.identity),
            userId: { id: user?.id },
        };
        await dispatch(updateUserVerification({ id: verificationData?.id, data: payload }));
        await dispatch(currentUserVerificationData({ id: user.id }));
        setUploadedFiles({
            identity: [],
            business: [],
            addressProof: [],
        });
        setUploadedFileNames({
            identity: [],
            business: [],
            addressProof: [],
        });
    };

    const StoreLinks = () => (
        <div className="flex justify-center gap-2 pt-6 px-4">
            <a href="https://play.google.com/store/apps/details?id=com.kokobeo" className="w-1/2">
                <img
                    src="https://texttofloss.com/wp-content/uploads/2021/01/Google-Play-Store-Button.png"
                    alt="Get it on Google Play"
                    className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
                    style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
                />
            </a>
            <a href="https://apps.apple.com/app/kokobeo" className="w-1/2">
                <img
                    src="https://e7.pngegg.com/pngimages/422/842/png-clipart-apple-store-logo-app-store-android-google-play-get-started-now-button-text-logo.png"
                    alt="Download on App Store"
                    className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
                    style={{ maxWidth: "160px", height: "50px", objectFit: "contain" }}
                />
            </a>
        </div>
    );

    const SocialIcons = () => (
        <div className="flex justify-center space-x-4 pt-4 px-4 pb-6">
            <a
                href="https://web.facebook.com/profile.php?id=61567111596784"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
                    <Facebook className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://www.instagram.com/serviceskokobeo/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
                    <Instagram className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://x.com/Alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center overflow-hidden">
                    <Twitter className="h-4 w-4 text-white" />
                </div>
            </a>
            <a
                href="https://www.tiktok.com/@alldresskokobeo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center hover:opacity-90 transition-opacity">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center overflow-hidden">
                    <Music className="h-4 w-4 text-white" />
                </div>
            </a>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
            <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16 w-full">
                {isProfessional ? <SharedHeader4 /> : <SharedHeader5 />}
            </div>
            <div className="flex min-h-[calc(100vh-64px)] pt-16">
                <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r overflow-y-auto h-[calc(100vh-64px)]">
                    <nav className="p-4 space-y-1 h-full flex flex-col">
                        <div className="flex-1 overflow-y-auto">
                            {isProfessional
                                ? sidebarProfessionalItems.map((item, index) =>
                                      item.href == "/login" ? (
                                          <button
                                              key={index}
                                              onClick={handleLogout}
                                              className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                              {item.icon}
                                              <span>{item.label}</span>
                                          </button>
                                      ) : (
                                          <Link
                                              key={index}
                                              to={item.href}
                                              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                                  location.pathname === item.href
                                                      ? "text-blue-600 bg-blue-50 font-medium"
                                                      : "text-gray-600 hover:bg-gray-50"
                                              }`}>
                                              {item.icon}
                                              <span>{item.label}</span>
                                          </Link>
                                      )
                                  )
                                : sidebarClientItems.map((item, index) =>
                                      item.path === "/logout" ? (
                                          <button
                                              key={index}
                                              onClick={handleLogout}
                                              className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                              {item.icon}
                                              <span>{item.label}</span>
                                          </button>
                                      ) : (
                                          <Link
                                              key={index}
                                              to={item.path}
                                              className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                                  location.pathname === item.path
                                                      ? "text-blue-600 bg-blue-50 font-medium"
                                                      : "text-gray-600 hover:bg-gray-50"
                                              } ${item.align === "center" ? "justify-center-important" : ""}`}>
                                              <span
                                                  className="flex items-center gap-3"
                                                  style={
                                                      item.align === "center"
                                                          ? { justifyContent: "center !important" }
                                                          : { justifyContent: "flex-start" }
                                                  }>
                                                  {item.icon}
                                                  {item.label}
                                              </span>
                                          </Link>
                                      )
                                  )}
                        </div>
                        <div className="mt-auto w-full">
                            <StoreLinks />
                            <SocialIcons />
                        </div>
                    </nav>
                </aside>
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
                            />
                            <motion.aside
                                initial={{ x: "-100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "-100%" }}
                                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                                className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl z-50 lg:hidden overflow-y-auto h-[calc(100vh-64px)]">
                                <div className="p-4 h-full flex flex-col">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src="https://assests.netlify.app/assets/images/logo.png"
                                                alt="Logo"
                                                className="h-8 w-8"
                                            />
                                            <span className="text-blue-600 text-lg font-bold">Kokobeo</span>
                                        </div>
                                        <button
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                                            <CloseIcon className="h-6 w-6" />
                                        </button>
                                    </div>
                                    <nav className="space-y-1 flex-1 overflow-y-auto">
                                        {isProfessional
                                            ? sidebarProfessionalItems.map((item, index) => (
                                                  <Link
                                                      key={index}
                                                      to={item.href}
                                                      className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors mb-1 ${
                                                          location.pathname === item.href
                                                              ? "text-blue-600 bg-blue-50 font-medium"
                                                              : "text-gray-600 hover:bg-gray-50"
                                                      }`}
                                                      onClick={() => setIsMobileMenuOpen(false)}>
                                                      {item.icon}
                                                      <span>{item.label}hhh</span>
                                                  </Link>
                                              ))
                                            : sidebarClientItems.map((item, index) =>
                                                  item.path === "/logout" ? (
                                                      <button
                                                          key={index}
                                                          onClick={handleLogout}
                                                          className="flex w-full items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors text-gray-600 hover:bg-gray-50">
                                                          {item.icon}
                                                          <span>{item.label}</span>
                                                      </button>
                                                  ) : (
                                                      <Link
                                                          key={index}
                                                          to={item.path}
                                                          className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                                                              location.pathname === item.path
                                                                  ? "text-blue-600 bg-blue-50 font-medium"
                                                                  : "text-gray-600 hover:bg-gray-50"
                                                          } ${
                                                              item.align === "center" ? "justify-center-important" : ""
                                                          }`}
                                                          style={
                                                              item.align === "center"
                                                                  ? { justifyContent: "center !important" }
                                                                  : { justifyContent: "flex-start" }
                                                          }
                                                          onClick={() => setIsMobileMenuOpen(false)}>
                                                          <span className="flex items-center gap-3">
                                                              {item.icon}
                                                              {item.label}
                                                          </span>
                                                      </Link>
                                                  )
                                              )}
                                    </nav>
                                </div>
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>
                <div className="flex-1 w-full lg:pl-64">
                    <main className="p-4 lg:p-8 overflow-y-auto h-[calc(100vh-64px)] w-full">
                        <div className="max-w-3xl mx-auto">
                            <div className="text-center mb-12">
                                <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mt-2 mb-4">
                                    <Shield className="h-8 w-8 text-blue-600" />
                                </div>
                                <h1 className="text-3xl font-bold text-gray-900">Account Verification</h1>
                                <p className="mt-2 text-gray-600">
                                    Complete the verification steps below to unlock all features
                                </p>
                            </div>

                            <div className="mb-8">
                                <div className="bg-white rounded-lg p-4 shadow-sm">
                                    <div className="flex items-center gap-4">
                                        <div className="flex-1">
                                            <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-blue-500 rounded-full"
                                                    style={{ width: `${calculateVerificationProgress()}%` }}
                                                />
                                            </div>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">
                                            {calculateVerificationProgress()}% Complete
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {verificationSteps.some(step => step.status === "rejected") && (
                                <Alert className="mb-8 bg-red-50 text-red-800 border-red-200 flex items-center">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription className="ml-2">
                                        One or more documents were rejected. Please review the issues and resubmit.
                                    </AlertDescription>
                                </Alert>
                            )}

                            <div className="space-y-4">
                                {verificationSteps.map((step, index) => (
                                    <VerificationStep
                                        key={index}
                                        {...step}
                                        onUpload={() => document.getElementById(`file-input-${index}`)?.click()}
                                        inputId={`file-input-${index}`}
                                        isIdentity={step.key === "identity"}
                                        onFileSelect={handleDocumentUpload(step.key)}
                                        uploadedFileName={uploadedFileNames[step.key]}
                                        isUploaded={uploadedFiles[step.key]?.length > 0}
                                        isUploading={!!uploadingSection[step.key]}
                                    />
                                ))}
                            </div>

                            <div className="mt-8 flex justify-end">
                                <Button
                                    onClick={() => {
                                        if (!verificationData?.id && hasNewUploads) {
                                            handleSaveChanges();
                                        } else if (verificationData?.id && hasNewUploads) {
                                            handleUpdateChanges();
                                        }
                                    }}
                                    disabled={!hasNewUploads}>
                                    {isLoading ? (
                                        <>
                                            <Spinner size={5} />
                                            Loading
                                        </>
                                    ) : verificationData?.id ? (
                                        "Update Changes"
                                    ) : (
                                        "Save Changes"
                                    )}
                                </Button>
                            </div>
                            <div className="mt-8 p-6 bg-white rounded-lg shadow-sm border">
                                <h3 className="font-medium text-gray-900 mb-4">What happens next?</h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map(step => (
                                        <div className="flex items-start gap-3" key={step}>
                                            <div className="h-6 w-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                                                {step}
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-600">
                                                    {step === 1 &&
                                                        "Our team will review your submitted documents within 24–48 hours"}
                                                    {step === 2 &&
                                                        "You'll receive an email notification once the verification is complete"}
                                                    {step === 3 &&
                                                        "Once verified, you'll have full access to all platform features"}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <p className="text-sm text-gray-600">
                                    Need help with verification?{" "}
                                    <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
                                        Contact Support <ChevronRight className="inline h-4 w-4" />
                                    </a>
                                </p>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

export default VerifyAccount;
