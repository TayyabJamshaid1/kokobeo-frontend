import React from "react";
import Button from "../../../../components/ui/Button";
import { Edit, MapPin, Link as LinkIcon, MessageSquare, Check, Camera } from "lucide-react";
export default function ImageSection({
    isEditing,
    handleCoverPhotoUpload,
    profileData,
    editingContact,
    startEditing,
    handleProfilePhotoUpload,
}) {
    return (
        <>
            <div className="hidden sm:block relative h-64 w-full profile-cover-photo" style={{ marginTop: "-1px" }}>
                {/* Cover photo upload */}
                {isEditing && (
                    <label
                        htmlFor="cover-image-upload"
                        className="absolute inset-0 z-10 cursor-pointer"
                        style={{ pointerEvents: "auto" }}
                        onClick={e => e.stopPropagation()} // Prevent event bubbling
                    >
                        <input
                            id="cover-image-upload"
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleCoverPhotoUpload}
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-black/30">
                            <div className="p-2 bg-white/80 rounded-full">
                                <Camera className="w-6 h-6 text-black" />
                            </div>
                        </div>
                    </label>
                )}

                {/* Background elements */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${profileData.personal.cover})`,
                        backgroundColor: "rgba(0, 0, 0, 0.5)",
                        backgroundBlendMode: "overlay",
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>

                <div className="absolute bottom-0 left-0 right-0 px-6 pb-6">
                    <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                        <div className="flex items-end gap-6">
                            <div className="relative -mb-2 z-20">
                                {" "}
                                {/* Increased z-index */}
                                <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-white bg-WhiteIsh">
                                    <img
                                        src={profileData.personal.photo}
                                        alt={profileData.personal.name}
                                        className="h-full w-full object-cover"
                                    />
                                </div>
                                {(isEditing || editingContact) && (
                                    <label
                                        htmlFor="profile-image-upload"
                                        className="absolute bottom-2 right-2 p-2 bg-blue-600 rounded-full text-white hover:bg-blue-700 cursor-pointer"
                                        onClick={e => e.stopPropagation()} // Prevent event bubbling
                                    >
                                        <Camera className="w-4 h-4" />
                                        <input
                                            id="profile-image-upload"
                                            type="file"
                                            accept="image/*"
                                            className="hidden"
                                            onChange={handleProfilePhotoUpload}
                                        />
                                    </label>
                                )}
                            </div>
                            <div className="text-white pb-1">
                                <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                                    {profileData.personal.name}
                                    {profileData.personal.verified && <Check className="w-5 h-5 text-green-400" />}
                                </h1>
                                <p className="text-xl text-gray-200">{profileData.personal.title}</p>
                                <div className="flex items-center gap-5 mt-1 text-gray-300 text-sm">
                                    <div className="flex items-center gap-1.5">
                                        <MapPin className="w-4 h-4" />
                                        {profileData?.personal?.location.length > 0
                                            ? profileData?.personal?.location
                                            : "No Location"}
                                    </div>
                                    {/* <div className="flex items-center gap-1.5">
                                            <Building className="w-4 h-4" />
                                            {profileData.personal.company.name}
                                        </div> */}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <Button
                                onClick={startEditing}
                                variant="outline"
                                className="bg-black/20 border-white/20 hover:bg-black/40 text-black text-sm">
                                <Edit className="w-4 h-4 mr-2" />
                                Edit Profile
                            </Button>
                            <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm">
                                <MessageSquare className="w-4 h-4 mr-2" />
                                Contact
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
