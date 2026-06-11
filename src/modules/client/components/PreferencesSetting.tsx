import React, { useEffect, useState } from "react";
import { X, SquareCheckBig } from "lucide-react";
import {
    createUserPreferences,
    getAllCurrencies,
    getAllTimezones,
    getUserPreferences,
    updateUserPreferences,
    useAppDispatch,
} from "../../../redux";
import { useSelector } from "react-redux";
import { useTimezoneSelect, allTimezones } from "react-timezone-select";
import Spinner from "../../shared/components/Spinner";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Button from "../../../components/ui/Button";
import Card from "../../../components/ui/card";

const labelStyle = "original";
const timezones = {
    ...allTimezones,
    "Europe/Berlin": "Frankfurt",
};
export default function PreferencesSetting() {
    const isLoading = useSelector(selectLoaderValue);

    // State
    const [formData, setFormData] = useState({
        projectTypes: [],
        expertise: [],
        industries: [],
        budget: {
            minimum: 0,
            maximum: 0,
            currency: "",
        },
        availabilityHours: {
            start: "",
            end: "",
            timezone: "",
        },
    });
    // const { options, parseTimezone } = useTimezoneSelect({ labelStyle, timezones  });

    const { user, token, currencies, timezones } = useSelector((state: any) => state.auth);
    const { userPreferences } = useSelector((state: any) => state.client);

    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    // Validation
    const validate = (formData: any) => {
        const errors: { [key: string]: string } = {};

        if (formData.projectTypes.length === 0 || formData.projectTypes.every((type: string) => type.trim() === "")) {
            errors.projectTypes = "At least one project type is required.";
        }

        if (formData.expertise.length === 0 || formData.expertise.every((skill: string) => skill.trim() === "")) {
            errors.expertise = "At least one expertise is required.";
        }

        if (!formData.budget.minimum || formData.budget.minimum < 0) {
            errors.budgetMinimum = "Minimum budget must be a positive number.";
        }

        if (!formData.budget.maximum || formData.budget.maximum <= formData.budget.minimum) {
            errors.budgetMaximum = "Maximum budget must be greater than minimum.";
        }

        if (!formData.budget.currency) {
            errors.currency = "Currency is required.";
        }

        if (!formData.availabilityHours.start) {
            errors.startTime = "Start time is required.";
        }

        if (!formData.availabilityHours.end) {
            errors.endTime = "End time is required.";
        }

        // Handle submit
        if (!formData.availabilityHours.timezone) {
            errors.timezone = "Timezone is required.";
        }

        return errors;
    };

    useEffect(() => {
        getPreferencesData();
    }, []);

    const getPreferencesData = async () => {
        if (userPreferences == null) {
            await dispatch(getAllCurrencies({ isShowLoader: false }));
            await dispatch(getAllTimezones({ isShowLoader: false }));
            await dispatch(getUserPreferences({ id: user.id }));
        }
    };
    useEffect(() => {
        if (userPreferences) {
            setFormData({
                projectTypes: userPreferences.projectTypes || [],
                expertise: userPreferences.expertise || [],
                industries: [], // If industries are included in your API, update accordingly
                budget: {
                    minimum: userPreferences.minBudget || 0,
                    maximum: userPreferences.maxBudget || 0,
                    currency: userPreferences?.currency?.id || "",
                },
                availabilityHours: {
                    start: userPreferences.startAt
                        ? new Date(userPreferences.startAt).toISOString().substr(11, 5)
                        : "09:00",
                    end: userPreferences.endAt ? new Date(userPreferences.endAt).toISOString().substr(11, 5) : "18:00",
                    timezone: userPreferences?.timezone?.id || "",
                },
            });
        }
    }, [userPreferences]);
    const handleSubmit = () => {
        const validationErrors = validate(formData);
        setErrors(validationErrors);
        if (Object.keys(validationErrors).length > 0) {
            console.log("❌ Validation failed:", validationErrors);
            return;
        } else {
            const transformedData = {
                expertise: formData.expertise,
                projectTypes: formData.projectTypes,
                userId: { id: user?.id }, // Make sure `user` is defined from your auth state
                currency: { id: formData.budget.currency },
                timezone: { id: formData.availabilityHours.timezone },
                startAt: new Date(`1970-01-01T${formData.availabilityHours.start}:00Z`).toISOString(),
                endAt: new Date(`1970-01-01T${formData.availabilityHours.end}:00Z`).toISOString(),
                minBudget: formData.budget.minimum,
                maxBudget: formData.budget.maximum,
            };
            if (userPreferences != null) {
                dispatch(updateUserPreferences({ id: userPreferences.id, data: transformedData }));
            } else {
                dispatch(createUserPreferences({ data: transformedData }));
            }
        }
    };

    const handleChange = (field: string, value: any) => {
        const updatedFormData = {
            ...formData,
            [field]: value,
        };

        setFormData(updatedFormData);
        // setErrors(validate(updatedFormData)); // Re-run validation on change
    };

    const handleNestedChange = (parent: string, key: string, value: any) => {
        const updatedFormData = {
            ...formData,
            [parent]: {
                ...formData[parent],
                [key]: value,
            },
        };
        setFormData(updatedFormData);
        // setErrors(validate(updatedFormData)); // 🔁 Re-run validation
    };

    return (
        <>
            {isLoading && (
                <div className="absolute top-[50%] left-[50%]">
                    <Spinner color="gray" />
                </div>
            )}
            <Card color={undefined} className={`p-6 ${isLoading ? "opacity-25" : "opacity-100"}`}>
                <h2 className="text-xl font-semibold mb-6">Preferences</h2>

                {/* Project Types */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Project Types*</label>
                    <div className="space-y-2">
                        {formData.projectTypes.map((type, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={type}
                                    onChange={e => {
                                        const newTypes = [...formData.projectTypes];
                                        newTypes[index] = e.target.value;
                                        handleChange("projectTypes", newTypes);
                                    }}
                                    className="flex-1 p-2 border rounded-lg"
                                />
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => {
                                        const newTypes = formData.projectTypes.filter((_, i) => i !== index);
                                        handleChange("projectTypes", newTypes);
                                    }}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        <Button
                            variant="outline"
                            onClick={() => handleChange("projectTypes", [...formData.projectTypes, ""])}>
                            Add Project Type
                        </Button>
                        {errors.projectTypes && <p className="text-sm text-red-500">{errors.projectTypes}</p>}
                    </div>
                </div>

                {/* Expertise */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Expertise*</label>
                    <div className="space-y-2">
                        {formData.expertise.map((skill, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <input
                                    type="text"
                                    value={skill}
                                    onChange={e => {
                                        const newSkills = [...formData.expertise];
                                        newSkills[index] = e.target.value;
                                        handleChange("expertise", newSkills);
                                    }}
                                    className="flex-1 p-2 border rounded-lg"
                                />
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => {
                                        const newSkills = formData.expertise.filter((_, i) => i !== index);
                                        handleChange("expertise", newSkills);
                                    }}>
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        ))}
                        <Button
                            variant="outline"
                            onClick={() => handleChange("expertise", [...formData.expertise, ""])}>
                            Add Expertise
                        </Button>
                        {errors.expertise && <p className="text-sm text-red-500">{errors.expertise}</p>}
                    </div>
                </div>

                {/* Budget */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Budget*</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Minimum</label>
                            <input
                                type="number"
                                value={formData.budget.minimum}
                                onChange={e => handleNestedChange("budget", "minimum", parseInt(e.target.value || "0"))}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.budgetMinimum && <p className="text-sm text-red-500">{errors.budgetMinimum}</p>}
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Maximum</label>
                            <input
                                type="number"
                                value={formData.budget.maximum}
                                onChange={e => handleNestedChange("budget", "maximum", parseInt(e.target.value || "0"))}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.budgetMaximum && <p className="text-sm text-red-500">{errors.budgetMaximum}</p>}
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Currency*</label>
                            <select
                                value={formData?.budget?.currency || ""}
                                onChange={e => handleNestedChange("budget", "currency", e.target.value)}
                                className="w-full p-2 border rounded-lg">
                                <option value="" disabled>
                                    Select Currency
                                </option>
                                {currencies &&
                                    currencies.length &&
                                    currencies.map(option => (
                                        <option key={option?.value} value={option?.value}>
                                            {option?.label}
                                        </option>
                                    ))}
                            </select>
                            {errors.currency && <p className="text-sm text-red-500">{errors.currency}</p>}
                        </div>
                    </div>
                </div>

                {/* Availability Hours */}
                <div className="mb-6">
                    <label className="block text-sm font-medium mb-2">Availability Hours*</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Start Time</label>
                            <input
                                type="time"
                                value={formData.availabilityHours.start}
                                onChange={e => handleNestedChange("availabilityHours", "start", e.target.value)}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.startTime && <p className="text-sm text-red-500">{errors.startTime}</p>}
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">End Time*</label>
                            <input
                                type="time"
                                value={formData.availabilityHours.end}
                                onChange={e => handleNestedChange("availabilityHours", "end", e.target.value)}
                                className="w-full p-2 border rounded-lg"
                            />
                            {errors.endTime && <p className="text-sm text-red-500">{errors.endTime}</p>}
                        </div>
                        <div>
                            <label className="text-sm text-gray-600 mb-1 block">Timezone*</label>
                            <select
                                value={formData?.availabilityHours?.timezone || ""}
                                onChange={e => handleNestedChange("availabilityHours", "timezone", e.target.value)}
                                className="w-full p-2 border rounded-lg">
                                <option value="" disabled>
                                    Select Timezone
                                </option>
                                {timezones &&
                                    timezones.length &&
                                    timezones.map(option => (
                                        <option key={option?.value} value={option?.value}>
                                            {option?.label}
                                        </option>
                                    ))}
                            </select>
                            {errors.timezone && <p className="text-sm text-red-500">{errors.timezone}</p>}
                        </div>
                    </div>
                </div>
            </Card>
            <div className="flex justify-end mt-4">
                {userPreferences == null ? (
                    <button
                        className={"px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"}
                        onClick={handleSubmit}>
                        <SquareCheckBig className="h-5" />
                        <span className="pl-2">Save Changes</span>
                    </button>
                ) : (
                    <button
                        className={"px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"}
                        onClick={handleSubmit}>
                        <SquareCheckBig className="h-5" />
                        <span className="pl-2">Update Changes</span>
                    </button>
                )}
            </div>
        </>
    );
}
