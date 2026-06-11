import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../../redux";
import { UpdateUserCertificate } from "../../../redux/Actions/ProfessionalActions";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Spinner from "../../shared/components/Spinner";

interface Certification {
    id:string;
    name: string;
    issuer: string;
    date: string;
    expires: string;
}

interface EditCertificateModalProps {
    isOpen: boolean;
    onClose: () => void;
    certificate: Certification | null;
    index: number | null;
    updateCertificate: (index: number, updatedCert: Certification) => void;
}

const EditCertificateModal: React.FC<EditCertificateModalProps> = ({
    isOpen,
    onClose,
    certificate,
    index,
    updateCertificate,
}) => {
    const [cert, setCert] = useState<any>(certificate || {id:"", name: "", issuer: "", date: "", expires: "" });
    const { user } = useSelector((state: any) => state.auth);
    const dispatch = useAppDispatch();
    const [errors, setErrors] = useState<Partial<Record<keyof Certification, string>>>({});
    const isLoading = useSelector(selectLoaderValue);
 
    useEffect(() => {
        if (certificate) {
            setCert(certificate);
            setErrors({});
        }
    }, [certificate]);

    const validate = (): boolean => {
        const newErrors: Partial<Record<keyof Certification, string>> = {};
        const yearPattern = /^\d{4}$/;

        if (!cert.name.trim()) newErrors.name = "Name is required";
        if (!cert.issuer.trim()) newErrors.issuer = "Issuer is required";
        if (!cert.date.trim()) newErrors.date = "Issued year is required";
        else if (!yearPattern.test(cert.date)) newErrors.date = "Issued year must be 4 digits (e.g. 2023)";
        if (!cert.expires.trim()) newErrors.expires = "Expiry year is required";
        else if (!yearPattern.test(cert.expires)) newErrors.expires = "Expiry year must be 4 digits (e.g. 2025)";
        else if (parseInt(cert.expires) < parseInt(cert.date)) newErrors.expires = "Expiry must be after issued year";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;
        if (index !== null) {
            const payload = {
                userId: {
                    id: user?.id,
                },
                name: cert.name,
                issuer: cert.issuer,
                issueDate: cert.date,
                expiryDate: cert.expires,
            };
            await dispatch(UpdateUserCertificate({ id: cert.id, data: payload }));
            updateCertificate(index, cert);
        }
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-lg relative">
                {/* Close Button */}
                <button className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 text-xl" onClick={onClose}>
                    &times;
                </button>

                <h2 className="text-lg font-semibold mb-6">Edit Certification</h2>

                {/* Name */}
                <label className="block mb-1 font-medium">Name</label>
                <input
                    type="text"
                    value={cert.name}
                    onChange={e => setCert({ ...cert, name: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.name && <p className="text-red-500 text-sm mb-2">{errors.name}</p>}

                {/* Issuer */}
                <label className="block mb-1 mt-2 font-medium">Issuer</label>
                <input
                    type="text"
                    value={cert.issuer}
                    onChange={e => setCert({ ...cert, issuer: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.issuer && <p className="text-red-500 text-sm mb-2">{errors.issuer}</p>}

                {/* Issued Year */}
                <label className="block mb-1 mt-2 font-medium">Issued Year</label>
                <input
                    type="text"
                    value={cert.date}
                    onChange={e => setCert({ ...cert, date: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.date && <p className="text-red-500 text-sm mb-2">{errors.date}</p>}

                {/* Expiry Year */}
                <label className="block mb-1 mt-2 font-medium">Expiry Year</label>
                <input
                    type="text"
                    value={cert.expires}
                    onChange={e => setCert({ ...cert, expires: e.target.value })}
                    className="w-full mb-1 p-2 border rounded-md"
                />
                {errors.expires && <p className="text-red-500 text-sm mb-2">{errors.expires}</p>}

                {/* Buttons */}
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
                        )}{" "}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditCertificateModal;
