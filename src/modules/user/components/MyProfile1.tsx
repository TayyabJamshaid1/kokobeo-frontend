import React, { useEffect, useState } from "react";
import {
    Edit,
    MapPin,
    Globe,
    Star,
    Shield,
    FileText,
    Clock,
    DollarSign,
    Calendar,
    Check,
    AlertCircle,
    X,
    Camera,
    MessageSquare,
    Heart,
    CodeIcon,
    Plus,
} from "lucide-react";

import { useSelector } from "react-redux";
import { UpdateUserProfile, uploadUserImage, useAppDispatch } from "../../../redux";
import EditProfileModal from "../modals/EditProfileModal";
import Experience from "./ProfessionalProfileComponents/Experience";
import Portfolio from "./ProfessionalProfileComponents/Portfolio";
import Availability from "./ProfessionalProfileComponents/Availability";
import Education from "./ProfessionalProfileComponents/Education";
import Certificate from "./ProfessionalProfileComponents/Certificate";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import SharedFooter2 from "../../../Footer/SharedFooter2";

const MyProfile1 = () => {
    // Added profileType state to handle different professional types
    const { user } = useSelector((state: any) => state.auth);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showCertificateModal, setShowCertificateModal] = useState(false);
    const [showEditCertificateModal, setShowEditCertificateModal] = useState(false);
    const [certToEdit, setCertToEdit] = useState<any>(null);
    const [editIndex, setEditIndex] = useState<number | null>(null);
    const dispatch = useAppDispatch();
    // Added state for credits
    const [credits, setCredits] = useState({
        regular: 100,
        emergency: 5, // Only shown for emergency professionals
    });
    // Added state for emergency service provider status
    const [isEmergencyProvider, setIsEmergencyProvider] = useState(false);
    // State for profile data with updated structure
    const [profileData, setProfileData] = useState({
        reviews: [], // Initialize empty array
        badges: {
            topRatedPlus: true,
            topRated: true,
            risingTalent: false,
            expertVerified: true,
        },
        stats: {
            totalJobs: 186,
            inProgress: 3,
            completionRate: 0,
            onBudget: 95,
            onTime: 97,
            rehireRate: 85,
        },
        personal: {
            // Read-only fields
            companyName: "Tech Solutions Inc.",
            vatNumber: "IT12345678901",
            name: user?.firstName + " " + user?.lastName,
            title: user?.title,
            photo: user?.photo?.path||"https://i.pravatar.cc/150?img=3",
            phone: user?.phone,
            email: user?.email,
            // Editable fields
            hourlyRate: user?.hourlyRate,
            location: "No location",
            bio: user?.bio,
            availability: {
                regularHours: {
                    monday: { start: "", end: "", isAvailable: false },
                    tuesday: { start: "", end: "", isAvailable: false },
                    wednesday: { start: "", end: "", isAvailable: false },
                    thursday: { start: "", end: "", isAvailable: false },
                    friday: { start: "", end: "", isAvailable: false },
                    saturday: { start: "", end: "", isAvailable: false },
                    sunday: { start: "", end: "", isAvailable: false },
                },
                emergencyHours: {
                    monday: { start: "00:00", end: "23:59", active: true },
                    tuesday: { start: "00:00", end: "23:59", active: true },
                    wednesday: { start: "00:00", end: "23:59", active: true },
                    thursday: { start: "00:00", end: "23:59", active: true },
                    friday: { start: "00:00", end: "23:59", active: true },
                    saturday: { start: "00:00", end: "23:59", active: true },
                    sunday: { start: "00:00", end: "23:59", active: true },
                },
            },
            languages: ["English (Native)", "French (Professional)", "Spanish (Conversational)"],
            joined: "January 2023",
            lastActive: "2 hours ago",
            verified: true,
            rating: 4.9,
            completedProjects: 0,
            totalEarned: "0",
            successRate: 0,
        },
        skills: [
            { name: "React.js", level: "Expert", endorsements: 45 },
            { name: "Node.js", level: "Expert", endorsements: 38 },
            { name: "TypeScript", level: "Expert", endorsements: 32 },
            { name: "AWS", level: "Advanced", endorsements: 28 },
            { name: "PostgreSQL", level: "Advanced", endorsements: 25 },
            { name: "Docker", level: "Advanced", endorsements: 22 },
        ],
        certifications: [],
        serviceCategories: ["Web Development", "Mobile Development", "Cloud Architecture"],
    });

    const [isEditing, setIsEditing] = useState(false);
    
    const handlePhotoUpload = async e => {
        const file = e.target.files?.[0];
        const { payload } = await dispatch(uploadUserImage({ file }));
        if (file) {
            setProfileData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    photo: payload?.file?.path,
                },
            }));
        }
        const updateImageDataInBackground = {
            ...user,
            photo: {
                id: payload?.file?.id,
                path: payload?.file?.path,
            },
        };

        await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
    };


    // New function to handle bio update with character limit
    const handleBioUpdate = newBio => {
        if (newBio.length <= 500) {
            setProfileData(prev => ({
                ...prev,
                personal: {
                    ...prev.personal,
                    bio: newBio,
                },
            }));
        }
    };

    // New function to add service category
    const handleAddServiceCategory = category => {
        setProfileData(prev => ({
            ...prev,
            serviceCategories: [...prev.serviceCategories, category],
        }));
    };

    // New function to remove service category
    const handleRemoveServiceCategory = categoryToRemove => {
        setProfileData(prev => ({
            ...prev,
            serviceCategories: prev.serviceCategories.filter(category => category !== categoryToRemove),
        }));
    };

    return (
        <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
            {/* Profile Header */}
            <div className="bg-white border-b">
                <div className="max-w-6xl mx-auto px-4 py-8">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Profile Image */}
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100">
                                <img
                                    src={profileData.personal.photo}
                                    alt={profileData.personal.name}
                                    className="w-full h-full object-cover"
                                />
                                {isEditing && (
                                    <label
                                        htmlFor="profile-image-upload"
                                        className="absolute bottom-2 right-2 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-700 cursor-pointer">
                                        <Camera className="w-4 h-4" />
                                        <input
                                            id="profile-image-upload"
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handlePhotoUpload}
                                        />
                                    </label>
                                )}
                            </div>
                            {profileData.personal.verified && (
                                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-full">
                                    <Shield className="w-4 h-4" />
                                </div>
                            )}
                        </div>

                        {/* Profile Info */}
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                                        {profileData.personal.name}
                                        {profileData.personal.verified && <Check className="w-5 h-5 text-green-500" />}
                                    </h1>
                                    <p className="text-lg text-gray-600">{profileData.personal.title}</p>
                                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                                        <div className="flex items-center gap-1">
                                            <MapPin className="w-4 h-4" />
                                            {profileData.personal.location}
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <Star className="w-4 h-4 text-yellow-400" />
                                            {/* {profileData.personal.rating} ({profileData.personal.completedProjects}{" "}
                                            reviews) */}
                                            Not rating yet
                                        </div>
                                    </div>
                                </div>

                                {/* Credits Display - New Addition */}
                                {/* <div className="flex flex-col gap-2">
                                    <div className="bg-blue-50 px-4 py-2 rounded-lg">
                                        <p className="text-sm text-gray-600">Regular Credits</p>
                                        <p className="text-lg font-semibold text-blue-600">{credits.regular}</p>
                                    </div>
                                    {isEmergencyProvider && (
                                        <div className="bg-red-50 px-4 py-2 rounded-lg">
                                            <p className="text-sm text-gray-600">Emergency Credits</p>
                                            <p className="text-lg font-semibold text-red-600">{credits.emergency}</p>
                                        </div>
                                    )}
                                </div> */}

                                {/* Action Buttons */}
                                <div className="flex gap-3">
                                    {!isEditing ? (
                                        <>
                                            <Button
                                                onClick={() => {
                                                    setIsEditing(true);
                                                    setShowProfileModal(true);
                                                }}
                                                variant="outline"
                                                className="hidden md:flex items-center gap-2">
                                                <Edit className="w-4 h-4" />
                                                Edit Profile
                                            </Button>
                                            <Button className="hidden md:flex items-center gap-2">
                                                <MessageSquare className="w-4 h-4" />
                                                Contact
                                            </Button>
                                        </>
                                    ) : (
                                        <Button
                                            onClick={() => setIsEditing(false)}
                                            variant="outline"
                                            className="hidden md:flex items-center gap-2">
                                            <X className="w-4 h-4" />
                                            Cancel
                                        </Button>
                                    )}
                                </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                                <div className="bg-blue-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-blue-600">
                                        ${profileData.personal.totalEarned}
                                    </div>
                                    <div className="text-sm text-gray-600">Total Earned</div>
                                </div>
                                <div className="bg-green-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-green-600">
                                        {profileData.personal.completedProjects}
                                    </div>
                                    <div className="text-sm text-gray-600">Projects Completed</div>
                                </div>
                                <div className="bg-purple-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-purple-600">
                                        {profileData.personal.successRate}%
                                    </div>
                                    <div className="text-sm text-gray-600">Success Rate</div>
                                </div>
                                <div className="bg-orange-50 p-4 rounded-lg">
                                    <div className="text-2xl font-bold text-orange-600">
                                        ${profileData.personal.hourlyRate}
                                    </div>
                                    <div className="text-sm text-gray-600">Hourly Rate</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile Action Buttons */}
                    <div className="flex gap-3 mt-6 md:hidden">
                        {!isEditing ? (
                            <>
                                <Button
                                    onClick={() => {
                                        setIsEditing(true);
                                    }}
                                    variant="outline"
                                    className="flex-1 flex items-center justify-center gap-2">
                                    <Edit className="w-4 h-4" />
                                    Edit Profile
                                </Button>
                                <Button className="flex-1 flex items-center justify-center gap-2">
                                    <MessageSquare className="w-4 h-4" />
                                    Contact
                                </Button>
                            </>
                        ) : (
                            <Button
                                onClick={() => setIsEditing(false)}
                                variant="outline"
                                className="flex-1 flex items-center justify-center gap-2">
                                <X className="w-4 h-4" />
                                Cancel
                            </Button>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column */}
                    <div className="lg:w-2/3 space-y-6">
                        {/* About Section */}
                        <Card color={undefined} className="p-6">
                            <h2 className="text-xl font-semibold mb-4">About</h2>
                            {isEditing ? (
                                <div>
                                    <textarea
                                        value={profileData.personal.bio}
                                        onChange={e => handleBioUpdate(e.target.value)}
                                        className="w-full p-3 border rounded-lg min-h-[150px]"
                                    />
                                    <p className="text-sm text-gray-500 mt-2">
                                        {profileData?.personal?.bio?.length}/500 characters
                                    </p>
                                </div>
                            ) : (
                                <p className="text-gray-600">{profileData?.personal?.bio}</p>
                            )}
                        </Card>
                       
                        {/* Availability Section - Enhanced */}
                        <Availability/>

                        {/* Skills Section */}
                        {/* <Card color={undefined} className="p-6" style={{ textAlign: "left" }}>
                            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                                <CodeIcon className="w-5 h-5 text-blue-600" />
                                Skills
                            </h2>
                            <div className="space-y-4">
                                {[
                                    { name: "React.js", level: "Expert", endorsements: 45 },
                                    { name: "Node.js", level: "Expert", endorsements: 38 },
                                    { name: "TypeScript", level: "Expert", endorsements: 32 },
                                    { name: "AWS", level: "Advanced", endorsements: 28 },
                                    { name: "PostgreSQL", level: "Advanced", endorsements: 25 },
                                    { name: "Docker", level: "Advanced", endorsements: 22 },
                                ].map(skill => (
                                    <div key={skill.name} className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="font-medium text-gray-900">{skill.name}</span>
                                                <span className="text-blue-600 text-sm font-medium">
                                                    {skill.endorsements} endorsements
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm text-gray-500">{skill.level}</span>
                                                <div className="flex-1 h-2 bg-gray-100 rounded-full">
                                                    <div
                                                        className="h-full bg-blue-600 rounded-full"
                                                        style={{
                                                            width: skill.level === "Expert" ? "100%" : "75%",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Card> */}

                        {/* Work Experience Section */}
                        <Experience />

                        {/* Portfolio Section */}
                       <Portfolio />

                        {/* Rest of the sections */}
                        {/* Skills Section */}
                        {/* Rest of your existing sections */}
                        {/* ... */}
                    </div>

                    {/* Right Column */}
                    <div className="lg:w-1/3 space-y-6">
                        {/* Languages Section */}
    

                        {/* Education Section */}
                       <Education/>
                       <Certificate/>                    

                        {/* Detailed Stats Section */}
                        {/* <Card color={undefined} className="p-6">
                            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                <FileText className="w-5 h-5 text-blue-600" />
                                Work Statistics
                            </h2>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">Total Jobs</div>
                                    <div className="text-xl font-semibold">{profileData.stats.totalJobs}</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">In Progress</div>
                                    <div className="text-xl font-semibold">{profileData.stats.inProgress}</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">Completion Rate</div>
                                    <div className="text-xl font-semibold text-green-600">
                                        {profileData.stats.completionRate}%
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">On Budget</div>
                                    <div className="text-xl font-semibold text-green-600">
                                        {profileData.stats.onBudget}%
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">On Time</div>
                                    <div className="text-xl font-semibold text-green-600">
                                        {profileData.stats.onTime}%
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-sm text-gray-600">Rehire Rate</div>
                                    <div className="text-xl font-semibold text-blue-600">
                                        {profileData.stats.rehireRate}%
                                    </div>
                                </div>
                            </div>
                        </Card> */}

                        {/* Reviews Section */}
                        {/* <Card color={undefined} className="p-6" style={{ textAlign: "left" }}>
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-lg font-semibold flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-500" />
                                    Client Reviews
                                </h2>
                                <div className="flex items-center gap-2">
                                    <div className="text-2xl font-bold text-yellow-500">4.9</div>
                                    <div className="flex items-center">
                                        {[1, 2, 3, 4, 5].map(star => (
                                            <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                                        ))}
                                    </div>
                                    <span className="text-gray-500">(156)</span>
                                </div>
                            </div>

                            <div className="space-y-8" style={{ textAlign: "left" }}>
                                {[
                                    {
                                        id: 1,
                                        clientName: "Sarah Johnson",
                                        clientImage: "https://i.pravatar.cc/150?img=1",
                                        clientCompany: "Tech Solutions Inc.",
                                        rating: 5,
                                        projectTitle: "Complete Website Redesign",
                                        date: "October 2023",
                                        projectBudget: "$5,000",
                                        projectDuration: "2 months",
                                        review: "Exceptional work! The attention to detail and commitment to quality was outstanding. Delivered the project ahead of schedule and exceeded all expectations. Would definitely hire again.",
                                        skills: ["Web Design", "React", "UI/UX"],
                                        verifiedHire: true,
                                    },
                                    {
                                        id: 2,
                                        clientName: "Michael Chen",
                                        clientImage: "https://i.pravatar.cc/150?img=2",
                                        clientCompany: "Innovation Labs",
                                        rating: 5,
                                        projectTitle: "E-commerce Platform Development",
                                        date: "September 2023",
                                        projectBudget: "$8,000",
                                        projectDuration: "3 months",
                                        review: "A true professional who brings both expertise and creativity to the table. Communication was excellent throughout the project, and the final result was exactly what we needed.",
                                        skills: ["E-commerce", "Node.js", "Database Design"],
                                        verifiedHire: true,
                                    },
                                    {
                                        id: 3,
                                        clientName: "Emily Rodriguez",
                                        clientImage: "https://i.pravatar.cc/150?img=3",
                                        clientCompany: "Digital First Media",
                                        rating: 4.8,
                                        projectTitle: "Mobile App Development",
                                        date: "August 2023",
                                        projectBudget: "$6,500",
                                        projectDuration: "2.5 months",
                                        review: "Great experience working together. Very knowledgeable and always available to answer questions. The app turned out beautifully and our users love it!",
                                        skills: ["Mobile Development", "React Native", "API Integration"],
                                        verifiedHire: true,
                                    },
                                ].map(review => (
                                    <div
                                        key={review.id}
                                        className="border-b last:border-0 pb-8 last:pb-0"
                                        style={{ textAlign: "left" }}>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-4">
                                                <img
                                                    src={review.clientImage}
                                                    alt={review.clientName}
                                                    className="w-12 h-12 rounded-full object-cover"
                                                />
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium text-gray-900">
                                                            {review.clientName}
                                                        </h3>
                                                        {review.verifiedHire && (
                                                            <Badge
                                                                variant="secondary"
                                                                className="bg-green-50 text-green-700">
                                                                Verified Hire
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <p className="text-sm text-gray-600">{review.clientCompany}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
                                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                <span className="font-medium text-yellow-700">
                                                    {review.rating.toFixed(1)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="bg-gray-50 rounded-xl p-4 mb-4">
                                            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="w-4 h-4 text-gray-400" />
                                                    <span>{review.projectTitle}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Calendar className="w-4 h-4 text-gray-400" />
                                                    <span>{review.date}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <DollarSign className="w-4 h-4 text-gray-400" />
                                                    <span>{review.projectBudget}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock className="w-4 h-4 text-gray-400" />
                                                    <span>{review.projectDuration}</span>
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-gray-600 mb-4 leading-relaxed">
                                            &quot;{review.review}&quot;
                                        </p>

                                        <div className="flex flex-wrap gap-2">
                                            {review.skills.map((skill, index) => (
                                                <Badge
                                                    key={index}
                                                    variant="secondary"
                                                    className="bg-blue-50 text-blue-700">
                                                    {skill}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <Button variant="outline" className="w-full mt-6 flex items-center justify-center gap-2">
                                <Star className="w-4 h-4" />
                                View All Reviews (156)
                            </Button>
                        </Card> */}
                    </div>
                </div>
            </div>

            {/* Footer with Sign Out and Delete Account options */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t py-4 px-4 md:hidden">
                <div className="max-w-6xl mx-auto space-y-2">
                    <Button variant="destructive" className="w-full">
                        Delete Account
                    </Button>
                </div>
            </div>

            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <EditProfileModal
                isOpen={showProfileModal}
                onClose={() => setShowProfileModal(false)}
                profileData={profileData.personal}
                setProfileData={setProfileData}
            />

            <SharedFooter2 />
        </div>
    );
};

export default MyProfile1;
