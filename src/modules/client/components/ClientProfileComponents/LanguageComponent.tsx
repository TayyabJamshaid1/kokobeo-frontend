import React, { useRef } from "react";
import { useSelector } from "react-redux";
import { GlobalService, languagePreferences } from "../../../shared";
import { Edit, Globe, Trash2, Plus } from "lucide-react";
import Button from "../../../../components/ui/Button";
import { ConfirmPopup } from "primereact/confirmpopup";
import Card from "../../../../components/ui/card";
import {
    createGeneralClientSetting,
    deleteUserGeneralSetting,
    UpdateClientGeneralSettings,
    useAppDispatch,
} from "../../../../redux";

export default function LanguageComponent({
    isLanguageEditing,
    setIsLanguageEditing,
    editingLanguages,
    setEditingLanguages,
    startEditingLanguage,
    preferredLanguages,
}: any) {
    const { user, languages, timezones, currencies } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const deleteButtonRef = useRef<HTMLButtonElement>(null);
    const [deleteIndex, setDeleteIndex] = React.useState<number | null>(null);

    const handleLanguageChange = (index: number, field: string, value: string) => {
        const updatedLanguages = [...editingLanguages];
        updatedLanguages[index] = {
            ...updatedLanguages[index],
            [field]: value,
        };
        setEditingLanguages(updatedLanguages);
    };

    const addNewLanguage = () => {
        setEditingLanguages([
            ...editingLanguages,
            {
                language: "",
                languagePreferences: "",
            },
        ]);
    };

    const acceptDelete = async () => {
        if (deleteIndex === null) return;

        try {
            const language = editingLanguages[deleteIndex];
            if (language?.id) {
                await dispatch(deleteUserGeneralSetting({ id: language.id }));
            }

            const updatedLanguages = [...editingLanguages];
            updatedLanguages.splice(deleteIndex, 1);
            setEditingLanguages(
                updatedLanguages.length > 0 ? updatedLanguages : [{ language: "", languagePreferences: "" }]
            );
        } catch (error) {
            GlobalService.showToast("error", "Error", "Failed to delete language");
            console.error("Error deleting language:", error);
        } finally {
            setDeleteIndex(null);
        }
    };

    const rejectDelete = () => {
        setDeleteIndex(null);
    };

    const confirmDelete = (event: React.MouseEvent, index: number) => {
        setDeleteIndex(index);
        deleteButtonRef.current = event.currentTarget as HTMLButtonElement;
    };

    const saveLanguages = async () => {
        let updatedCount = 0;
        let createdCount = 0;
        const currencyId = currencies.length > 0 ? currencies[0]?.value : "";
        const timezoneId = timezones.length > 0 ? timezones[0]?.value : "";
        const validLanguages = editingLanguages.filter(lang => lang.language && lang.languagePreferences);

        try {
            for (const lang of validLanguages) {
                const payload = {
                    languageLevel: lang.languagePreferences,
                    userId: { id: user.id },
                    currencyId: { id: currencyId },
                    timezoneId: { id: timezoneId },
                    languageId: { id: lang.language },
                };

                const originalLang = preferredLanguages.find(l => l.id === lang.id);

                if (lang.id) {
                    if (
                        !originalLang ||
                        originalLang.language !== lang.language ||
                        originalLang.languagePreferences !== lang.languagePreferences
                    ) {
                        await dispatch(
                            UpdateClientGeneralSettings({
                                id: lang.id,
                                data: payload,
                            })
                        );
                        updatedCount++;
                    }
                } else {
                    await dispatch(
                        createGeneralClientSetting({
                            data: payload,
                        })
                    );
                    createdCount++;
                }
            }

            if (updatedCount > 0) {
                GlobalService.showToast("success", "Success", "User Setting Updated Successfully");
            }
            if (createdCount > 0) {
                GlobalService.showToast("success", "Success", "General Settings Created Successfully");
            }
            setIsLanguageEditing(false);
        } catch (error) {
            console.error("Error saving languages:", error);
        }
    };

    const getLanguageLabel = (languageId: string) => {
        const lang = languages.find(l => l.value === languageId);
        return lang ? lang.label : "Unknown";
    };

    const getPreferenceLabel = (value: string) => {
        const pref = languagePreferences.find(p => p.value === value);
        return pref ? pref.label : "Unknown";
    };

    const shouldShowAddButton = () => {
        if (!isLanguageEditing) return false;
        const allHaveIds = editingLanguages.every(lang => lang.id);
        const lastLanguage = editingLanguages[editingLanguages.length - 1];
        const lastIsFilled = lastLanguage?.language && lastLanguage?.languagePreferences;
        return allHaveIds && lastIsFilled;
    };

    return (
        <Card color={undefined} className="p-4 w-full">
            <ConfirmPopup
                target={deleteButtonRef.current}
                visible={deleteIndex !== null}
                onHide={rejectDelete}
                message="Are you sure you want to delete this language?"
                icon="pi pi-exclamation-triangle"
                accept={acceptDelete}
                reject={rejectDelete}
                acceptLabel="Yes"
                rejectLabel="No"
                acceptClassName="p-button-danger"
            />

            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold mb-4">Languages</h2>
                {!isLanguageEditing && (
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={startEditingLanguage}
                        className="text-blue-600 hover:text-blue-700">
                        <Edit className="h-4 w-4" />
                    </Button>
                )}
            </div>

            <div className="space-y-3">
                {!isLanguageEditing ? (
                    preferredLanguages.length > 0 ? (
                        preferredLanguages.map((language, index) => (
                            <div key={index} className="flex items-center gap-2">
                                <Globe className="w-4 h-4 text-gray-400" />
                                <span className="text-sm">
                                    {getLanguageLabel(language.language)} (
                                    {getPreferenceLabel(language.languagePreferences)})
                                </span>
                            </div>
                        ))
                    ) : (
                        <div className="text-gray-500 text-sm">No languages added</div>
                    )
                ) : (
                    <>
                        {editingLanguages.map((lang, index) => (
                            <div key={index} className="space-y-3 border p-3 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <h3 className="text-sm font-medium">Language {index + 1}</h3>
                                    {lang.language && lang.languagePreferences && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={e => confirmDelete(e, index)}
                                            className="text-red-600 hover:text-red-700">
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Language</label>
                                    <select
                                        value={lang.language}
                                        onChange={e => handleLanguageChange(index, "language", e.target.value)}
                                        className="w-full p-2 border rounded-lg">
                                        <option value="" disabled>
                                            Select Language
                                        </option>
                                        {languages.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Proficiency</label>
                                    <select
                                        value={lang.languagePreferences}
                                        onChange={e =>
                                            handleLanguageChange(index, "languagePreferences", e.target.value)
                                        }
                                        className="w-full p-2 border rounded-lg">
                                        <option value="" disabled>
                                            Select Proficiency
                                        </option>
                                        {languagePreferences.map(option => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        ))}

                        <Button variant="outline" className="w-full" onClick={addNewLanguage}>
                            <Plus className="h-4 w-4 mr-2" />
                            Add Another Language
                        </Button>

                        <div className="flex justify-end gap-2 pt-2">
                            <Button variant="outline" className="text-sm" onClick={() => setIsLanguageEditing(false)}>
                                Cancel
                            </Button>
                            <Button className="text-sm" onClick={saveLanguages}>
                                Save
                            </Button>
                        </div>
                    </>
                )}
            </div>
        </Card>
    );
}
