import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../redux";
import { UpdateUserEducation } from "../../../redux/Actions/ProfessionalActions";
import Spinner from "../../shared/components/Spinner";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";

interface Education {
    id: string;
    degree: string;
    school: string;
    year: number;
}

interface EditEducationModalProps {
    isOpen: boolean;
    onClose: () => void;
    education: Education | null;
    index: number | null;
    updateEducation: (index: number, updatedEdu: Education) => void;
}

const EditEducationModal: React.FC<EditEducationModalProps> = ({
    isOpen,
    onClose,
    education,
    index,
    updateEducation,
}) => {
    const [edu, setEdu] = useState<any>(education || { degree: "", school: "", year: new Date().getFullYear() });
    const isLoading = useSelector(selectLoaderValue);
    const [errors, setErrors] = useState<Partial<Record<keyof Education, string>>>({});
    const { user } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();

    useEffect(() => {
        if (education) {
            setEdu(education);
            setErrors({});
        }
    }, [education]);

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof Education, string>> = {};
        const yearPattern = /^\d{4}$/;

        if (!edu.degree.trim()) newErrors.degree = "Degree is required";
        if (!edu.school.trim()) newErrors.school = "School is required";
        if (!yearPattern.test(edu.year.toString())) newErrors.year = "Year must be a 4-digit number";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;

        if (index !== null) {
            const payload = {
                userId: { id: user?.id },
                degree: edu.degree,
                school: edu.school,
                year: Number(edu.year),
            };
            await dispatch(UpdateUserEducation({ id: education?.id, data: payload }));
            updateEducation(index, edu);
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
                <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={onClose}>
                    &times;
                </button>

                <h2 className="text-lg font-semibold mb-6">Edit Education</h2>

                {/* Degree */}
                <label className="block mb-1 font-medium">Degree</label>
                <input
                    type="text"
                    value={edu.degree}
                    onChange={e => setEdu({ ...edu, degree: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.degree && <p className="text-red-500 text-sm mb-2">{errors.degree}</p>}

                {/* School */}
                <label className="block mb-1 mt-2 font-medium">School</label>
                <input
                    type="text"
                    value={edu.school}
                    onChange={e => setEdu({ ...edu, school: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.school && <p className="text-red-500 text-sm mb-2">{errors.school}</p>}

                {/* Year */}
                <label className="block mb-1 mt-2 font-medium">Year</label>
                <input
                    type="number"
                    value={edu.year}
                    onChange={e => setEdu({ ...edu, year: Number(e.target.value) })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.year && <p className="text-red-500 text-sm mb-2">{errors.year}</p>}

                <div className="flex justify-end space-x-2 mt-6">
                    <button onClick={onClose} className="px-4 py-2 border rounded-md text-gray-600 hover:bg-gray-100">
                        Cancel
                    </button>
                    <button
                        onClick={handleSave}
                        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-800 flex items-center gap-2">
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
            </div>
        </div>
    );
};

export default EditEducationModal;
