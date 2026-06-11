import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import {
    BarChart2,
    TrendingUp,
    FileText,
    Download,
    Filter,
    ChevronDown,
    X,
    User,
    Briefcase,
    DollarSign,
    Clock,
    Calendar,
    Search,
    Home,
    MessageCircle,
    Ticket,
    Wallet,
    Settings,
    Star,
    Menu,
    Bell,
    ChevronRight,
    Globe,
    Facebook,
    Twitter,
    Instagram,
    Music,
    User2,
    Settings2,
    Bookmark,
    Shield,
} from "lucide-react";
import { MdReviews } from "react-icons/md";
import SharedHeader4 from "../Headers/SharedHeader4";
import SharedFooter3 from "../Footer/SharedFooter3";
import SharedHeader5 from "../Headers/SharedHeader5";

// Mock user data
const mockUserData = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    profileImage: null,
    company: "Global Solutions Inc.",
    location: "Toronto, ON",
    isVerified: true,
    credits: 150,
    hasSubscription: true,
};

// Mock report data
const mockReports = {
    serviceHistory: [
        {
            id: 1,
            service: "Legal Consultation",
            date: "2024-02-15",
            professional: "Sarah Johnson",
            status: "Completed",
            cost: 200,
        },
        {
            id: 2,
            service: "Business Strategy",
            date: "2024-02-10",
            professional: "Michael Chen",
            status: "Completed",
            cost: 250,
        },
        {
            id: 3,
            service: "Translation Services",
            date: "2024-02-05",
            professional: "Elena Rodriguez",
            status: "In Progress",
            cost: 180,
        },
    ],
    financialOverview: {
        totalSpent: 630,
        monthlyBreakdown: [
            { month: "January 2024", amount: 430 },
            { month: "February 2024", amount: 200 },
        ],
    },
    performanceMetrics: {
        completedServices: 10,
        avgRating: 4.8,
        responseTime: "24 hours",
    },
};

const ReportsPage = () => {
    const [activeTab, setActiveTab] = useState("serviceHistory");
    const [showFilters, setShowFilters] = useState(false);
    const [dateRange, setDateRange] = useState("all");
    const [selectedServiceType, setSelectedServiceType] = useState("all");

    // Filter logic for service history
    const filteredServiceHistory = mockReports.serviceHistory
        .filter(report => {
            if (dateRange === "all") return true;

            const reportDate = new Date(report.date).getTime(); // Convert to timestamp
            const now = Date.now(); // Current timestamp
            const diffInDays = (now - reportDate) / (1000 * 60 * 60 * 24);

            if (dateRange === "30days") return diffInDays <= 30;
            if (dateRange === "90days") return diffInDays <= 90;
            return true;
        })
        .filter(report => selectedServiceType === "all" || report.service === selectedServiceType);

    // Get unique service types for the filter dropdown
    const serviceTypes = ["all", ...Array.from(new Set(mockReports.serviceHistory.map(report => report.service)))];

    // Tab content components
    const ServiceHistoryTab = () => (
        <div className="p-4 bg-white rounded-lg shadow-sm border w-full">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <h3 className="text-lg font-semibold">Service History</h3>
                <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="mt-2 sm:mt-0 flex items-center gap-2 px-3 py-1 text-sm bg-blue-50 text-blue-600 hover:bg-blue-100 rounded transition-colors">
                    <Filter className="h-4 w-4" />
                    {showFilters ? "Hide Filters" : "Show Filters"}
                </button>
            </div>

            <AnimatePresence>
                {showFilters && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mb-4 p-3 bg-gray-50 rounded-lg overflow-hidden">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Date Range</label>
                                <select
                                    value={dateRange}
                                    onChange={e => setDateRange(e.target.value)}
                                    className="w-full p-2 border rounded-lg text-sm">
                                    <option value="all">All Time</option>
                                    <option value="30days">Last 30 Days</option>
                                    <option value="90days">Last 90 Days</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-700 mb-1">Service Type</label>
                                <select
                                    value={selectedServiceType}
                                    onChange={e => setSelectedServiceType(e.target.value)}
                                    className="w-full p-2 border rounded-lg text-sm">
                                    {serviceTypes.map((type, index) => (
                                        <option key={index} value={type}>
                                            {type === "all" ? "All Services" : type}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                    <thead>
                        <tr className="border-b">
                            <th className="py-2 px-2 font-medium text-gray-700">Service</th>
                            <th className="py-2 px-2 font-medium text-gray-700">Date</th>
                            <th className="py-2 px-2 font-medium text-gray-700 hidden md:table-cell">Professional</th>
                            <th className="py-2 px-2 font-medium text-gray-700">Status</th>
                            <th className="py-2 px-2 font-medium text-gray-700">Cost</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredServiceHistory.length > 0 ? (
                            filteredServiceHistory.map(report => (
                                <tr key={report.id} className="border-b last:border-0 hover:bg-gray-50">
                                    <td className="py-2 px-2 text-gray-900">{report.service}</td>
                                    <td className="py-2 px-2 text-gray-600">{report.date}</td>
                                    <td className="py-2 px-2 text-gray-600 hidden md:table-cell">
                                        {report.professional}
                                    </td>
                                    <td className="py-2 px-2">
                                        <span
                                            className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${
                                                report.status === "Completed"
                                                    ? "bg-green-50 text-green-700"
                                                    : "bg-yellow-50 text-yellow-700"
                                            }`}>
                                            {report.status}
                                        </span>
                                    </td>
                                    <td className="py-2 px-2 text-gray-900">${report.cost}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="py-4 text-center text-gray-500">
                                    No services match your selected filters
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
            <button className="mt-4 inline-flex items-center px-3 py-1 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download Report
            </button>
        </div>
    );

    const FinancialOverviewTab = () => (
        <div className="p-4 bg-white rounded-lg shadow-sm border w-full">
            <h3 className="text-lg font-semibold mb-4">Financial Overview</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-3 bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700">Total Spent</p>
                    <p className="text-2xl font-bold text-blue-900">${mockReports.financialOverview.totalSpent}</p>
                </div>
                <div className="md:col-span-3 space-y-3">
                    <p className="text-sm font-medium text-gray-700">Monthly Breakdown</p>
                    {mockReports.financialOverview.monthlyBreakdown.map((item, index) => (
                        <div
                            key={index}
                            className="flex justify-between items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                            <span className="text-sm text-gray-600">{item.month}</span>
                            <span className="text-sm font-medium text-gray-900">${item.amount}</span>
                        </div>
                    ))}
                </div>
            </div>
            <button className="mt-6 inline-flex items-center px-3 py-1 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download Financial Report
            </button>
        </div>
    );

    const PerformanceMetricsTab = () => (
        <div className="p-4 bg-white rounded-lg shadow-sm border w-full">
            <h3 className="text-lg font-semibold mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 text-center">
                    <BarChart2 className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">
                        {mockReports.performanceMetrics.completedServices}
                    </p>
                    <p className="text-sm text-gray-600">Completed Services</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-50 to-orange-50 text-center">
                    <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{mockReports.performanceMetrics.avgRating}</p>
                    <p className="text-sm text-gray-600">Average Rating</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-teal-50 text-center">
                    <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
                    <p className="text-2xl font-bold text-gray-900">{mockReports.performanceMetrics.responseTime}</p>
                    <p className="text-sm text-gray-600">Avg. Response Time</p>
                </div>
            </div>
            <button className="mt-6 inline-flex items-center px-3 py-1 text-sm font-medium border border-gray-300 rounded hover:bg-gray-100 transition-colors">
                <Download className="h-4 w-4 mr-2" />
                Download Performance Report
            </button>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col" style={{ textAlign: "left" }}>
            {/* Header with SharedHeader5 */}
            <header className="sticky top-0 z-50 w-full">
                <SharedHeader5 />
            </header>

            {/* Main Content */}
            <div className="flex-1 p-4 lg:p-6 w-full pb-16 sm:pb-6">
                <main className="max-w-5xl mx-auto">
                    <div className="mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
                        <p className="text-sm text-gray-600 mt-1">
                            View and download your service, financial, and performance reports.
                        </p>
                    </div>

                    {/* Tabs - Horizontal on larger screens */}
                    <div className="mb-6 border-b">
                        <div className="flex flex-wrap -mb-px">
                            <button
                                onClick={() => setActiveTab("serviceHistory")}
                                className={`mr-4 inline-flex items-center px-1 py-3 border-b-2 text-sm font-medium ${
                                    activeTab === "serviceHistory"
                                        ? "border-blue-600 text-blue-600"
                                        : "border-transparent text-gray-600 hover:text-blue-600 hover:border-gray-300"
                                }`}>
                                <FileText className="h-4 w-4 mr-2" />
                                Service History
                            </button>
                            <button
                                onClick={() => setActiveTab("financialOverview")}
                                className={`mr-4 inline-flex items-center px-1 py-3 border-b-2 text-sm font-medium ${
                                    activeTab === "financialOverview"
                                        ? "border-blue-600 text-blue-600"
                                        : "border-transparent text-gray-600 hover:text-blue-600 hover:border-gray-300"
                                }`}>
                                <DollarSign className="h-4 w-4 mr-2" />
                                Financial Overview
                            </button>
                            <button
                                onClick={() => setActiveTab("performanceMetrics")}
                                className={`mr-4 inline-flex items-center px-1 py-3 border-b-2 text-sm font-medium ${
                                    activeTab === "performanceMetrics"
                                        ? "border-blue-600 text-blue-600"
                                        : "border-transparent text-gray-600 hover:text-blue-600 hover:border-gray-300"
                                }`}>
                                <TrendingUp className="h-4 w-4 mr-2" />
                                Performance Metrics
                            </button>
                        </div>
                    </div>

                    {/* Tab Content */}
                    <AnimatePresence mode="wait">
                        {activeTab === "serviceHistory" && (
                            <motion.div
                                key="serviceHistory"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}>
                                <ServiceHistoryTab />
                            </motion.div>
                        )}
                        {activeTab === "financialOverview" && (
                            <motion.div
                                key="financialOverview"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}>
                                <FinancialOverviewTab />
                            </motion.div>
                        )}
                        {activeTab === "performanceMetrics" && (
                            <motion.div
                                key="performanceMetrics"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.2 }}>
                                <PerformanceMetricsTab />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </main>
            </div>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>
            <br></br>

            {/* Footer */}
            <footer className="bg-white border-t mt-auto w-full sm:relative fixed bottom-0 left-0 right-0 z-10">
                <div className="max-w-7xl mx-auto">
                    <SharedFooter3 />
                </div>
            </footer>
        </div>
    );
};

export default ReportsPage;
