import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { formatTimeTo12Hour, getCurrentDateAndTime, GlobalService } from "../../../shared";
import { createAvaibility, getUserAvailabilities, UpdateUserAvailabilities, useAppDispatch } from "../../../../redux";
import { Edit } from "lucide-react";
import AvailabilityModal from "../../modals/AvailabilityModal";
import Button from "../../../../components/ui/Button";
import Card from "../../../../components/ui/card";
const defaultDays = {
    monday: { start: "", end: "", active: false },
    tuesday: { start: "", end: "", active: false },
    wednesday: { start: "", end: "", active: false },
    thursday: { start: "", end: "", active: false },
    friday: { start: "", end: "", active: false },
    saturday: { start: "", end: "", active: false },
    sunday: { start: "", end: "", active: false },
};
interface EmergencyAvailabilityProps {
    isModalOpen?: boolean;
    onModalOpen?: () => void;
    onModalClose?: () => void;
}
export default function EmergencyAvailability({ isModalOpen: propIsModalOpen, onModalOpen, onModalClose }: EmergencyAvailabilityProps) {
    const dispatch = useAppDispatch();
    const { user } = useSelector((state: any) => state.auth);
    const { emergencyAvailabilities } = useSelector((state: any) => state.professional);
    // const [showModal, setShowModal] = useState(false);
    const [localIsModalOpen, setLocalIsModalOpen] = useState(false);

    const [regularHours, setRegularHours] = useState(defaultDays);
    const [originalRegularHours, setOriginalRegularHours] = useState(defaultDays);
    const isControlled = propIsModalOpen !== undefined;
    const isModalOpen = isControlled ? propIsModalOpen : localIsModalOpen;

    const handleOpenModal = () => {
        if (isControlled) {
            onModalOpen?.();
        } else {
            setLocalIsModalOpen(true);
        }
    };

    const handleCloseModal = () => {
        if (isControlled) {
            onModalClose?.();
        } else {
            setLocalIsModalOpen(false);
        }
    };

    useEffect(() => {
        if (emergencyAvailabilities && emergencyAvailabilities.length > 0) {
            const updated = { ...defaultDays };

            emergencyAvailabilities.forEach(item => {
                const day = item.day?.toLowerCase();
                if (updated[day]) {
                    updated[day] = {
                        id: item.id, // keep id if needed for updates
                        start: getCurrentDateAndTime(new Date(item.startAt)).substring(11, 16),
                        end: getCurrentDateAndTime(new Date(item.endAt)).substring(11, 16),
                        active: item.isAvailable,
                    };
                }
            });
            setOriginalRegularHours(updated);
            setRegularHours(updated); // or split based on `type` if you have both types
        }
    }, [emergencyAvailabilities]);

    useEffect(() => {
        getUserAvailabilitiesFromServer();
    }, []);

    const getUserAvailabilitiesFromServer = async () => {
        await dispatch(getUserAvailabilities({ id: user?.id }));
    };
    const handleSave = async (updatedHours: any) => {
        const newItems = [];
        let updatedCount = 0;
        let hasValidationError = false;

        // First validate all active days have both start and end times
        for (const day in updatedHours) {
            const updated = updatedHours[day];

            if (updated.active && (!updated.start || !updated.end)) {
                GlobalService.showToast(
                    "error",
                    "Validation Error",
                    `Please set both start and end times for ${day.charAt(0).toUpperCase() + day.slice(1)}`
                );
                hasValidationError = true;
            }
        }

        if (hasValidationError) {
            return; // Don't proceed with saving if there are validation errors
        }

        for (const day in updatedHours) {
            const original = originalRegularHours[day];
            const updated = updatedHours[day];

            // Only continue if something has changed
            const hasChanged =
                original.start !== updated.start || original.end !== updated.end || original.active !== updated.active;

            if (!hasChanged) continue;

            // Skip if day is not active (we don't need to process inactive days)
            if (!updated.active) continue;

            const startAt = new Date();
            const endAt = new Date();

            const [startHour, startMin] = updated.start.split(":");
            const [endHour, endMin] = updated.end.split(":");
            startAt.setHours(+startHour, +startMin);
            endAt.setHours(+endHour, +endMin);

            const payloadItem = {
                isEmergency: true,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
                userId: { id: user?.id },
                startAt: startAt.toISOString(),
                endAt: endAt.toISOString(),
                isAvailable: updated.active,
                day: day.charAt(0).toUpperCase() + day.slice(1),
            };

            if (updated.id) {
                // Update existing Emergency
                await dispatch(UpdateUserAvailabilities({ id: updated.id, data: payloadItem }));
                updatedCount++;
            } else {
                newItems.push(payloadItem);
            }
        }

        // Create new items in batch
        if (newItems.length > 0) {
            try {
                await dispatch(createAvaibility({ data: newItems }));
                GlobalService.showToast(
                    "success",
                    "Success",
                    newItems.length > 1
                        ? "New availabilities created successfully"
                        : "New Emergency created successfully"
                );
            } catch (error) {
                GlobalService.showToast("error", "Error", "Failed to create new availabilities");
            }
        }

        if (updatedCount > 0) {
            GlobalService.showToast(
                "success",
                "Success",
                updatedCount > 1 ? "User availabilities updated successfully" : "User availability updated successfully"
            );
        }

        if (newItems.length > 0 || updatedCount > 0) {
            handleCloseModal();
        }
    };
    return (
        <>
            <Card color={undefined} className="p-6">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-semibold">Availability</h2>
                    <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700" onClick={() => handleOpenModal()}>
                        <Edit className="w-4 h-4" />
                    </Button>
                </div>
                <div className="space-y-4">
                    <div>
                        <h3 className="font-medium mb-2">Emergency Hours</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(regularHours).map(
                                ([day, hours]) =>
                                    hours.active && (
                                        <div key={day} className="flex items-center justify-between">
                                            <span className="capitalize">{day}</span>
                                            {formatTimeTo12Hour(hours.start)} - {formatTimeTo12Hour(hours.end)}
                                        </div>
                                    )
                            )}
                        </div>
                    </div>
                </div>
            </Card>
            <AvailabilityModal
                isEmergency={true}
                open={isModalOpen}
                regularHours={regularHours}
                handleSave={handleSave}
                onClose={handleCloseModal}
            />
        </>
    );
}
