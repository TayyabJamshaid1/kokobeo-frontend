import React, { useEffect, useState } from "react";
import { Building, Edit } from "lucide-react";
import { useSelector } from "react-redux";
import Card from "../../../../components/ui/card";
import { companySizes, getLabelById, industries } from "../../../shared";
import Button from "../../../../components/ui/Button";

const CompanyClientComponent = ({
    isEditing,
    handleSaveChanges,
    handleCancelEdit,
    handleCompanyFieldChange,
    editedProfile,
    profileData,
    validationErrors,
    showEditIcon,
    setEditingCompany,
    isProfessional
}: any) => {
    return (
        <Card color={undefined} className="p-4 w-full">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold mb-4">Company Information</h2>
                {showEditIcon && !isEditing && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                            setEditingCompany(true);
                        }}
                        className="text-blue-600 hover:text-blue-700">
                        <Edit className="h-4 w-4" />
                    </Button>
                )}
            </div>
            {isEditing ? (
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                        <input
                            type="text"
                            value={editedProfile?.company?.name}
                            onChange={e => handleCompanyFieldChange("name", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.name && <p className="text-red-500 text-xs mt-1">{validationErrors.name}</p>}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                        <select
                            value={editedProfile?.company?.industry}
                            onChange={e => handleCompanyFieldChange("industry", e.target.value)}
                            className="w-full p-2 border rounded-lg">
                            <option value="">Select Industry</option>
                            {industries.map(industry => (
                                <option key={industry.value} value={industry.value}>
                                    {industry.label}
                                </option>
                            ))}
                        </select>
                        {validationErrors.industry && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.industry}</p>
                        )}
                        {/* <input
                                                                   type="text"
                                                                   value={editedProfile.company.industry}
                                                                   onChange={(e) => handleCompanyFieldChange("industry", e.target.value)}
                                                                   className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                                                               /> */}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                        <select
                            value={editedProfile?.company?.size}
                            onChange={e => handleCompanyFieldChange("size", e.target.value)}
                            className="w-full p-2 border rounded-lg">
                            <option value="">Select Size</option>
                            {companySizes.map(size => (
                                <option key={size.value} value={size.value}>
                                    {size.label}
                                </option>
                            ))}
                        </select>
                        {validationErrors.companySize && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.companySize}</p>
                        )}
                        {/* <input
                            type="text"
                            value={editedProfile.company.size}
                            onChange={e => handleCompanyFieldChange("size", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        /> */}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Founded</label>
                        <input
                            type="text"
                            value={editedProfile?.company?.founded}
                            onChange={e => handleCompanyFieldChange("founded", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.founded && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.founded}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                        <input
                            type="url"
                            value={editedProfile?.company?.website}
                            onChange={e => handleCompanyFieldChange("website", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.website && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.website}</p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                        <textarea
                            value={editedProfile?.company?.description}
                            onChange={e => handleCompanyFieldChange("description", e.target.value)}
                            className="w-full p-2 border rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                        {validationErrors.description && (
                            <p className="text-red-500 text-xs mt-1">{validationErrors.description}</p>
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
                <div className="space-y-2 text-sm">
                    <h3 className="font-medium text-gray-900">{profileData.personal.company.name}</h3>
                    <p className="text-gray-600">{profileData.personal.company.description}</p>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Industry:</span>
                        <span className="font-medium">
                            {" "}
                            <span className="font-medium">
                                {" "}
                                {getLabelById(industries, profileData.personal.company.industry)}
                            </span>
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Size:</span>
                        <span className="font-medium">
                            {" "}
                            {getLabelById(companySizes, profileData.personal.company.size)}
                        </span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-500">Founded:</span>
                        <span className="font-medium">{profileData.personal.company.founded}</span>
                    </div>
                </div>
            )}
        </Card>
    );
};
export default CompanyClientComponent;
