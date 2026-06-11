import React, { useEffect, useState } from "react";
import Button from "../../../../components/ui/Button";
import Card from "../../../../components/ui/card";
import { Edit, MapPin, LinkIcon } from "lucide-react";

export default function LocationComponent({
    editingLocation,
    isEditing,
    startEditingLocation,
    editedProfile,
    handleFieldChange,
    validationPersonalErrors,
    profileData,
    handleLocationSaveChanges,
    setEditingLocation,
}) {
    return (
        <>
            {" "}
            <Card color={undefined} className="p-4 w-full">
                <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
                    Location Information
                    {!editingLocation && !isEditing && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={startEditingLocation}
                            className="text-blue-600 hover:text-blue-700">
                            <Edit className="h-4 w-4" />
                        </Button>
                    )}
                </h2>
                {editingLocation || isEditing ? (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                            <input
                                type="url"
                                value={editedProfile.location || ""}
                                onChange={e => handleFieldChange("location", e.target.value)}
                                className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                            {validationPersonalErrors.personal.location && (
                                <p className="text-red-500 text-xs mt-1">
                                    {validationPersonalErrors.personal.location}
                                </p>
                            )}
                        </div>

                        <div className="flex justify-end gap-2">
                            <Button variant="outline" className="text-sm" onClick={() => setEditingLocation(false)}>
                                Cancel
                            </Button>
                            <Button className="text-sm" onClick={handleLocationSaveChanges}>
                                Save
                            </Button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-gray-400" />
                            {profileData.personal?.location ? (
                                 <span  className="text-blue-600 hover:underline"> {profileData.personal.location}</span>
                            ) : (
                                <span className="text-gray-500">No location provided</span>
                            )}
                        </div>
                    </div>
                )}
            </Card>
        </>
    );
}
