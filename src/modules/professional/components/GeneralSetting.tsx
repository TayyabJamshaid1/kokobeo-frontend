import React, { useEffect, useState } from "react";
import Card from "../../../components/ui/card";
import { SquareCheckBig } from "lucide-react";
import {
    createGeneralSetting,
    getAllCurrencies,
    getAllLanguages,
    getAllTimezones,
    getUserGeneralSetting,
    UpdateGeneralSettings,
    useAppDispatch,
} from "../../../redux";
import { hideLoader, showLoader } from "../../../redux/Slices/loadingSlice";
import { useSelector } from "react-redux";
export default function GeneralSetting() {
    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState({
    preferredLanguage: "",
    timezone: "",
    currency: "",
});
    const { user, timezones, languages,currencies,generalSetting } = useSelector((state: any) => state.auth);
    console.log("here",timezones,user);
    const [communication, setCommunication] = useState({
        preferredLanguage: "",
        timezone: "",
        currency: "",
    });
useEffect(() => {
    if (generalSetting) {
        setCommunication({
            preferredLanguage: generalSetting?.languageId?.id || "",
            timezone: generalSetting?.timezoneId?.id || "",
            currency: generalSetting?.currencyId?.id || "",
        });
    }
}, [generalSetting]);
    useEffect(() => {
        getAllFieldsValue();
    }, []);
    const getAllFieldsValue = async () => {
        dispatch(showLoader());
        await dispatch(getAllCurrencies({ isShowLoader: false }));
        await dispatch(getAllLanguages({ isShowLoader: false }));
        await dispatch(getAllTimezones({ isShowLoader: false }));
        await dispatch(getUserGeneralSetting({ id: user.id, isShowLoader: false }));
        dispatch(hideLoader());
    };
const handleSubmit = () => {
    const { preferredLanguage, timezone, currency } = communication;
    const newErrors = {
        preferredLanguage: preferredLanguage ? "" : "Please select a language.",
        timezone: timezone ? "" : "Please select a timezone.",
        currency: currency ? "" : "Please select a currency.",
    };
    setErrors(newErrors);
    // Stop if any errors exist
    const hasErrors = Object.values(newErrors).some(error => error !== "");
    if (hasErrors) return;
    const payload = {
        userId: {
            id: user?.id,
        },
        currencyId: {
            id: currency,
        },
        timezoneId: {
            id: timezone,
        },
        languageId: {
            id: preferredLanguage,
        },
    };
    if (generalSetting != null) {
        dispatch(UpdateGeneralSettings({ id: generalSetting?.id, data: payload }));
    } else {
        dispatch(createGeneralSetting({ data: payload }));
    }
};
    return (
        <>
            {/* General Settings */}
            <Card color={undefined} className="p-6">
                <h2 className="text-xl font-semibold mb-6">General Settings</h2>
                {/* Language Preferences */}
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Language</label>
                        <select
                            value={communication.preferredLanguage}
                            onChange={e => setCommunication(prev => ({ ...prev, preferredLanguage: e.target.value }))}
                            className="w-full p-2 border rounded-lg">
                            <option value="" disabled>
                                Select Languages
                            </option>
                            {languages?.map(lang => (
                                <option key={lang?.value} value={lang?.value}>
                                    {lang?.label}
                                </option>
                            ))}
                        </select>
                            {errors.preferredLanguage && <p className="text-red-500 text-sm mt-1">{errors.preferredLanguage}</p>}
                    </div>
                    {/* Timezone */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
                        <select
                            value={communication.timezone}
                            onChange={e => setCommunication(prev => ({ ...prev, timezone: e.target.value }))}
                            className="w-full p-2 border rounded-lg">
                            <option value="" disabled>
                                Select Timezone
                            </option>
                            {timezones?.map(timezone => (
                                <option key={timezone?.value} value={timezone?.value}>
                                    {timezone?.label}
                                </option>
                            ))}
                        </select>
                            {errors.timezone && <p className="text-red-500 text-sm mt-1">{errors.timezone}</p>}
                    </div>
                    {/* Currency */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Currency</label>{" "}
                        <select
                            value={communication.currency}
                            onChange={e => setCommunication(prev => ({ ...prev, currency: e.target.value }))}
                            className="w-full p-2 border rounded-lg">
                            <option value="" disabled>
                                Select Currency
                            </option>
                            {currencies?.map(curr => (
                                <option key={curr?.value} value={curr?.value}>
                                    {curr?.label}
                                </option>
                            ))}
                        </select>
                            {errors.currency && <p className="text-red-500 text-sm mt-1">{errors.currency}</p>}
                    </div>
                </div>
                {/* Danger Zone */}
            </Card>
            <div className="flex justify-end mt-4">
                <button className={"px-4 py-2 text-white rounded-md flex items-center bg-blue-600 hover:bg-blue-700"} onClick={handleSubmit}>
                    <SquareCheckBig className="h-5" />
                    <span className="pl-2">
                        {generalSetting!=null?"Update Changes":" Save Changes"}
                       </span>
                </button>
            </div>
        </>
    );
}