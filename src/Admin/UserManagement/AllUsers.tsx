import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Filter, ChevronDown, MoreVertical, Shield,
  UserCheck, UserX, Mail, Phone, MapPin, Calendar,
  Download, Trash2, Edit, Eye, X, CheckCircle, AlertTriangle,
  Users, ArrowUpDown, Ban, Lock, Unlock, AlertCircle,
  UserIcon
} from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/badge";
import AdminHeader from "../../Headers/AdminHeader";
import { useSelector } from "react-redux";
import { getAllUsers, useAppDispatch } from "../../redux";
import { selectLoaderValue } from "../../redux/Slices/loadingSlice";
import { RoleEnum, StatusEnum } from "../../modules/shared/model";
import Spinner from "../../modules/shared/components/Spinner";


const AllUsersPage = () => {
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [userType, setUserType] = useState("all");
  const [status, setStatus] = useState("all");
  const [showUserDetails, setShowUserDetails] = useState(null);
  const [sortBy, setSortBy] = useState("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [limit] = useState(10);
  
  const dispatch = useAppDispatch();
  const isLoading = useSelector(selectLoaderValue);
  const { data: allUsers, totalCount, hasNextPage } = useSelector((state: any) => state.admin.allUsers);

  const getRoleLabel = (id: number) => {
    return RoleEnum[id];
  };

  const getStatusLabel = (id: number) => {
    return StatusEnum[id];
  };

  useEffect(() => {
    getAllUser(currentPage);
  }, [currentPage]);

  const getAllUser = async (page = 1) => {
    try {
      await dispatch(
        getAllUsers({
          page: page,
          limit: 10,
        })
      );
    } catch (err) {
      console.error(err);
    }
  };

  const totalPages = Math.ceil(totalCount / limit);
console.log(totalPages,totalCount,limit);

  const UserDetailsModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.95 }}
          className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="p-6 border-b sticky top-0 bg-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">{user.name}</h2>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <span>ID: {user.id}</span>
                    <span>•</span>
                    <Badge variant={undefined} className={user.status === "active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}>
                      {user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="space-y-4">
              <h3 className="font-medium">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-sm text-gray-500">Email</span>
                  <p className="font-medium">{user.email}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Phone</span>
                  <p className="font-medium">{user.phone}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Location</span>
                  <p className="font-medium">{user.location}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Registration Date</span>
                  <p className="font-medium">{user.registeredDate}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Account Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-500">Total Orders</span>
                  <p className="text-xl font-semibold">{user.orders}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-500">Total Spent</span>
                  <p className="text-xl font-semibold">{user.totalSpent}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-500">Last Login</span>
                  <p className="text-xl font-semibold">{user.lastLogin}</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-500">Profile Completion</span>
                  <p className="text-xl font-semibold">{user.profileCompletion}%</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Verification Status</h3>
              <div className="p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {user.verified ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-medium">
                        {user.verified ? "Verified Account" : "Verification Pending"}
                      </p>
                      <p className="text-sm text-gray-500">
                        {user.verified 
                          ? "This account has completed verification"
                          : "Verification documents are under review"
                        }
                      </p>
                    </div>
                  </div>
                  {!user.verified && (
                    <Button size="sm">Review Documents</Button>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-medium">Account Actions</h3>
              <div className="flex flex-wrap gap-3">
                <Button variant="outline" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Send Email
                </Button>
                <Button variant="outline" className="flex items-center gap-2">
                  <Edit className="h-4 w-4" />
                  Edit Details
                </Button>
                {user.status === "active" ? (
                  <Button variant="outline" className="flex items-center gap-2 text-yellow-600">
                    <Ban className="h-4 w-4" />
                    Suspend Account
                  </Button>
                ) : (
                  <Button variant="outline" className="flex items-center gap-2 text-green-600">
                    <UserCheck className="h-4 w-4" />
                    Activate Account
                  </Button>
                )}
                <Button variant="outline" className="flex items-center gap-2 text-red-600">
                  <Trash2 className="h-4 w-4" />
                  Delete Account
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    );
  };

  return (
    <>
      {isLoading && (
        <div className="fixed left-[50%] top-[40%] z-[1000px]">
          <Spinner color="green" />
        </div>
      )}
      <div className="min-h-screen bg-gray-50 flex flex-col" style={{ textAlign: "left" }}>
        <AdminHeader />
        <main className="flex-1 lg:pl-64 pt-16">
          <div className={`p-6 ${isLoading ? "opacity-25" : "opacity-100"}`}>
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
                  <p className="text-gray-600 mt-1">Manage and monitor all users across the platform</p>
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" className="flex items-center gap-2">
                    <Download className="h-4 w-4" />
                    Export Users
                  </Button>
                </div>
              </div>

              <Card className="overflow-hidden">
                <div className="p-4 border-b">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="relative flex-1 sm:min-w-[300px]">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search users..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-10 pr-4 py-2 border rounded-lg"
                        />
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => setShowFilters(!showFilters)}
                        className="flex items-center gap-2"
                      >
                        <Filter className="h-5 w-5" />
                        Filters
                      </Button>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="px-4 py-2 border rounded-lg"
                      >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="alphabetical">Alphabetical</option>
                      </select>
                    </div>
                  </div>

                  <AnimatePresence>
                    {showFilters && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="mt-4 pt-4 border-t"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              User Type
                            </label>
                            <select
                              value={userType}
                              onChange={(e) => setUserType(e.target.value)}
                              className="w-full px-4 py-2 border rounded-lg"
                            >
                              <option value="all">All Types</option>
                              <option value="client">Clients</option>
                              <option value="professional">Professionals</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Status
                            </label>
                            <select
                              value={status}
                              onChange={(e) => setStatus(e.target.value)}
                              className="w-full px-4 py-2 border rounded-lg"
                            >
                              <option value="all">All Status</option>
                              <option value="active">Active</option>
                              <option value="pending">Pending</option>
                              <option value="suspended">Suspended</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Verification
                            </label>
                            <select
                              className="w-full px-4 py-2 border rounded-lg"
                            >
                              <option value="all">All</option>
                              <option value="verified">Verified</option>
                              <option value="unverified">Unverified</option>
                            </select>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          <input
                            type="checkbox"
                            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedUsers(allUsers.map(user => user.id));
                              } else {
                                setSelectedUsers([]);
                              }
                            }}
                          />
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          User
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Type
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Location
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Joined
                        </th>
                        <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {allUsers.length > 0 && allUsers.map((user) => {
                        const roleId = parseInt(user.role?.id);
                        const statusId = parseInt(user.status?.id);
                        const roleLabel = getRoleLabel(roleId);
                        const statusLabel = getStatusLabel(statusId);
                        const fullName = `${user.firstName} ${user.lastName}`;
                        const registeredDate = new Date(user.createdAt).toLocaleDateString();

                        return (
                          <tr key={user.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input
                                type="checkbox"
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                checked={selectedUsers.includes(user.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedUsers([...selectedUsers, user.id]);
                                  } else {
                                    setSelectedUsers(selectedUsers.filter(id => id !== user.id));
                                  }
                                }}
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center">
                                  <UserIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <div className="ml-4">
                                  <div className="font-medium text-gray-900">{fullName}</div>
                                  <div className="text-sm text-gray-500">{user.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <Badge variant={undefined} className={
                                roleLabel?.includes("professional") 
                                  ? "bg-purple-100 text-purple-700"
                                  : "bg-blue-100 text-blue-700"
                              }>
                                {roleLabel
                                  ?.replaceAll("_", " ")
                                  .replace(/\b\w/g, l => l.toUpperCase())}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="flex items-center">
                                <div className={`h-2.5 w-2.5 rounded-full mr-2 ${
                                  statusLabel === "active" ? "bg-green-500" : "bg-yellow-500"
                                }`} />
                                <span className="capitalize">{statusLabel}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                              <div className="flex items-center text-gray-500">
                                <MapPin className="h-4 w-4 mr-2" />
                                {user.location || "N/A"}
                              </div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                              {registeredDate}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                              <div className="flex items-center gap-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    const enrichedUser = {
                                      ...user,
                                      name: `${user.firstName} ${user.lastName}`,
                                      status: getStatusLabel(parseInt(user.status?.id)),
                                      type: getRoleLabel(parseInt(user.role?.id)),
                                      location: user.location || "N/A",
                                      registeredDate: new Date(user.createdAt).toLocaleDateString(),
                                      orders: 12,
                                      totalSpent: "$500",
                                      lastLogin: "2025-06-01",
                                      profileCompletion: 80,
                                      verified: parseInt(user.status?.id) === StatusEnum.active,
                                    };
                                    setShowUserDetails(enrichedUser);
                                  }}
                                  className="text-blue-600 hover:text-blue-700"
                                >
                                  View Details
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="px-6 py-4 border-t flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-gray-700">
                      Showing {(currentPage - 1) * limit + 1}-{Math.min(currentPage * limit, totalCount)} of {totalCount} users
                    </span>
                    <span className="text-sm text-gray-500">
                      (Page {currentPage} of {totalPages})
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1 || isLoading}
                    >
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => prev + 1)}
                      disabled={currentPage === totalPages || !hasNextPage || isLoading}
                    >
                      Next
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </main>
        <br></br>
        <br></br>
        <br></br>
        <br></br>

        <AnimatePresence>
          {showUserDetails && (
            <UserDetailsModal
              user={showUserDetails}
              onClose={() => setShowUserDetails(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default AllUsersPage;