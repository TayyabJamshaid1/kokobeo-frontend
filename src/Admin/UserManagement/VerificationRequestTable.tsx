import { UserIcon } from "lucide-react";
import React from "react";
const typeLabels = {
    identityFiles: "Identity",
    businessFiles: "Business",
    addressProofFiles: "Address",
};
export default function VerificationRequestTable({
    verifications,
    getStatusInfo,
    setCurrentUserInfo,
    setOpen,
    setClickedItem,
}) {
    return (
        <div>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Request ID
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Professional
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Priority
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Deadline
                        </th>
                        <th
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {verifications?.map((verification: any) => {
                        // Build rows per document type if they have files
                        const rows = [];

                        ["identityFiles", "businessFiles", "addressProofFiles"].forEach(docType => {
                            if (verification[docType]?.length) {
                                const statusInfo = getStatusInfo(verification, docType);
                                rows.push(
                                    <tr key={`${verification.id}-${docType}`} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-sm font-medium text-gray-900">{verification.id}</span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="flex items-center">
                                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                                    {/* Replace with UserIcon or user's photo */}
                                                    {verification.userId?.photo?.path ? (
                                                        <img
                                                            src={verification.userId.photo.path}
                                                            alt={`${verification.userId.firstName} avatar`}
                                                            className="h-10 w-10 rounded-full object-cover"
                                                        />
                                                    ) : (
                                                        <UserIcon className="h-5 w-5 text-gray-400" />
                                                    )}
                                                </div>
                                                <div className="ml-4">
                                                    <div className="font-medium text-gray-900">
                                                        {verification.userId?.firstName} {verification.userId?.lastName}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {/* Assuming hourlyRate or role could go here */}
                                                        {verification.userId?.role?.id === "4"
                                                            ? "Professional"
                                                            : "User"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize bg-blue-100 text-blue-800 hover:bg-blue-200">
                                                {typeLabels[docType]}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div
                                                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors hover:bg-yellow-200 ${statusInfo.className}`}>
                                                {statusInfo.text}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold bg-red-100 text-red-700">
                                                High {/* You can replace with actual priority field if available */}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {/* Assuming createdAt is the deadline? Replace if you have a deadline field */}
                                            {new Date(verification.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className=" py-4 whitespace-nowrap text-right text-sm font-medium  flex">
                                            <button
                                                className="inline-flex items-center justify-center rounded-md text-sm font-medium
                                  transition-colors focus-visible:outline-none focus-visible:ring-2
                                  focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50
                                  hover:bg-gray-100 h-8 px-3 text-blue-600 hover:text-blue-700"
                                                onClick={() => {
                                                    setCurrentUserInfo(verification);
                                                    setOpen(true);
                                                    setClickedItem(docType); // capture the document type clicked

                                                    // Optionally set state here to show details modal
                                                }}>
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                );
                            }
                        });

                        return rows;
                    })}
                </tbody>
            </table>
        </div>
    );
}
