import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

const emptyCategory = (): any => ({
    name: "",
    type: { id: "1" }, // Default to Local
    description: "",
    requirements: [],
    isRequireVerification: false,
    isEmergency: false,
});
import { ReactComponent as CloseIcon } from "./../../../assets/icons/close.svg";
import { CategoryData } from "../models";
const CategoryActionComponent = ({ open, onClose, onSave, initialData }: any) => {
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
console.log(errors);

    const handleSubmit = (e: any) => {
        e.preventDefault();
        if (!validate()) return;
        onSave(category);
        onClose();
    };

    if (!open) return null;

    return (
        <div className="fixed w-full inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 overflow-auto">
            <div className="bg-white rounded-lg w-full max-w-xl shadow-lg relative max-h-[80vh] overflow-y-auto">
                {/* style="text-align: left;" */}
                <div className="p-6 border-b bg-white">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-semibold">Edit Category</h2>
                        <button className="p-2 hover:bg-gray-100 rounded-full" onClick={onClose}>
                            <CloseIcon className="h-5 w-5" />
                        </button>
                    </div>
                </div>
                <form className="p-6 space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category Name</label>
                            <input
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 mt-1"
                                placeholder="Enter category name"
                                type="text"
                                value={category.name}
                                onChange={e => handleChange("name", e.target.value)}
                            />
                            {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Type</label>
                            <select
                                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={category.type?.id}
                                onChange={e => handleChange("type", { id: e.target.value })}>
                                <option value="1">Local</option>
                                <option value="2">International</option>
                            </select>
                            {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Description</label>
                            <textarea
                                placeholder="Enter category description"
                                rows={3}
                                className="mt-1 w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                                value={category.description}
                                onChange={e => handleChange("description", e.target.value)}>
                                Professional plumbing and pipe-related services
                            </textarea>
                            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                        </div>
                    </div>
                    {/* <div className="space-y-4">
                    <h3 className="font-medium">Subcategories</h3>
                    <div className="flex gap-2">
                        <input className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 " placeholder="Add subcategory" type="text" value="" />
                        <button className="
                                    inline-flex items-center justify-center rounded-md text-sm font-medium
                                    transition-colors focus-visible:outline-none focus-visible:ring-2
                                    focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                    border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                    h-10 px-4 py-2"
                            type="button">
                            Add
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-blue-100 text-blue-700 flex items-center gap-1">
                            Emergency Plumbing
                            <button type="button" className="ml-1 hover:bg-blue-200 rounded-full p-0.5">
                                <CloseIcon />
                            </button>
                        </div>
                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-blue-100 text-blue-700 flex items-center gap-1">
                            Pipe Installation
                            <button type="button" className="ml-1 hover:bg-blue-200 rounded-full p-0.5">
                                <CloseIcon />
                            </button>
                        </div>
                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-blue-100 text-blue-700 flex items-center gap-1">
                            Drain Cleaning
                            <button type="button" className="ml-1 hover:bg-blue-200 rounded-full p-0.5">
                                <CloseIcon />
                            </button>
                        </div>
                        <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-blue-100 text-blue-700 flex items-center gap-1">
                            Water Heater Services
                            <button type="button" className="ml-1 hover:bg-blue-200 rounded-full p-0.5">
                                <CloseIcon />
                            </button>
                        </div>
                    </div>
                </div> */}
                    <div className="space-y-4">
                        <h3 className="font-medium">Requirements</h3>
                        <div className="flex gap-2">
                            <input value={requirementInput}
                                onChange={e => setRequirementInput(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 " placeholder="Add requirement" type="text" />
                            <button onClick={handleAddRequirement} className="
                                        inline-flex items-center justify-center rounded-md text-sm font-medium
                                        transition-colors focus-visible:outline-none focus-visible:ring-2
                                        focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                        border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                                        h-10 px-4 py-2
                                    " type="button">
                                Add
                            </button>
                            
                        </div>
                         {errors.requirements && <p className="text-red-500 text-sm">{errors.requirements}</p>}
                        <div className="flex flex-wrap gap-2">
                            {category.requirements.map((req, idx) => (
                                <div key={idx} className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors bg-blue-100 text-blue-800 hover:bg-blue-200 bg-gray-100 text-gray-700 flex items-center gap-1">
                                    {req}
                                    <button onClick={() => handleRemoveRequirement(idx)} type="button" className="ml-1 hover:bg-gray-200 rounded-full p-0.5">
                                        <CloseIcon />
                                    </button>
                                </div>
                            ))}
                        </div>
                         
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-medium">Settings</h3>
                        <div className="flex flex-col gap-4">
                            <label className="flex items-center gap-2">
                                <input
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    type="checkbox"
                                    checked={category.isRequireVerification || false}
                                    onChange={e => handleSettingChange("isRequireVerification", e.target.checked)}
                                />
                                <span>Require Verification</span>
                            </label>
                            <label className="flex items-center gap-2">
                                <input
                                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    type="checkbox"
                                    checked={category.isEmergency || false}
                                    onChange={e => handleSettingChange("isEmergency", e.target.checked)}
                                />
                                <span>Emergency Service Available</span>
                            </label>
                        </div>
                    </div>
                    <div className="flex justify-end gap-3">
                        <button
                            className="
                        inline-flex items-center justify-center rounded-md text-sm font-medium
                        transition-colors focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                        border border-gray-200 bg-white text-gray-700 hover:bg-gray-50
                        h-10 px-4 py-2
                    "
                            type="button"
                            onClick={onClose}>
                            Cancel
                        </button>
                        <button
                            className="
                            inline-flex items-center justify-center rounded-md text-sm font-medium
                            transition-colors focus-visible:outline-none focus-visible:ring-2
                            focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                            bg-blue-600 text-white hover:bg-blue-700
                            h-10 px-4 py-2
                        "
                            type="submit">
                            Save Changes
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CategoryActionComponent;
