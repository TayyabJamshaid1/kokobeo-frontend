import React, { useEffect, useState } from "react";
import { FolderMinus } from "lucide-react";
import { ReactComponent as FilterIcon } from "./../../../assets/icons/filter.svg";
import { ReactComponent as SearchIcon } from "./../../../assets/icons/search.svg";
import { ReactComponent as HouseIcon } from "./../../../assets/icons/house.svg";
import { ReactComponent as SquarePenIcon } from "./../../../assets/icons/square-pen.svg";
import { ReactComponent as FileTextIcon } from "./../../../assets/icons/file-text.svg";
import { ReactComponent as TrashIcon } from "./../../../assets/icons/trash.svg";
import { ReactComponent as CheckIcon } from "./../../../assets/icons/check.svg";
import { ReactComponent as StarIcon } from "./../../../assets/icons/star.svg";
import { ReactComponent as GlobeIcon } from "./../../../assets/icons/globe.svg";
import { ReactComponent as PlusIcon } from "./../../../assets/icons/plus.svg";
import HeaderComponent from "../../admin/components/HeaderComponent";
import CategoryActionComponent from "./CategoryActionComponent";
import CategoryModal from "../modals/CreateCategoryModal";
import {
    createUserCategories,
    deleteUserCategories,
    getUserCategories,
    updateUserCategories,
    useAppDispatch,
} from "../../../redux";
import { useSelector } from "react-redux";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import Spinner from "../../shared/components/Spinner";
const CategoryListingComponent = () => {
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [editCategoryIndex, setEditCategoryIndex] = useState(null);
    const { categories } = useSelector((state: any) => state.admin);
    const isLoading = useSelector(selectLoaderValue);

    const [categoryData, setCategoryData] = useState([]);
    const dispatch = useAppDispatch();
    const buildCategoryPayload = (data: any) => ({
        name: data.name,
        description: data.description,
        requirements: data.requirements || [],
        isEmergency: data?.isEmergency,
        isRequireVerification: data?.isRequireVerification,
        type: {
            id: Number(data.type.id), // Wrap the enum number inside an object with key `id`
        },
    });

    const handleCategorySave = async (data: any & { id?: string }) => {
        const payload = buildCategoryPayload(data);

        if (!data.id) {
            // Create new category
            const result = await dispatch(createUserCategories({ data: payload }));

            if (createUserCategories.fulfilled.match(result)) {
                const createdItem = result.payload; // Assuming server returns created item

                // Add new item to local state
                setCategoryData(prev => [...prev, createdItem]);
            }
        } else {
            // Update existing category
            const result = await dispatch(updateUserCategories({ id: data.id, data: payload }));
            if (updateUserCategories.fulfilled.match(result)) {
                const updatedItem = result.payload; // Assuming server returns updated item
                // Replace item in local state
                setCategoryData(prev => prev.map(item => (item.id === updatedItem.id ? updatedItem : item)));
            }
        }
    };

    useEffect(() => {
        getCategoryData();
    }, []);
    const getCategoryData = async () => {
        await dispatch(getUserCategories({}));
    };
    useEffect(() => {
        if (!categories) return;
        setCategoryData(categories);
    }, [categories]);
    return (
        <>
            <CategoryActionComponent
                open={showCategoryModal}
                onClose={() => setShowCategoryModal(false)}
                onSave={handleCategorySave}
                initialData={editCategoryIndex}
            />
            {/* lg:pl-64 */}
            {isLoading && (
                <div className="fixed left-[50%] top-[40%] z-[1000px]">
                    <Spinner color="green" />
                </div>
            )}
            <main className={`flex-1 pt-16 ${isLoading ? "opacity-25" : "opacity-100"}`}>
                <div className="p-6">
                    <div className="max-w-7xl mx-auto space-y-6">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">Service Categories</h1>
                                <p className="text-gray-600 mt-1">Manage and organize service categories</p>
                            </div>
                            <button
                                onClick={() => {
                                    setShowCategoryModal(true);
                                    setEditCategoryIndex(null);
                                }}
                                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 bg-blue-600 text-white hover:bg-blue-700 h-10 px-4 py-2 flex items-center gap-2">
                                <PlusIcon />
                                Add Category
                            </button>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <SearchIcon />
                                <input
                                    placeholder="Search categories..."
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                                    type="text"
                                    value=""
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/**Category data */}

                <div
                    className={`${
                        categoryData.length > 0 ? "max-w-7xl" : "w-full"
                    } mx-auto my-6 gap-6 grid grid-cols-1 lg:grid-cols-2 opacity-100`}>
                    {categoryData.length > 0 ? (
                        categoryData.map(category => (
                            <div
                                key={category.id}
                                className="rounded-xl border shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-white border-gray-100 hover:shadow-md transition-shadow">
                                <div className="p-6 space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`p-2 rounded-lg ${
                                                    category.type?.id === "1" ? "bg-blue-100" : "bg-purple-100"
                                                }`}>
                                                {category.type?.id === "1" ? <HouseIcon /> : <GlobeIcon />}
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-lg">{category.name}</h3>
                                                <div
                                                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors ${
                                                        category.type?.id === "1"
                                                            ? "bg-blue-100 text-blue-700 hover:bg-blue-200"
                                                            : "bg-purple-100 text-purple-700 hover:bg-purple-200"
                                                    }`}>
                                                    {category.type?.id === "1"
                                                        ? "Local Service"
                                                        : "International Service"}
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <button
                                                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 hover:bg-gray-100 h-8 px-3 text-gray-600 hover:text-gray-900"
                                                onClick={() => {
                                                    setEditCategoryIndex(category);
                                                    setShowCategoryModal(true);
                                                }}>
                                                <SquarePenIcon />
                                            </button>
                                            <button
                                                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 disabled:pointer-events-none disabled:opacity-50 hover:bg-gray-100 h-8 px-3 text-red-600 hover:text-red-900"
                                                onClick={async () => {
                                                    await dispatch(deleteUserCategories({ id: category.id }));
                                                }}>
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </div>

                                    <p className="text-gray-600">{category.description}</p>

                                    {/* Providers Placeholder */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            <div className="text-sm text-gray-500">Total Providers</div>
                                            <div className="mt-1 font-semibold">-</div>
                                        </div>
                                        <div className="p-3 bg-gray-50 rounded-lg">
                                            <div className="text-sm text-gray-500">Active Providers</div>
                                            <div className="mt-1 font-semibold">-</div>
                                        </div>
                                    </div>

                                    {/* Requirements */}
                                    <div>
                                        <h4 className="text-sm font-medium text-gray-700 mb-2">Requirements</h4>
                                        <div className="space-y-2">
                                            {category.requirements?.map((req, idx) => (
                                                <div
                                                    key={idx}
                                                    className="flex items-center gap-2 text-sm text-gray-600">
                                                    <CheckIcon />
                                                    {req}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-4 pt-4 border-t">
                                        <div className="flex items-center gap-2">
                                            <StarIcon />
                                            <span className="text-sm text-gray-600">4.8 Rating</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <FileTextIcon />
                                            <span className="text-sm text-gray-600">1520 Total Jobs</span>
                                        </div>
                                        {category.isRequireVerification && (
                                            <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors border border-green-200 text-green-700 hover:bg-gray-100">
                                                Verification Required
                                            </div>
                                        )}
                                        {category.isEmergency && (
                                            <div className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors border border-red-200 text-red-700 hover:bg-gray-100">
                                                Emergency Service
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="w-full ml-[50%] flex flex-col items-center justify-center py-20 text-center text-gray-500 ">
                            <div className="p-4 bg-gray-100 rounded-full mb-6">
                                <FolderMinus className="w-12 h-12 text-gray-400" />
                            </div>
                            <h3 className="text-xl font-semibold mb-2">No Categories Found</h3>
                            <p className="text-sm text-gray-400">
                                Get started by creating your first service category.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </>
    );
};
export default CategoryListingComponent;
