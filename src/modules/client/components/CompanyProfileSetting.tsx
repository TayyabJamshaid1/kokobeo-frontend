import React, { useEffect, useState } from "react";
import { SquareCheckBig, CircleAlert } from "lucide-react";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";
import { companySizes, countryOptions, industries, legalStatusOptions } from "./../../shared";
import { CompanyFormData } from "../../user/models";
import { useSelector } from "react-redux";
import {
    createUserCompany,
    getUserCompanies,
    updateUserCompanies,
    useAppDispatch,
    validateVATNumber,
} from "../../../redux";
import { selectLoaderValue, showLoader } from "../../../redux/Slices/loadingSlice";
import Spinner from "../../shared/components/Spinner";
import { RoleEnum } from "../../shared/model";

export default function CompanyProfileSetting() {
    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const isLoading = useSelector(selectLoaderValue);
    const { company } = useSelector((state: any) => state.client);
    const { user } = useSelector((state: any) => state.auth);
    const [formData, setFormData] = useState<CompanyFormData>({
        name: "",
        tradingName: "",
        industry: "",
        size: "",
        description: "",
        foundedYear: "",
        phone: "",
        registrationNumber: "",
        vatNumber: "",
        taxId: "",
        legalStatus: "",
        address: {
            street: "",
            city: "",
            state: "",
            postalCode: "",
            country: "",
        },
        email: "",
        website: "",
        minHourly: "",
        maxHourly: "",
    });
    // Check if user role is 4 (needs hourly rates)
    const isRole4 =
        Number(user?.role?.id) === RoleEnum.professional ||
        Number(user?.role?.id) === RoleEnum.internationl_professional;
    // Map company data to formData when company data is available
    useEffect(() => {
        if (company) {
            setFormData({
                name: company.name || "",
                tradingName: company.trading || "",
                industry: company.industry?.id || "", // companySize, legalStatus, etc. are objects with id
                size: company.companySize?.id || "", // Assuming "id" refers to the selected option
                description: company.description || "",
                foundedYear: company.year || "",
                phone: company.phone || "",
                registrationNumber: company.registrationNumber || "",
                vatNumber: company.vatNumber || "",
                taxId: company.taxId || "",
                legalStatus: company.legalStatus?.id || "",
                address: {
                    street: company.address || "",
                    city: company.city || "",
                    state: company.state || "",
                    postalCode: company.postalCode || "",
                    country: company.country || "",
                },
                email: company.email || "",
                website: company.website || "",
                minHourly: company.minHourly || "",
                maxHourly: company.maxHourly || "",
            });
        }
    }, [company]);

    const handleInputChange = (field: string, value: string | object) => {
        const updatedFormData = {
            ...formData,
            [field]: value,
        };

        setFormData(updatedFormData);
        // setErrors(validate(updatedFormData)); // Re-run validation on change
    };

    const validate = (formData: any) => {
        const newErrors: { [key: string]: string } = {};

        if (!formData.name.trim()) newErrors.name = "Company name is required.";
        if (!formData.description) newErrors.description = "Description is required.";
        if (!formData.industry) newErrors.industry = "Industry is required.";
        if (!formData.size) newErrors.size = "Company size is required.";

        const foundedYearNumber = parseInt(formData.foundedYear, 10);
        const foundedYearStr = String(formData.foundedYear).trim(); // Convert to string first

        if (
            !foundedYearStr ||
            isNaN(Number(foundedYearStr)) ||
            Number(foundedYearStr) < 1900 ||
            Number(foundedYearStr) > new Date().getFullYear()
        ) {
            newErrors.foundedYear = "Founded year must be a valid year between 1900 and the current year.";
        }
        if (isRole4) {
            if (!formData.registrationNumber.trim()) newErrors.registrationNumber = "Registration number is required.";
            if (!formData.vatNumber.trim()) newErrors.vatNumber = "VAT number is required.";
            if (!formData.taxId.trim()) newErrors.taxId = "Tax ID is required.";
            if (!formData.legalStatus) newErrors.legalStatus = "Legal status is required.";
            if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
            if (!formData.email.trim()) newErrors.email = "Email is required.";
            // if (!formData.website.trim()) newErrors.website = "Website URL is required.";

            if (!formData.address.street.trim()) newErrors.street = "Street address is required.";
            if (!formData.address.city.trim()) newErrors.city = "City is required.";
            if (!formData.address.state.trim()) newErrors.state = "State/Province is required.";
            if (!formData.address.postalCode.trim()) newErrors.postalCode = "Postal code is required.";
            if (!formData.address.country.trim()) newErrors.country = "Country is required.";
            if (!formData.vatNumber.trim()) newErrors.vatNumber = "VAT number is required.";

            if (!formData.minHourly) {
                newErrors.minHourly = "Minimum hourly rate is required.";
            } else if (isNaN(Number(formData.minHourly)) || Number(formData.minHourly) < 0) {
                newErrors.minHourly = "Minimum hourly rate must be a positive number.";
            }

            if (!formData.maxHourly) {
                newErrors.maxHourly = "Maximum hourly rate is required.";
            } else if (isNaN(Number(formData.maxHourly)) || Number(formData.maxHourly) < 0) {
                newErrors.maxHourly = "Maximum hourly rate must be a positive number.";
            }

            // Validate that max is greater than min if both exist
            if (formData.minHourly && formData.maxHourly && Number(formData.maxHourly) < Number(formData.minHourly)) {
                newErrors.maxHourly = "Maximum hourly rate must be greater than minimum rate.";
            }
        }
        return newErrors;
    };

    useEffect(() => {
        getCompanyData();
    }, []);

    const getCompanyData = async () => {
        if (company == null) {
            await dispatch(getUserCompanies({ id: user.id }));
        }
    };
    const handleSave = async () => {
        const validationErrors = validate(formData);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            console.log("❌ Validation failed:", validationErrors);
            return;
        }

        // Check if VAT number is new or changed (only if company exists)
        const shouldValidateVAT = !company || (company && company.vatNumber !== formData.vatNumber);

        try {
            let isVatValid = false;

            if (shouldValidateVAT && formData.vatNumber) {
                dispatch(showLoader());
                // Validate VAT number if it's new or changed
                const vatValidationResponse = await dispatch(validateVATNumber(formData.vatNumber)).unwrap();
                isVatValid = vatValidationResponse.valid;
            } else if (company) {
                // Use existing VAT validation status if not changed
                isVatValid = company.isVatValid || false;
            }

            const payload = {
                isVatValid,
                legalStatus: formData.legalStatus.length === 0 ? { id: 1 } : { id: Number(formData.legalStatus) },
                industry: { id: Number(formData.industry) },
                userId: { id: user?.id },
                companySize: { id: Number(formData.size) },
                postalCode: formData.address.postalCode,
                state: formData.address.state,
                city: formData.address.city,
                address: formData.address.street,
                phone: formData.phone,
                email: formData.email,
                country: formData.address.country,
                website: formData.website,
                taxId: formData.taxId,
                vatNumber: formData.vatNumber,
                registrationNumber: formData.registrationNumber,
                year: parseInt(formData.foundedYear, 10),
                description: formData.description,
                trading: formData.tradingName,
                name: formData.name,
                ...(isRole4 && {
                    minHourly: Number(formData.minHourly),
                    maxHourly: Number(formData.maxHourly),
                }),
            };

            if (!company) {
                await dispatch(createUserCompany({ data: payload }));
            } else {
                await dispatch(updateUserCompanies({ id: company?.id, data: payload }));
            }
        } catch (error) {
            console.error("Error saving company data:", error);
            // Handle error (maybe show a notification to the user)
        }
    };

    return (
        <>
            {isLoading && (
                <div className="fixed left-[50%] top-[40%] z-[1000px]">
                    <Spinner color="green" />
                </div>
            )}
            <div className={`space-y-6 ${isLoading ? "opacity-25" : "opacity-100"}`}>
                {/* Basic Company Information */}
                <Card color={undefined} className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Company Information</h2>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Company Name*</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={e => handleInputChange("name", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="Enter company name"
                                />
                                {errors.name && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.name}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Trading Name (if different)</label>
                                <input
                                    type="text"
                                    value={formData.tradingName}
                                    onChange={e => handleInputChange("tradingName", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="Enter trading name"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Company Description*</label>
                            <textarea
                                value={formData.description}
                                onChange={e => handleInputChange("description", e.target.value)}
                                rows={4}
                                className="w-full p-2 border rounded-lg"
                                placeholder="Describe your company's mission, values, and expertise..."
                            />
                            {errors.description && (
                                <div className="flex items-center text-red-600 text-sm mt-1">
                                    <CircleAlert className="w-4 h-4 mr-1" />
                                    {errors.description}
                                </div>
                            )}
                        </div>
                        {isRole4 && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Minimum Hourly Rate*</label>
                                    <input
                                        type="number"
                                        value={formData.minHourly}
                                        onChange={e => handleInputChange("minHourly", e.target.value)}
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter minimum hourly rate"
                                        min="0"
                                        step="0.01"
                                    />
                                    {errors.minHourly && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.minHourly}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Maximum Hourly Rate*</label>
                                    <input
                                        type="number"
                                        value={formData.maxHourly}
                                        onChange={e => handleInputChange("maxHourly", e.target.value)}
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter maximum hourly rate"
                                        min="0"
                                        step="0.01"
                                    />
                                    {errors.maxHourly && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.maxHourly}
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Industry*</label>
                                <select
                                    value={formData.industry}
                                    onChange={e => handleInputChange("industry", e.target.value)}
                                    className="w-full p-2 border rounded-lg">
                                    <option value="">Select Industry</option>
                                    {industries.map(industry => (
                                        <option key={industry.value} value={industry.value}>
                                            {industry.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.industry && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.industry}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Company Size*</label>
                                <select
                                    value={formData.size}
                                    onChange={e => handleInputChange("size", e.target.value)}
                                    className="w-full p-2 border rounded-lg">
                                    <option value="">Select Size</option>
                                    {companySizes.map(size => (
                                        <option key={size.value} value={size.value}>
                                            {size.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.size && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.size}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Founded Year*</label>
                                <input
                                    type="number"
                                    value={formData.foundedYear}
                                    onChange={e => handleInputChange("foundedYear", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="YYYY"
                                    min="1900"
                                    max={new Date().getFullYear()}
                                />
                                {errors.foundedYear && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.foundedYear}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </Card>
                {/* Registration & Legal Information */}
                <Card color={undefined} className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Registration & Legal Information</h2>
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Company Registration Number</label>
                                <input
                                    type="text"
                                    value={formData.registrationNumber}
                                    onChange={e => handleInputChange("registrationNumber", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="Enter registration number"
                                />
                                {errors.registrationNumber && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.registrationNumber}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">VAT Number</label>
                                <input
                                    type="text"
                                    value={formData.vatNumber}
                                    onChange={e => handleInputChange("vatNumber", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="Enter VAT number"
                                />
                                {errors.vatNumber && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.vatNumber}
                                    </div>
                                )}
                                {company != null && (company?.isVatValid ? (
                                    <div className="flex items-center text-green-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        Verified Vat Number
                                    </div>
                                ) : (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        Un Verified Vat Number
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Tax ID</label>
                                <input
                                    type="text"
                                    value={formData.taxId}
                                    onChange={e => handleInputChange("taxId", e.target.value)}
                                    className="w-full p-2 border rounded-lg"
                                    placeholder="Enter tax ID"
                                />
                                {errors.taxId && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.taxId}
                                    </div>
                                )}
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">Legal Status</label>
                                <select
                                    value={formData.legalStatus}
                                    onChange={e => handleInputChange("legalStatus", e.target.value)}
                                    className="w-full p-2 border rounded-lg">
                                    <option value="">Select Legal Status</option>
                                    {legalStatusOptions.map(option => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                {errors.legalStatus && (
                                    <div className="flex items-center text-red-600 text-sm mt-1">
                                        <CircleAlert className="w-4 h-4 mr-1" />
                                        {errors.legalStatus}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </Card>
                {/* Contact Information */}
                <Card color={undefined} className="p-6">
                    <h2 className="text-xl font-semibold mb-6">Contact Information</h2>
                    <div className="space-y-6">
                        {/* Business Address */}
                        <div>
                            <h3 className="text-lg font-medium mb-4">Business Address</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Street Address</label>
                                    <input
                                        type="text"
                                        value={formData.address.street}
                                        onChange={e =>
                                            handleInputChange("address", {
                                                ...formData.address,
                                                street: e.target.value,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter street address"
                                    />
                                    {errors.street && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.street}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">City</label>
                                    <input
                                        type="text"
                                        value={formData.address.city}
                                        onChange={e =>
                                            handleInputChange("address", {
                                                ...formData.address,
                                                city: e.target.value,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter city"
                                    />
                                    {errors.city && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.city}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">State/Province</label>
                                    <input
                                        type="text"
                                        value={formData.address.state}
                                        onChange={e =>
                                            handleInputChange("address", {
                                                ...formData.address,
                                                state: e.target.value,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter state/province"
                                    />
                                    {errors.state && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.state}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">Postal Code</label>
                                    <input
                                        type="text"
                                        value={formData.address.postalCode}
                                        onChange={e =>
                                            handleInputChange("address", {
                                                ...formData.address,
                                                postalCode: e.target.value,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter postal code"
                                    />
                                    {errors.postalCode && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.postalCode}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Country</label>
                                    <select
                                        value={formData.address.country}
                                        onChange={e =>
                                            handleInputChange("address", {
                                                ...formData.address,
                                                country: e.target.value,
                                            })
                                        }
                                        className="w-full p-2 border rounded-lg">
                                        {countryOptions.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.country && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.country}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Contact Details */}
                        <div>
                            <h3 className="text-lg font-medium mb-4">Contact Details</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Business Phone</label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={e => handleInputChange("phone", e.target.value)}
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter business phone"
                                    />
                                    {errors.phone && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.phone}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Business Email</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={e => handleInputChange("email", e.target.value)}
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter business email"
                                    />
                                    {errors.email && (
                                        <div className="flex items-center text-red-600 text-sm mt-1">
                                            <CircleAlert className="w-4 h-4 mr-1" />
                                            {errors.email}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Website</label>
                                    <input
                                        type="url"
                                        value={formData.website}
                                        onChange={e => handleInputChange("website", e.target.value)}
                                        className="w-full p-2 border rounded-lg"
                                        placeholder="Enter website URL"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
                {/* Save Changes Button */}
                <div className="flex justify-end mt-4">
                    {company == null ? (
                        <button
                            className={
                                "px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"
                            }
                            onClick={handleSave}>
                            <SquareCheckBig className="h-5" />
                            <span className="pl-2">Save Changes</span>
                        </button>
                    ) : (
                        <button
                            className={
                                "px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"
                            }
                            onClick={handleSave}>
                            <SquareCheckBig className="h-5" />
                            <span className="pl-2">Update Changes</span>
                        </button>
                    )}
                </div>
            </div>
        </>
    );
}
