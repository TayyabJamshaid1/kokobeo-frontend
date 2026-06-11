import React, { useEffect, useState } from "react";
import Button from "../../../../components/ui/Button";
import Card from "../../../../components/ui/card";
import { Edit, Mail, Phone } from "lucide-react";
import { useSelector } from "react-redux";
import { UpdateUserProfile, useAppDispatch } from "../../../../redux";

export default function AboutComponent({
    isEditing,
    startEditing,
    handleFieldChange,
    editedProfile,
    profileData,
    validationErrors,
    handleCancelEdit,
    handleSaveChanges
}: any) {
    return (
        <Card color={undefined} className="p-4 w-full">
            <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
                About
                {!isEditing && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            startEditing();
                        }}
                        className="text-blue-600 hover:text-blue-700">
                        <Edit className="h-4 w-4" />
                    </Button>
                )}
            </h2>
            {isEditing ? (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                            type="text"
                            value={editedProfile.name}
                            onChange={e => handleFieldChange("name", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.name && <p className="text-red-500 text-xs mt-1">{validationErrors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                        <input
                            type="text"
                            value={editedProfile.title}
                            onChange={e => handleFieldChange("title", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.title && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.title}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                        <textarea
                            value={editedProfile.bio}
                            onChange={e => handleFieldChange("bio", e.target.value)}
                            className="w-full p-2 border rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.bio && <p className="text-red-500 text-xs mt-1">{validationErrors.bio}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            type="email"
                            value={editedProfile.email}
                            onChange={e => handleFieldChange("email", e.target.value)}
                            disabled
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                        <input
                            type="tel"
                            value={editedProfile.phone}
                            onChange={e => handleFieldChange("phone", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.phone && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.phone}</p>
                        )}
                    </div>
                      <div className="flex justify-end gap-2">
                                    <Button variant="outline" onClick={handleCancelEdit} className="text-sm">
                                        Cancel
                                    </Button>
                                    <Button onClick={handleSaveChanges} className="text-sm">
                                        Save
                                    </Button>
                                </div>
                </div>
            ) : (
                <div>
                    <p className="text-gray-600 text-sm mb-4">{profileData.personal.bio}</p>
                    <div className="pt-4 border-t space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span>{profileData.personal.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span>{profileData.personal.phone}</span>
                        </div>
                    </div>
                </div>
            )}
        </Card>
    );
}
