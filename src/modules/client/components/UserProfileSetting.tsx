import React, { useState, useEffect } from "react";
import { Link as LinkIcon, X, Camera, SquareCheckBig, CircleAlert } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import { useSelector } from "react-redux";
import { UserProfileFormData } from "../../user/models";
import { UpdateUserProfile, uploadUserImage, useAppDispatch } from "../../../redux";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Spinner from "../../shared/components/Spinner";

export default function UserProfileSetting() {
    const isLoading = useSelector(selectLoaderValue);

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const { user, token } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const [formData, setFormData] = useState<UserProfileFormData>({
        firstName: user?.firstName,
        lastName: user?.lastName,
        title: user?.title || "",
        email: user?.email,
        phone: user?.phone || "",
        bio: user?.bio || "",
        photo: user?.photo?.path || "",
        cover: user?.cover?.path || "",
        socialLinks: user?.socialLinks || [""],
    });

    const validate = (formData: any) => {
        const newErrors: { [key: string]: string } = {};
        const { name, title, email, bio, phone, socialLinks, photo, firstName, lastName, cover } = formData;
        // if (!cover.trim()) newErrors.cover = "Cover is required";
        // if (!photo.trim()) newErrors.photo = "Photo is required";
        if (!firstName.trim()) newErrors.firstName = "First name is required";
        if (!lastName.trim()) newErrors.lastName = "Last name is required";
        if (!title.trim()) newErrors.title = "Title is required";
        if (!email.trim()) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Invalid email format";

        if (!bio.trim()) newErrors.bio = "Bio is required";

        // ✅ Phone validation (required + format)
        if (!phone.trim()) {
            newErrors.phone = "Phone number is required";
        }

        // const validSocialLinks = socialLinks.filter(link => link.trim() !== "");
        // if (validSocialLinks.length === 0) {
        //     newErrors.socialLinks = "At least one social link is required";
        // }

        return newErrors;
    };
    const handlePhotoUpload = async e => {
        const file = e.target.files?.[0];
        const { payload } = await dispatch(uploadUserImage({ file }));
        if (file) {
            const updateImageDataInBackground = {
                ...user,
                photo: {
                    id: payload?.file?.id,
                    path: payload?.file?.path,
                },
            };

            await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
            const updatedFormData = {
                ...formData,
                photo: payload?.file?.path,
            };
            setFormData(updatedFormData);
            // setErrors(prevErrors => {
            //     const newErrors = { ...prevErrors };
            //     delete newErrors.photo;
            //     return newErrors;
            // });
        }
    };

    const handleInputChange = (field: string, value: string | number) => {
        const updatedFormData = {
            ...formData,
            [field]: value,
        };

        setFormData(updatedFormData);
        // setErrors(validate(updatedFormData));
    };

    const handleSave = async () => {
        const validationErrors = validate(formData);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) {
            console.log("❌ Validation failed:", validationErrors);
            return;
        } else {
            const payload = {
                email: formData.email,
                firstName: formData?.firstName,
                lastName: formData?.lastName,
                bio: formData.bio,
                title: formData?.title,
                phone: formData?.phone,
                socialLinks: formData.socialLinks,
                role: {
                    id: user.role?.id,
                },
                status: {
                    id: user.status?.id,
                },
            };
            dispatch(UpdateUserProfile({ id: user.id, data: payload }));
        }
    };
    const handleCoverPhotoUpload = async e => {
        const file = e.target.files?.[0];
        const { payload } = await dispatch(uploadUserImage({ file }));
        if (file) {
            const updateImageDataInBackground = {
                ...user,
                cover: {
                    id: payload?.file?.id,
                    path: payload?.file?.path,
                },
            };

            await dispatch(UpdateUserProfile({ id: user.id, data: updateImageDataInBackground }));
            const updatedFormData = {
                ...formData,
                cover: payload?.file?.path,
            };
            setFormData(updatedFormData);
            // setErrors(prevErrors => {
            //     const newErrors = { ...prevErrors };
            //     delete newErrors.cover;
            //     return newErrors;
            // });
        }
    };
    return (
        <div>
            {isLoading && (
                <div className="absolute top-[50%] left-[50%]">
                    <Spinner color="gray" />
                </div>
            )}
            <div className={`${isLoading ? "opacity-25" : "opacity-100"}`}>
                <Card color={undefined} className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>

                    {/* Profile Photo */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-2">Profile Photo</label>
                        <div className="flex items-center gap-6">
                            <div className="relative">
                                <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-100">
                                    <img src={formData.photo} alt="Profile" className="w-full h-full object-cover" />
                                </div>
                                <label className="absolute bottom-0 right-0 p-1.5 bg-blue-600 rounded-full text-white cursor-pointer hover:bg-blue-700">
                                    <Camera className="w-4 h-4" />
                                    <input
                                        type="file"
                                        className="hidden"
                                        accept="image/*"
                                        onChange={handlePhotoUpload}
                                    />
                                </label>
                                {/* {errors.photo && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.photo}
                                    </div>
                                )} */}
                            </div>
                            <div className="text-sm text-gray-600">
                                <p>Recommended: Square image, at least 400x400px</p>
                                <p>Maximum size: 2MB</p>
                                {/* {errors.photo && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.photo}
                                    </div>
                                )} */}
                            </div>
                        </div>
                    </div>

                    {/* Basic Information */}
                    <div className="space-y-4">
                        <div className="w-full my-2">
                            <label className="block text-sm font-medium mb-1">Cover Photo</label>
                            <div
                                className="w-full bg-gray-200 h-40 relative rounded-md overflow-hidden"
                                style={{
                                    backgroundImage: `url(${formData.cover})`,
                                    backgroundSize: "cover",
                                    backgroundPosition: "center",
                                }}>
                                <label
                                    htmlFor="cover-image-upload"
                                    className="absolute inset-0 z-10 cursor-pointer"
                                    style={{ pointerEvents: "auto" }}
                                    onClick={e => e.stopPropagation()}>
                                    <input
                                        id="cover-image-upload"
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleCoverPhotoUpload}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center transition-opacity">
                                        <div className="p-2 rounded-full bg-blue-600 absolute right-2 bottom-2">
                                            <Camera className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                </label>
                            </div>
                            {/* {errors.cover && (
                                <div className="flex items-center text-red-600 text-sm mt-1">
                                    <CircleAlert className="w-4 h-4 mr-1" />
                                    {errors.cover}
                                </div>
                            )} */}
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">First Name*</label>
                                <input
                                    type="text"
                                    value={formData.firstName}
                                    onChange={e => handleInputChange("firstName", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                />
                                {errors.firstName && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.firstName}
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1">Last Name*</label>
                                <input
                                    type="text"
                                    value={formData.lastName}
                                    onChange={e => handleInputChange("lastName", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                />
                                {errors.lastName && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.lastName}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Email*</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    onChange={e => handleInputChange("email", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                />
                                {errors.email && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.email}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Phone*</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={e => handleInputChange("phone", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                />
                                {errors.phone && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.phone}
                                    </div>
                                )}
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Professional Title*</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => handleInputChange("title", e.target.value)}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.title && (
                                <div className="flex items-center text-red-600 text-sm mt-1">
                                    <CircleAlert className="w-4 h-4 mr-1" />
                                    {errors.title}
                                </div>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Bio*</label>
                            <textarea
                                value={formData.bio}
                                onChange={e => handleInputChange("bio", e.target.value)}
                                rows={4}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.bio && (
                                <div className="flex items-center text-red-600 text-sm mt-1">
                                    <CircleAlert className="w-4 h-4 mr-1" />
                                    {errors.bio}
                                </div>
                            )}
                        </div>
                        {/* Social Links */}
                        <div>
                            <label className="block text-sm font-medium mb-2">Social Links</label>
                            <div className="space-y-2">
                                {formData.socialLinks.map((url, index) => (
                                    <div key={index} className="flex gap-2">
                                        <input
                                            type="url"
                                            value={url}
                                            onChange={e => {
                                                const updatedLinks = [...formData.socialLinks];
                                                updatedLinks[index] = e.target.value;
                                                const updatedFormData = {
                                                    ...formData,
                                                    socialLinks: updatedLinks,
                                                };

                                                setFormData(updatedFormData);
                                                // setErrors(validate(updatedFormData));
                                            }}
                                            placeholder={`Social Link #${index + 1}`}
                                            className="flex-1 p-2 border rounded-lg"
                                        />
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => {
                                                const updatedLinks = formData.socialLinks.filter((_, i) => i !== index);
                                                const updatedFormData = {
                                                    ...formData,
                                                    socialLinks: updatedLinks,
                                                };

                                                setFormData(updatedFormData);
                                                // setErrors(validate(updatedFormData));
                                            }}>
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                ))}
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={() => {
                                        const updatedFormData = {
                                            ...formData,
                                            socialLinks: [...formData.socialLinks, ""],
                                        };

                                        setFormData(updatedFormData);
                                        // setErrors(validate(updatedFormData));
                                    }}>
                                    Add Social Link
                                </Button>

                                {/* {errors.socialLinks && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.socialLinks}
                                    </div>
                                )} */}
                                {/* <Button
                                variant="outline"
                                className="w-full"
                                onClick={() => {
                                    setFormData(prev => ({
                                        ...prev,
                                        socialLinks: {
                                            ...prev.socialLinks,
                                            [`platform${Date.now()}`]: "",
                                        },
                                    }));
                                }}>
                                Add Social Link
                            </Button> */}
                            </div>
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end mt-4">
                    <button
                        className={"px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"}
                        onClick={handleSave}>
                        <SquareCheckBig className="h-5" />
                        <span className="pl-2">Save Changes</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
