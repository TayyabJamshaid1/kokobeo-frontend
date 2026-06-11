import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

interface CategoryType {
    id: string;
}

interface CategoryData {
    id?: string;
    name: string;
    type: CategoryType;
    description: string;
    requirements: string[];
    isRequireVerification?: boolean;
    isEmergency?: boolean;
    createdAt?: string;
    updatedAt?: string;
}

interface Props {
    open: boolean;
    onClose: () => void;
    onSave: (data: CategoryData) => void;
    initialData?: CategoryData | null;
}

const emptyCategory = (): CategoryData => ({
    name: "",
    type: { id: "1" }, // Default to Local
    description: "",
    requirements: [],
    isRequireVerification: false,
    isEmergency: false,
});

const CategoryModal: React.FC<Props> = ({ open, onClose, onSave, initialData }) => {
    const [category, setCategory] = useState<CategoryData>(emptyCategory());
    const [requirementInput, setRequirementInput] = useState<string>("");
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (initialData) {
            setCategory(initialData);
        } else {
            setCategory(emptyCategory());
        }
        setRequirementInput("");
        setErrors({});
    }, [open, initialData]);

    const handleChange = (field: keyof CategoryData, value: any) => {
        setCategory(prev => ({
            ...prev,
            [field]: value,
        }));
        validate();
    };

    const handleSettingChange = (field: "isRequireVerification" | "isEmergency", value: boolean) => {
        setCategory(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const handleAddRequirement = () => {
        const input = requirementInput.trim();
        if (!input) return;
        setCategory(prev => ({
            ...prev,
            requirements: [...prev.requirements, input],
        }));
        setRequirementInput("");
        validate();
    };

    const handleRemoveRequirement = (index: number) => {
        setCategory(prev => {
            const updated = [...prev.requirements];
            updated.splice(index, 1);
            return { ...prev, requirements: updated };
        });
    };

    const validate = (): boolean => {
        const errs: { [key: string]: string } = {};
        if (!category.name.trim()) errs.name = "Category name is required";
        if (!category.type?.id) errs.type = "Category type is required";
        if (!category.description.trim()) errs.description = "Description is required";
        if (!category.requirements.length) errs.requirements = "At least two requirement is required";

        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        onSave(category);
        onClose();
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 overflow-auto">
            <div className="bg-white p-6 rounded-lg w-full max-w-xl shadow-lg relative max-h-[80vh] overflow-y-auto">
                <button className="absolute top-3 right-3" onClick={onClose}>
                    <X className="w-5 h-5" />
                </button>

                <h2 className="text-xl font-semibold mb-4">Category</h2>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium">Category Name</label>
                        <input
                            type="text"
                            value={category.name}
                            onChange={e => handleChange("name", e.target.value)}
                            className="w-full mt-1 border rounded px-3 py-2"
                        />
                        {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Category Type</label>
                        <select
                            value={category.type?.id}
                            onChange={e => handleChange("type", { id: e.target.value })}
                            className="w-full mt-1 border rounded px-3 py-2">
                            <option value="1">Local</option>
                            <option value="2">International</option>
                        </select>
                        {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Description</label>
                        <input
                            type="text"
                            value={category.description}
                            onChange={e => handleChange("description", e.target.value)}
                            className="w-full mt-1 border rounded px-3 py-2"
                        />
                        {errors.description && <p className="text-red-500 text-sm">{errors.description}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">Requirements</label>
                        <div className="space-y-1 mt-1">
                            {category.requirements.map((req, idx) => (
                                <div
                                    key={idx}
                                    className="flex items-center justify-between bg-gray-100 px-2 py-1 rounded">
                                    <span>{req}</span>
                                    <X
                                        className="h-4 w-4 cursor-pointer"
                                        onClick={() => handleRemoveRequirement(idx)}
                                    />
                                </div>
                            ))}
                        </div>

                        <div className="flex gap-2 mt-2">
                            <input
                                type="text"
                                placeholder="Add new requirement"
                                value={requirementInput}
                                onChange={e => setRequirementInput(e.target.value)}
                                className="w-full border rounded px-3 py-2"
                            />
                            <button
                                type="button"
                                onClick={handleAddRequirement}
                                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                                Add
                            </button>
                        </div>
                        {errors.requirements && <p className="text-red-500 text-sm mt-1">{errors.requirements}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Settings</label>
                        <div className="flex items-center gap-6">
                            <label className="inline-flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={category.isRequireVerification || false}
                                    onChange={e => handleSettingChange("isRequireVerification", e.target.checked)}
                                    className="form-checkbox"
                                />
                                Require Verification
                            </label>

                            <label className="inline-flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    checked={category.isEmergency || false}
                                    onChange={e => handleSettingChange("isEmergency", e.target.checked)}
                                    className="form-checkbox"
                                />
                                Emergency Service Available
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100">
                            Cancel
                        </button>
                        <button
                            type="button"
                            onClick={handleSubmit}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                            Save
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CategoryModal;
