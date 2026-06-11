import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
    Home,
    Wallet,
    MessageCircle,
    User,
    FileText,
    Shield,
    Bell,
    Search,
    Bookmark,
    LogOut,
    Settings,
    Lock,
    AlertCircle,
    Briefcase,
    FileCheck,
    Menu,
    X,
    ChevronRight,
    Globe,
    User2,
    Settings2,
    ChartAreaIcon,
} from "lucide-react";
import { LogoutManually, LogoutUser, useAppDispatch } from "../../../redux";
import { selectLoaderValue } from "../../../redux/Slices/loadingSlice";
import { useSelector } from "react-redux";
import Card from "../../../components/ui/card";
import Button from "../../../components/ui/Button";
import PolicyModals from "../../../pages/Main/PolicyModals";

// Info Popup Component
const InfoPopup = ({ isOpen, onClose, title, content }) => {
    if (!isOpen) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="bg-white rounded-xl max-w-lg w-full p-6 relative">
                <button onClick={onClose} className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full">
                    <X className="h-5 w-5" />
                </button>
                <h3 className="text-xl font-semibold mb-4">{title}</h3>
                <div className="prose max-w-none">{content}</div>
            </motion.div>
        </motion.div>
    );
};

const ClientDashboard = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [showHowItWorks, setShowHowItWorks] = useState(false);
    const [showHiring, setShowHiring] = useState(false);
    const [showQuotes, setShowQuotes] = useState(false);
    const [showReviews, setShowReviews] = useState(false);
    const [showPrivacyModal, setShowPrivacyModal] = useState(false);
    const [showTermsModal, setShowTermsModal] = useState(false);
    const dispatch = useAppDispatch();
    const isLoading = useSelector(selectLoaderValue);
    const { user, token } = useSelector((state: any) => state.auth);
    
    const stats = [
        {
            icon: <Wallet className="h-6 w-6 text-blue-600" />,
            bgColor: "bg-blue-100",
            label: "Balance",
            value: "$3,292.00",
            description: "Available in wallet",
        },
        {
            icon: <Briefcase className="h-6 w-6 text-green-600" />,
            bgColor: "bg-green-100",
            label: "Jobs",
            value: "54",
            description: "Total posted jobs",
        },
        {
            icon: <FileCheck className="h-6 w-6 text-yellow-600" />,
            bgColor: "bg-yellow-100",
            label: "Complete",
            value: "23",
            description: "Completed orders",
        },
        {
            icon: <AlertCircle className="h-6 w-6 text-purple-600" />,
            bgColor: "bg-purple-100",
            label: "Active",
            value: "30",
            description: "Active orders",
        },
    ];

    const orders = [
        { budget: "$40.00", time: "1 Days", status: "Complete", date: "Dec 26, 2024" },
        { budget: "$533.00", time: "less than a week", status: "Complete", date: "Dec 23, 2024" },
        { budget: "$20.00", time: "1 Days", status: "Complete", date: "Dec 21, 2024" },
    ];

    // const handleLogout = () => {
    //   navigate("/logout");
    // };

    return (
        <>
            <div className="max-w-7xl mx-auto space-y-8 w-full">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">
                    Welcome back, {user?.firstName}!
                  </h1>
                  <p className="text-gray-600 mt-1">
                    Here&apos;s what&apos;s happening with your projects today.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                {stats.map((stat, index) => (
                  <Card color={undefined}
                    key={index}
                    className={`${stat.bgColor} p-6 transition-all hover:shadow-lg w-full`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-gray-900">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-gray-600">
                      {stat.description}
                    </div>
                  </Card>
                ))}
              </div>
              <Card color={undefined} className="overflow-hidden w-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b gap-4 w-full">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Latest Orders
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Track and manage your recent orders
                    </p>
                  </div>
                  <Button className="w-full sm:w-auto">View All Orders</Button>
                </div>
                <div className="p-4 bg-yellow-50 mx-6 w-[calc(100%-48px)]">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-yellow-700">
                      Admin can update payment status for pending transactions
                    </p>
                  </div>
                </div>
                <div className="overflow-x-auto w-full">
                  <div className="inline-block min-w-full align-middle">
                    <table className="min-w-full divide-y divide-gray-200 w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Budget
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Delivery Time
                          </th>
                          <th
                            scope="col"
                            className="hidden md:table-cell px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Status
                          </th>
                          <th
                            scope="col"
                            className="hidden lg:table-cell px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Date
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {orders.map((order, index) => (
                          <tr
                            key={index}
                            className="hover:bg-gray-50 transition-colors"
                          >
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                              {order.budget}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {order.time}
                            </td>
                            <td className="hidden md:table-cell px-6 py-4 whitespace-nowrap">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                {order.status}
                              </span>
                            </td>
                            <td className="hidden lg:table-cell px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                              {order.date}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                              <Button variant="outline" size="sm">
                                View Details
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
              <Card color={undefined} className="overflow-hidden w-full">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-6 border-b gap-4 w-full">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      Latest Jobs
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                      Your active job listings
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full sm:w-auto"
                  >
                    View All Jobs
                  </Button>
                </div>
                <div className="overflow-x-auto w-full">
                  <div className="inline-block min-w-full align-middle">
                    <table className="min-w-full divide-y divide-gray-200 w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th
                            scope="col"
                            className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Title
                          </th>
                          <th
                            scope="col"
                            className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                          >
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {["Job1", "Job2", "Job3", "Job4", "Job5"].map(
                          (job, index) => (
                            <tr
                              key={index}
                              className="hover:bg-gray-50 transition-colors"
                            >
                              <td className="px-6 py-4">
                                <div className="text-sm text-gray-900">
                                  {job}
                                </div>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <Button variant="outline" size="sm">
                                  Edit Job
                                </Button>
                              </td>
                            </tr>
                          )
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </Card>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t mt-auto">
                <div className="max-w-7xl mx-auto px-4 py-4">
                    {/* Mobile Footer */}
                    <div className="flex flex-col sm:hidden">
                        <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center">
                                <Globe className="h-4 w-4 text-gray-500 mr-2" />
                                <span className="text-xs text-gray-600">Loading location...</span>
                            </div>
                            <div className="text-xs text-gray-600">Kokobeo Inc.</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2">
                            <button
                                onClick={() => setShowHowItWorks(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                How it works
                            </button>
                            <button
                                onClick={() => setShowHiring(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                Hire Pro
                            </button>
                            <button
                                onClick={() => setShowQuotes(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                Get quotes
                            </button>
                        </div>
                        <div className="grid grid-cols-3 gap-2 mt-2">
                            <button
                                onClick={() => setShowReviews(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                Reviews
                            </button>
                            <button
                                onClick={() => setShowPrivacyModal(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                Privacy
                            </button>
                            <button
                                onClick={() => setShowTermsModal(true)}
                                className="text-xs text-gray-600 hover:text-gray-900">
                                Terms
                            </button>
                        </div>
                    </div>

                    {/* Desktop Footer */}
                    <div className="hidden sm:flex items-center justify-between text-sm">
                        {/* Left Side */}
                        <div className="flex items-center">
                            <Globe className="h-4 w-4 text-gray-500 mr-2" />
                            <span className="text-gray-600">Loading location...</span>
                        </div>

                        {/* Center */}
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setShowHowItWorks(true)}
                                className="text-gray-600 hover:text-gray-900">
                                How does it work?
                            </button>
                            <button onClick={() => setShowHiring(true)} className="text-gray-600 hover:text-gray-900">
                                Hire your professional
                            </button>
                            <button onClick={() => setShowQuotes(true)} className="text-gray-600 hover:text-gray-900">
                                Get quotes
                            </button>
                            <button onClick={() => setShowReviews(true)} className="text-gray-600 hover:text-gray-900">
                                Reviews
                            </button>
                            <button
                                onClick={() => setShowPrivacyModal(true)}
                                className="text-gray-600 hover:text-gray-900">
                                Privacy
                            </button>
                            <button
                                onClick={() => setShowTermsModal(true)}
                                className="text-gray-600 hover:text-gray-900">
                                Terms
                            </button>
                        </div>

                        {/* Right Side */}
                        <div className="text-gray-600">Kokobeo - Goldman services INC - Register Number 12345</div>
                    </div>
                </div>
            </footer>

            {/* Popups */}
            <InfoPopup
                isOpen={showHowItWorks}
                onClose={() => setShowHowItWorks(false)}
                title="How does it work?"
                content={
                    <div className="space-y-4">
                        <p>Find the perfect professional for your needs:</p>
                        <ul className="list-disc pl-4">
                            <li>Search for professionals in your area</li>
                            <li>Compare multiple quotes</li>
                            <li>Read verified reviews from other customers</li>
                            <li>Choose your preferred professional and get started</li>
                        </ul>
                    </div>
                }
            />

            <InfoPopup
                isOpen={showHiring}
                onClose={() => setShowHiring(false)}
                title="Hire your professional"
                content={
                    <div className="space-y-4">
                        <p>Direct hiring process:</p>
                        <ul className="list-disc pl-4">
                            <li>Browse professional profiles</li>
                            <li>View their experience and certifications</li>
                            <li>Contact them directly</li>
                            <li>Discuss your project details</li>
                            <li>Agree on terms and get started</li>
                        </ul>
                    </div>
                }
            />

            <InfoPopup
                isOpen={showQuotes}
                onClose={() => setShowQuotes(false)}
                title="Get quotes"
                content={
                    <div className="space-y-4">
                        <p>Receive up to 5 quotes from different professionals:</p>
                        <ul className="list-disc pl-4">
                            <li>Submit your request</li>
                            <li>Get multiple quotes</li>
                            <li>Compare prices and services</li>
                            <li>Choose the best offer</li>
                            <li>Provide anonymous feedback to get better offers</li>
                        </ul>
                    </div>
                }
            />

            <InfoPopup
                isOpen={showReviews}
                onClose={() => setShowReviews(false)}
                title="Reviews"
                content={
                    <div className="space-y-4">
                        <p>
                            Once you&apos;ve completed work with your chosen professional, let other customers know
                            about your experience:
                        </p>
                        <ul className="list-disc pl-4">
                            <li>Rate your experience</li>
                            <li>Share detailed feedback</li>
                            <li>Help others make informed decisions</li>
                            <li>Build trust in our community</li>
                        </ul>
                    </div>
                }
            />

            {/* Policy Modals */}
            {showPrivacyModal || showTermsModal ? (
                <PolicyModals
                    showPrivacyModal={showPrivacyModal}
                    showTermsModal={showTermsModal}
                    onClosePrivacy={() => setShowPrivacyModal(false)}
                    onCloseTerms={() => setShowTermsModal(false)}
                />
            ) : null}
        </>
    );
};

export default ClientDashboard;
