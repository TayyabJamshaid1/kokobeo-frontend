import React, { useEffect, useState } from "react";
import Button from "../../../components/ui/Button";
interface DayHours {
    start: string;
    end: string;
    active: boolean;
}

interface RegularHours {
    [key: string]: DayHours;
}

interface AvailabilityModalProps {
    open: boolean;
    regularHours: RegularHours;
    isEmergency: boolean;
    handleSave: (updatedRegularHours: RegularHours) => void;
    onClose: () => void;
}

const AvailabilityModal = ({ isEmergency, open, regularHours, handleSave, onClose }: AvailabilityModalProps) => {
    const [localRegularHours, setLocalRegularHours] = useState<RegularHours>({});

    const days = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

    useEffect(() => {
        setLocalRegularHours(regularHours);
    }, [regularHours]);

    const handleHourChange = (day: string, field: keyof DayHours, value: string | boolean) => {
        setLocalRegularHours(prev => ({
            ...prev,
            [day]: { ...prev[day], [field]: value },
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleSave(localRegularHours);
        onClose();
    };
    if (!open) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="max-h-[80vh] overflow-y-auto text-left">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold mb-4">Edit Availability</h3>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700 text-2xl">
                            &times;
                        </button>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <h4 className="font-medium mb-3">{isEmergency ? "Emergency" : "Regular"} Hours</h4>
                            {days.map(day => (
                                <div key={day} className="flex items-center gap-4 py-2">
                                    <div className="w-24 capitalize">{day}</div>
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={localRegularHours[day]?.active || false}
                                            onChange={e => handleHourChange(day, "active", e.target.checked)}
                                            className="sr-only peer"
                                        />
                                        <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
                                    </label>
                                    <input
                                        type="time"
                                        value={localRegularHours[day]?.start || ""}
                                        onChange={e => handleHourChange(day, "start", e.target.value)}
                                        disabled={!localRegularHours[day]?.active}
                                        className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    />
                                    <span>to</span>
                                    <input
                                        type="time"
                                        value={localRegularHours[day]?.end || ""}
                                        onChange={e => handleHourChange(day, "end", e.target.value)}
                                        disabled={!localRegularHours[day]?.active}
                                        className="rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-end gap-4">
                            <Button type="button" variant="outline" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit">Save Changes</Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AvailabilityModal;
