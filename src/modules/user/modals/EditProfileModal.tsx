import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { X } from "lucide-react";
import { useSelector } from "react-redux";
import { UpdateUserProfile, useAppDispatch } from "../../../redux";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Spinner from "../../shared/components/Spinner";
import { RoleEnum } from "../../shared/model";
interface EditProfileModalProps {
    isOpen: boolean;
    onClose: () => void;
    profileData: any;
    setProfileData: any;
}

const EditProfileModal: React.FC<EditProfileModalProps> = ({ isOpen, onClose, profileData, setProfileData }) => {
    const [formData, setFormData] = useState({
        name: profileData?.name || "",
        title: profileData?.title || "",
        email: profileData?.email || "",
        phone: profileData?.phone || "",
        bio: profileData?.bio || "",
        hourlyRate: profileData?.hourlyRate?.toString() || "",
    });
    const isLoading = useSelector(selectLoaderValue);
    const { user } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const getInitialType = () => {
        const validTypes = [RoleEnum.professional, RoleEnum.internationl_professional];
        return validTypes.includes(Number(user?.role?.id)) ? Number(user?.role?.id) : RoleEnum.professional;
    };

    const [professionalType, setProfessionalType] = useState<number>(getInitialType());

    // 2. Ensure always valid value
    useEffect(() => {
        const validTypes = [RoleEnum.professional, RoleEnum.internationl_professional];
        if (!validTypes.includes(professionalType)) {
            setProfessionalType(RoleEnum.professional);
        }
    }, [professionalType]);
    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        const { name, title, email, phone, bio, hourlyRate } = formData;

        if (!name.trim()) newErrors.name = "Name is required";
        if (!title.trim()) newErrors.title = "Title is required";
        if (!email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email format";

        if (!phone.trim()) newErrors.phone = "Phone is required";
        if (!bio.trim()) newErrors.bio = "Bio is required";
        if (!hourlyRate.trim()) {
            newErrors.hourlyRate = "Hourly rate is required";
        } else if (isNaN(Number(hourlyRate)) || Number(hourlyRate) <= 0) {
            newErrors.hourlyRate = "Hourly rate must be a positive number";
        }
        return newErrors;
    };
    const handleProfessionalTypeChange = (typeId: number) => {
        setProfessionalType(typeId);
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

        // Optional: live validation
        setErrors(prevErrors => ({ ...prevErrors, [name]: "" }));
    };
    const handleSave = async () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        // ✅ No need to check errors here again
        const [firstName, ...rest] = formData.name.split(" ");
        const lastName = rest.join(" ");

        const payload = {
            email: formData.email,
            firstName: firstName || user.firstName,
            lastName: lastName || user.lastName,
            bio: formData.bio,
            hourlyRate: Number(formData.hourlyRate),
            title: formData.title,
            phone: formData.phone,
            socialLinks: user?.socialLinks || [""],
            photo: {
                id: user?.photo?.id || "",
            },
            role: {
                id: professionalType, // Use the selected professional type
            },
            status: {
                id: user.status?.id,
            },
        };
        const updatedPersonalData = {
            email: formData.email,
            name: firstName + " " + lastName,
            title: formData.title,
            bio: formData.bio,
            hourlyRate: Number(formData.hourlyRate),
            phone: formData.phone,
        };
        setProfileData(prev => ({
            ...prev,
            personal: {
                ...prev.personal,
                ...updatedPersonalData,
            },
        }));

        await dispatch(UpdateUserProfile({ id: user.id, data: payload }));
        onClose();
    };
    console.log(user);

    return (
        <Dialog open={isOpen} onClose={onClose} className="fixed z-50 inset-0 overflow-y-auto">
            <div className="flex items-center justify-center min-h-screen p-4 bg-black bg-opacity-30">
                <Dialog.Panel className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <Dialog.Title className="text-lg font-semibold">Edit Personal Information</Dialog.Title>
                        <button
                            onClick={() => {
                                if (!isLoading) {
                                    onClose();
                                }
                            }}
                            className="text-gray-500 hover:text-black">
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-4">
                        {[
                            { name: "name", label: "Name", type: "text" },
                            { name: "title", label: "Title", type: "text" },
                            { name: "email", label: "Email", type: "email" },
                            { name: "phone", label: "Phone", type: "text" },
                            { name: "hourlyRate", label: "Hourly Rate", type: "text" },
                        ].map(field => (
                            <div key={field.name}>
                                <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                                <input
                                    disabled={field.name === "email"} // Disable email field
                                    name={field.name}
                                    type={field.type}
                                    value={formData[field.name as keyof typeof formData]}
                                    onChange={handleChange}
                                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                />
                                {errors[field.name] && (
                                    <p className="text-sm text-red-600 mt-1">{errors[field.name]}</p>
                                )}
                            </div>
                        ))}
                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Professional Type</label>
                            <div className="flex gap-6">
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        className="form-radio h-4 w-4 text-blue-600"
                                        checked={professionalType === RoleEnum.professional}
                                        onChange={() => handleProfessionalTypeChange(RoleEnum.professional)}
                                    />
                                    <span className="ml-2">National Professional</span>
                                </label>
                                <label className="inline-flex items-center">
                                    <input
                                        type="radio"
                                        className="form-radio h-4 w-4 text-blue-600"
                                        checked={professionalType === RoleEnum.internationl_professional} // Fixed typo
                                        onChange={() =>
                                            handleProfessionalTypeChange(RoleEnum.internationl_professional)
                                        }
                                    />
                                    <span className="ml-2">International Professional</span>
                                </label>
                            </div>
                        </div>
                        {/* Bio */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Bio</label>
                            <textarea
                                name="bio"
                                value={formData.bio}
                                onChange={handleChange}
                                placeholder="Write a short bio"
                                rows={3}
                                className="w-full border rounded-md p-2"
                            />
                            {errors.bio && <p className="text-sm text-red-600 mt-1">{errors.bio}</p>}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-end mt-6 gap-3">
                        <button
                            onClick={() => {
                                if (!isLoading) {
                                    onClose();
                                }
                            }}
                            className="px-4 py-2 border rounded-md">
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-800 flex">
                            {isLoading ? (
                                <>
                                    <Spinner size={5} />
                                    Loading
                                </>
                            ) : (
                                "Save Changes"
                            )}
                        </button>
                    </div>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
};

export default EditProfileModal;
