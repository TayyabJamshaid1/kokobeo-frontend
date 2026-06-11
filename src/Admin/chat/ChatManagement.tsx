import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search, Filter, ArrowLeft, User, 
  MessageSquare, Clock, Calendar, Phone, 
  Mail, ChevronLeft, ChevronRight, X, Check, 
  Star, FileText, Send, Download, Trash, 
  AlertTriangle, MoreVertical, Bell, Info
} from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/badge";
import { Alert, AlertDescription } from "../../components/ui/alert";

// Mock user data for the admin
const mockAdminData = {
  name: "Admin User",
  email: "admin@kokobeo.com",
  role: "Administrator",
  isVerified: true,
};

// Menu items for the admin
const menuItems = [
  { icon: MessageSquare, label: "Messages", href: "/admin/messages", badge: "28" },
  { icon: Bell, label: "Notifications", href: "/admin/notifications", badge: "5" },
  { icon: FileText, label: "Reports", href: "/admin/reports" },
  { icon: User, label: "Users", href: "/admin/users" }
];

// Mock conversations data
const mockConversations = [
  {
    id: 1,
    professional: {
      id: 101,
      name: "John Smith",
      service: "Emergency Plumbing",
      avatar: "https://i.pravatar.cc/150?img=1",
      isOnline: true,
      lastSeen: "Just now"
    },
    client: {
      id: 201,
      name: "Alice Cooper",
      avatar: "https://i.pravatar.cc/150?img=5",
      isOnline: false,
      lastSeen: "10 minutes ago"
    },
    lastMessage: {
      text: "I&apos;ll be there at 4pm today. Does that work for you?",
      timestamp: "12:34 PM",
      sender: "professional",
      isRead: true
    },
    unreadCount: 0,
    started: "March 2, 2025",
    status: "active",
    serviceType: "emergency",
    rating: 0,
    isFlagged: false
  },
  {
    id: 2,
    professional: {
      id: 102,
      name: "Sarah Johnson",
      service: "Legal Consultation",
      avatar: "https://i.pravatar.cc/150?img=2",
      isOnline: false,
      lastSeen: "3 hours ago"
    },
    client: {
      id: 202,
      name: "Robert Chen",
      avatar: "https://i.pravatar.cc/150?img=6",
      isOnline: true,
      lastSeen: "Just now"
    },
    lastMessage: {
      text: "I&apos;ve sent you the contract review. Please let me know if you have any questions.",
      timestamp: "Yesterday",
      sender: "professional",
      isRead: false
    },
    unreadCount: 3,
    started: "February 28, 2025",
    status: "active",
    serviceType: "standard",
    rating: 0,
    isFlagged: false
  },
  {
    id: 3,
    professional: {
      id: 103,
      name: "Michael Chen",
      service: "Electrical Services",
      avatar: "https://i.pravatar.cc/150?img=3",
      isOnline: true,
      lastSeen: "Just now"
    },
    client: {
      id: 203,
      name: "Emily Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=7",
      isOnline: false,
      lastSeen: "5 hours ago"
    },
    lastMessage: {
      text: "The circuit breaker issue is resolved now. Thank you for your prompt service!",
      timestamp: "March 1",
      sender: "client",
      isRead: true
    },
    unreadCount: 0,
    started: "February 25, 2025",
    status: "completed",
    serviceType: "emergency",
    rating: 4.8,
    isFlagged: false
  },
  {
    id: 4,
    professional: {
      id: 104,
      name: "David Thompson",
      service: "HVAC Services",
      avatar: "https://i.pravatar.cc/150?img=4",
      isOnline: false,
      lastSeen: "1 day ago"
    },
    client: {
      id: 204,
      name: "Maria Lopez",
      avatar: "https://i.pravatar.cc/150?img=8",
      isOnline: false,
      lastSeen: "2 days ago"
    },
    lastMessage: {
      text: "I&apos;m sorry, but this type of language is unacceptable. Please keep conversations professional.",
      timestamp: "February 28",
      sender: "professional",
      isRead: true
    },
    unreadCount: 0,
    started: "February 20, 2025",
    status: "disputed",
    serviceType: "standard",
    rating: 2.5,
    isFlagged: true
  },
  {
    id: 5,
    professional: {
      id: 105,
      name: "Elena Rodriguez",
      service: "Tax Advisory",
      avatar: "https://i.pravatar.cc/150?img=9",
      isOnline: true,
      lastSeen: "Just now"
    },
    client: {
      id: 205,
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?img=10",
      isOnline: false,
      lastSeen: "8 hours ago"
    },
    lastMessage: {
      text: "I&apos;ll need your most recent tax returns to complete the assessment.",
      timestamp: "10:15 AM",
      sender: "professional",
      isRead: true
    },
    unreadCount: 0,
    started: "March 1, 2025",
    status: "active",
    serviceType: "international",
    rating: 0,
    isFlagged: false
  }
];

// Mock messages for conversation details
const generateMockMessages = (conversationId) => {
  const conversation = mockConversations.find(c => c.id === conversationId);
  
  if (!conversation) return [];
  
  const { professional, client } = conversation;
  
  const messages = [
    {
      id: 1,
      text: `Hello, I need assistance with a ${professional.service} issue.`,
      timestamp: "10:30 AM",
      sender: "client",
      senderName: client.name,
      senderAvatar: client.avatar,
      isRead: true
    },
    {
      id: 2,
      text: `Hi ${client.name}, I&apos;d be happy to help. Could you please describe the issue in more detail?`,
      timestamp: "10:32 AM",
      sender: "professional",
      senderName: professional.name,
      senderAvatar: professional.avatar,
      isRead: true
    },
    {
      id: 3,
      text: "I have a leaking pipe under my kitchen sink that needs immediate attention.",
      timestamp: "10:35 AM",
      sender: "client",
      senderName: client.name,
      senderAvatar: client.avatar,
      isRead: true
    },
    {
      id: 4,
      text: "I understand. Is there active water flowing or just a slow drip?",
      timestamp: "10:38 AM",
      sender: "professional",
      senderName: professional.name,
      senderAvatar: professional.avatar,
      isRead: true
    },
    {
      id: 5,
      text: "It&apos;s a slow but steady drip. I&apos;ve placed a bucket underneath for now.",
      timestamp: "10:40 AM",
      sender: "client",
      senderName: client.name,
      senderAvatar: client.avatar,
      isRead: true
    },
    {
      id: 6,
      text: "That&apos;s good. I have availability this afternoon. Would 4pm work for you?",
      timestamp: "10:45 AM",
      sender: "professional",
      senderName: professional.name,
      senderAvatar: professional.avatar,
      isRead: true
    },
    {
      id: 7,
      text: "4pm works perfectly for me. How much will this cost?",
      timestamp: "11:00 AM",
      sender: "client",
      senderName: client.name,
      senderAvatar: client.avatar,
      isRead: true
    },
    {
      id: 8,
      text: "The service call is $80, and then it depends on the parts needed. I&apos;ll provide a full estimate when I see the issue.",
      timestamp: "11:05 AM",
      sender: "professional",
      senderName: professional.name,
      senderAvatar: professional.avatar,
      isRead: true
    },
    {
      id: 9,
      text: "That sounds reasonable. I&apos;ll see you at 4pm. My address is 123 Main St, Apartment 4B.",
      timestamp: "11:10 AM",
      sender: "client",
      senderName: client.name,
      senderAvatar: client.avatar,
      isRead: true
    },
    {
      id: 10,
      text: "I&apos;ll be there at 4pm today. Does that work for you?",
      timestamp: "12:34 PM",
      sender: "professional",
      senderName: professional.name,
      senderAvatar: professional.avatar,
      isRead: conversation.lastMessage.isRead
    }
  ];
  
  return messages;
};

// Chat Management Component
const ChatManagement = () => {
  // State management
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [conversationMessages, setConversationMessages] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [serviceTypeFilter, setServiceTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  const [selectedDateRange, setSelectedDateRange] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedMessageActions, setSelectedMessageActions] = useState(null);
  const [adminNote, setAdminNote] = useState("");
  const [isMobile, setIsMobile] = useState(false);
  
  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize(); // Set initial value
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Load messages when a conversation is selected
  useEffect(() => {
    if (selectedConversation) {
      const messages = generateMockMessages(selectedConversation.id);
      setConversationMessages(messages);
    }
  }, [selectedConversation]);

  // Filter conversations based on search and filters
  const filteredConversations = mockConversations.filter(conversation => {
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      conversation.professional.name.toLowerCase().includes(searchLower) ||
      conversation.client.name.toLowerCase().includes(searchLower) ||
      conversation.professional.service.toLowerCase().includes(searchLower) ||
      conversation.lastMessage.text.toLowerCase().includes(searchLower);
    
    const matchesStatus = 
      statusFilter === "all" || 
      conversation.status === statusFilter;
    
    const matchesServiceType = 
      serviceTypeFilter === "all" || 
      conversation.serviceType === serviceTypeFilter;
    
    return matchesSearch && matchesStatus && matchesServiceType;
  });

  // Sort filtered conversations
  const sortedConversations = [...filteredConversations].sort((a, b) => {
    switch (sortBy) {
      case "recent":
        return b.id - a.id;
      case "unread":
        return b.unreadCount - a.unreadCount;
      case "flagged":
        return b.isFlagged ? -1 : a.isFlagged ? 1 : 0;
      default:
        return 0;
    }
  });

  // Get status badge variant
  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return { variant: "default", className: "bg-green-50 text-green-700" };
      case "completed":
        return { variant: "default", className: "bg-blue-50 text-blue-700" };
      case "disputed":
        return { variant: "default", className: "bg-red-50 text-red-700" };
      default:
        return { variant: "default", className: "bg-gray-50 text-gray-700" };
    }
  };

  // Get service type badge
  const getServiceBadge = (type) => {
    switch (type) {
      case "emergency":
        return { variant: "default", className: "bg-red-50 text-red-700" };
      case "standard":
        return { variant: "default", className: "bg-blue-50 text-blue-700" };
      case "international":
        return { variant: "default", className: "bg-purple-50 text-purple-700" };
      default:
        return { variant: "default", className: "bg-gray-50 text-gray-700" };
    }
  };

  // Handle message actions
  const handleMessageAction = (action, messageId) => {
    console.log(`Action: ${action}, Message ID: ${messageId}`);
    setSelectedMessageActions(null);
  };

  // Render conversation item
  const renderConversationItem = (conversation) => (
    <div 
      key={conversation.id}
      onClick={() => setSelectedConversation(conversation)}
      className={`border-b last:border-b-0 p-3 sm:p-4 hover:bg-gray-50 cursor-pointer ${
        selectedConversation?.id === conversation.id ? "bg-blue-50" : ""
      }`}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1 sm:mb-2 gap-2 sm:gap-4"  style={{ textAlign: "left" }}>
        <div className="flex items-center gap-2 sm:gap-3 flex-1">
          <div className="relative">
            <img 
              src={conversation.professional.avatar} 
              alt={conversation.professional.name}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
            />
            {conversation.professional.isOnline && (
              <span className="absolute bottom-0 right-0 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 border-2 border-white rounded-full"></span>
            )}
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm sm:text-base truncate max-w-[120px] sm:max-w-[180px] md:max-w-none">{conversation.professional.name}</div>
            <div className="text-xs sm:text-sm text-gray-500 truncate max-w-[120px] sm:max-w-[180px] md:max-w-none">{conversation.professional.service}</div>
          </div>
        </div>
        <div className="flex flex-col sm:items-end gap-1">
          <span className="text-xs text-gray-500">{conversation.lastMessage.timestamp}</span>
          {conversation.unreadCount > 0 && (
            <span className="mt-1 px-1.5 sm:px-2 py-0.5 bg-blue-600 text-white text-xs rounded-full">
              {conversation.unreadCount}
            </span>
          )}
        </div>
      </div>
      
      <div className="flex flex-wrap flex-col sm:flex-row justify-between items-center mt-1 sm:mt-2 gap-y-1 gap-x-2">
        <div className="flex items-center gap-1 sm:gap-2 flex-1">
          <div className="relative">
            <img 
              src={conversation.client.avatar} 
              alt={conversation.client.name}
              className="w-5 h-5 sm:w-6 sm:h-6 rounded-full object-cover"
            />
            {conversation.client.isOnline && (
              <span className="absolute bottom-0 right-0 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 border border-white rounded-full"></span>
            )}
          </div>
          <span className="text-xs sm:text-sm text-gray-600 truncate max-w-[80px] sm:max-w-[140px] md:max-w-none">{conversation.client.name}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1 sm:gap-2">
          <Badge {...getStatusBadge(conversation.status)} className="text-xs">
            {conversation.status.charAt(0).toUpperCase() + conversation.status.slice(1)}
          </Badge>
          <Badge {...getServiceBadge(conversation.serviceType)} className="text-xs">
            {conversation.serviceType.charAt(0).toUpperCase() + conversation.serviceType.slice(1)}
          </Badge>
          {conversation.isFlagged && (
            <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 text-red-500" />
          )}
        </div>
      </div>
      
      <div className="mt-1 sm:mt-2">
        <p className="text-xs sm:text-sm text-gray-600 line-clamp-1">
          <span className="font-medium">
            {conversation.lastMessage.sender === "professional" 
              ? conversation.professional.name.split(" ")[0] 
              : conversation.client.name.split(" ")[0]
            }:
          </span> {conversation.lastMessage.text}
        </p>
      </div>
    </div>
  );

  // Render messages in conversation
  const renderMessage = (message) => {
    const isAdmin = false; // In a real app, determine if the current user is an admin
    const isClient = message.sender === "client";
    const isProfessional = message.sender === "professional";
    
    return (
      <div 
        key={message.id} 
        className={`flex ${isClient ? "justify-start" : "justify-end"} mb-3 sm:mb-4 relative group`}
      >
        <div className="flex items-start max-w-[80%] sm:max-w-[75%]"  style={{ textAlign: "left" }}>
          {isClient && (
            <div className="mr-2 mt-1">
              <img 
                src={message.senderAvatar} 
                alt={message.senderName}
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
              />
            </div>
          )}
          
          <div>
            {(isClient || isProfessional) && (
              <div className="text-xs text-gray-500 mb-1">
                {message.senderName} • {message.timestamp}
              </div>
            )}
            
            <div 
              className={`px-3 py-2 sm:px-4 sm:py-2 rounded-lg ${
                isClient 
                  ? "bg-gray-100 text-gray-900"
                  : "bg-blue-600 text-white"
              }`}
            >
              <p className="text-xs sm:text-sm whitespace-pre-wrap">{message.text}</p>
            </div>
          </div>
          
          {isProfessional && (
            <div className="ml-2 mt-1">
              <img 
                src={message.senderAvatar} 
                alt={message.senderName}
                className="w-6 h-6 sm:w-8 sm:h-8 rounded-full object-cover"
              />
            </div>
          )}
        </div>
        
        {/* Message actions for admin */}
        <div className="absolute top-0 right-0 opacity-0 group-hover:opacity-100 mr-2">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setSelectedMessageActions(message.id);
            }}
            className="p-1 hover:bg-gray-200 rounded-full"
          >
            <MoreVertical className="h-3 w-3 sm:h-4 sm:w-4 text-gray-500" />
          </button>
          
          {selectedMessageActions === message.id && (
            <div className="absolute right-0 mt-1 w-32 sm:w-40 bg-white rounded-md shadow-lg z-10 border">
              <div className="py-1">
                <button 
                  onClick={() => handleMessageAction("flag", message.id)}
                  className="flex items-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-left text-gray-700 hover:bg-gray-100"
                >
                  <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-red-500" />
                  Flag message
                </button>
                <button 
                  onClick={() => handleMessageAction("download", message.id)}
                  className="flex items-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-left text-gray-700 hover:bg-gray-100"
                >
                  <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-2 text-gray-500" />
                  Download
                </button>
                <button 
                  onClick={() => handleMessageAction("delete", message.id)}
                  className="flex items-center w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-left text-red-600 hover:bg-gray-100"
                >
                  <Trash className="h-3 w-3 sm:h-4 sm:w-4 mr-2" />
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Close conversation detail view and return to list
  const handleBackToList = () => {
    setSelectedConversation(null);
    setConversationMessages([]);
    setAdminNote("");
  };

  // Handle conversation actions
  const handleConversationAction = (action) => {
    console.log(`Conversation action: ${action}`, selectedConversation);
    // In a real app, implement these actions
  };

  // Handle back to admin dashboard (previous page in history)
  const handleBackToDashboard = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
      <main className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8">
        <div className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-4">
          <Button
            onClick={handleBackToDashboard}
            className="p-1 sm:p-2 hover:bg-gray-100 rounded-lg"
            variant="ghost"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5 text-gray-600" />
          </Button>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">Chat Management</h1>
        </div>
        <p className="text-sm sm:text-base text-gray-600 ml-8 sm:ml-10">
          View and manage conversations between clients and professionals
        </p>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 h-full">
            {/* Conversations List */}
            <div className={`border-r ${selectedConversation && !isMobile ? "hidden lg:block" : selectedConversation ? "hidden" : "block"}`}>
              {/* Search and Filters */}
              <div className="p-3 sm:p-4 border-b">
                <div className="relative mb-3 sm:mb-4">
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
                  />
                  <Search className="absolute left-3 top-2.5 text-gray-400 h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-center mb-3 sm:mb-4 gap-2">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-blue-600"
                  >
                    <Filter className="h-3 w-3 sm:h-4 sm:w-4" />
                    {showFilters ? "Hide Filters" : "Show Filters"}
                  </button>
                  
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full sm:w-auto text-xs sm:text-sm border rounded-md px-2 sm:px-3 py-1"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="unread">Unread First</option>
                    <option value="flagged">Flagged First</option>
                  </select>
                </div>
                
                {showFilters && (
                  <div className="space-y-3 sm:space-y-4 pb-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                          Status
                        </label>
                        <select
                          value={statusFilter}
                          onChange={(e) => setStatusFilter(e.target.value)}
                          className="w-full rounded-lg border-gray-300 shadow-sm text-xs sm:text-sm py-1.5 sm:py-2"
                        >
                          <option value="all">All Statuses</option>
                          <option value="active">Active</option>
                          <option value="completed">Completed</option>
                          <option value="disputed">Disputed</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                          Service Type
                        </label>
                        <select
                          value={serviceTypeFilter}
                          onChange={(e) => setServiceTypeFilter(e.target.value)}
                          className="w-full rounded-lg border-gray-300 shadow-sm text-xs sm:text-sm py-1.5 sm:py-2"
                        >
                          <option value="all">All Services</option>
                          <option value="emergency">Emergency</option>
                          <option value="standard">Standard</option>
                          <option value="international">International</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Date Range
                      </label>
                      <select
                        value={selectedDateRange}
                        onChange={(e) => setSelectedDateRange(e.target.value)}
                        className="w-full rounded-lg border-gray-300 shadow-sm text-xs sm:text-sm py-1.5 sm:py-2"
                      >
                        <option value="all">All Time</option>
                        <option value="today">Today</option>
                        <option value="week">This Week</option>
                        <option value="month">This Month</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Conversations List */}
              <div className="divide-y overflow-y-auto max-h-[50vh] sm:max-h-[60vh] md:max-h-[70vh]">
                {sortedConversations.length > 0 ? (
                  sortedConversations.map(renderConversationItem)
                ) : (
                  <div className="p-4 sm:p-8 text-center text-gray-500 text-sm sm:text-base">
                    No conversations found matching your filters.
                  </div>
                )}
              </div>

              {/* Pagination */}
              <div className="p-3 sm:p-4 border-t flex justify-center gap-1 sm:gap-2 items-center">
                <button
                  className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                
                <span className="px-2 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm text-gray-600">
                  Page {currentPage} of {Math.max(1, Math.ceil(sortedConversations.length / 10))}
                </span>
                
                <button
                  className="p-1 sm:p-2 rounded-lg hover:bg-gray-100 disabled:opacity-50"
                  disabled={currentPage >= Math.ceil(sortedConversations.length / 10) || sortedConversations.length === 0}
                  onClick={() => setCurrentPage(Math.min(Math.ceil(sortedConversations.length / 10) || 1, currentPage + 1))}
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </div>
            </div>

            {/* Conversation Detail */}
            <div className={`lg:col-span-2 ${!selectedConversation ? "hidden lg:flex lg:items-center lg:justify-center" : "block"}`}>
              {selectedConversation ? (
                <div className="flex flex-col h-full">
                  {/* Conversation Header */}
                  <div className="p-3 sm:p-4 border-b flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
                    <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto">
                      <button
                        onClick={handleBackToList}
                        className="p-1 sm:p-2 hover:bg-gray-100 rounded-lg lg:hidden"
                      >
                        <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                      </button>
                      
                      <div className="flex items-center gap-2 sm:gap-3 flex-1">
                        <div className="flex -space-x-2">
                          <img 
                            src={selectedConversation.professional.avatar}
                            alt={selectedConversation.professional.name}
                            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white"
                          />
                          <img 
                            src={selectedConversation.client.avatar}
                            alt={selectedConversation.client.name}
                            className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-white"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-medium text-sm sm:text-base truncate max-w-[150px] sm:max-w-none">
                            {selectedConversation.professional.name} & {selectedConversation.client.name}
                          </h3>
                          <div className="flex items-center text-xs sm:text-sm text-gray-500 flex-wrap gap-1 sm:gap-2">
                            <span className="truncate max-w-[100px] sm:max-w-none">{selectedConversation.professional.service}</span>
                            <span className="mx-1 sm:mx-2">•</span>
                            <span>Started {selectedConversation.started}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 sm:gap-2">
                      <Badge {...getStatusBadge(selectedConversation.status)} className="text-xs">
                        {selectedConversation.status.charAt(0).toUpperCase() + selectedConversation.status.slice(1)}
                      </Badge>
                      <div className="relative">
                        <button
                          onClick={() => console.log("Open actions menu")}
                          className="p-1 sm:p-2 hover:bg-gray-100 rounded-full"
                        >
                          <MoreVertical className="h-4 w-4 sm:h-5 sm:w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Action buttons for admin */}
                  <div className="p-2 sm:p-3 border-b bg-gray-50 flex flex-wrap gap-1 sm:gap-2">
                    <Button
                      variant="outline"
                      className="text-xs sm:text-sm w-full sm:w-auto"
                      onClick={() => handleConversationAction("download")}
                    >
                      <Download className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      Export Chat
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="text-xs sm:text-sm w-full sm:w-auto"
                      onClick={() => handleConversationAction("monitor")}
                    >
                      <AlertTriangle className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2 text-yellow-500" />
                      Flag for Monitoring
                    </Button>
                    
                    <Button
                      variant="outline"
                      className="text-xs sm:text-sm w-full sm:w-auto text-red-600"
                      onClick={() => handleConversationAction("block")}
                    >
                      <X className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                      Block Conversation
                    </Button>
                  </div>
                  
                  {/* Messages Container */}
                  <div className="flex-1 p-3 sm:p-4 overflow-y-auto max-h-[40vh] sm:max-h-[50vh] md:max-h-[60vh]">
                    {conversationMessages.map(renderMessage)}
                  </div>
                  
                  {/* Admin Notes Section */}
                  <div className="p-3 sm:p-4 border-t bg-gray-50">
                    <div className="mb-2 sm:mb-3">
                      <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1">
                        Admin Notes
                      </label>
                      <textarea
                        value={adminNote}
                        onChange={(e) => setAdminNote(e.target.value)}
                        placeholder="Add private notes about this conversation..."
                        className="w-full p-2 border rounded-lg text-xs sm:text-sm"
                        rows={2}
                      />
                    </div>
                    
                    <div className="flex flex-col sm:flex-row justify-between gap-2">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Button
                          variant="outline"
                          className="text-xs sm:text-sm w-full sm:w-auto"
                          onClick={() => console.log("Save notes", adminNote)}
                        >
                          Save Notes
                        </Button>
                      </div>
                      
                      <div className="flex items-center gap-1 sm:gap-2">
                        <Button
                          className="text-xs sm:text-sm bg-blue-600 text-white w-full sm:w-auto"
                          onClick={() => console.log("Send message as admin")}
                        >
                          <Send className="h-3 w-3 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                          Send Admin Message
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center p-6 sm:p-8">
                  <MessageSquare className="h-10 w-10 sm:h-12 sm:w-12 text-gray-300 mx-auto mb-3 sm:mb-4" />
                  <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1 sm:mb-2">No conversation selected</h3>
                  <p className="text-xs sm:text-sm text-gray-500 max-w-md mx-auto">
                    Select a conversation from the list to view details, monitor communications, and take administrative actions if needed.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-6 sm:mt-8">
          <Card className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1 sm:mb-2">Active Conversations</h3>
            <div className="flex justify-between items-center">
              <p className="text-lg sm:text-2xl font-bold text-gray-900">28</p>
              <MessageSquare className="h-6 w-6 sm:h-8 sm:w-8 text-blue-100" />
            </div>
            <p className="text-xs sm:text-sm text-green-600 mt-1 sm:mt-2">
              <span className="font-medium">↑ 14%</span> from last week
            </p>
          </Card>
          
          <Card className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1 sm:mb-2">Flagged Conversations</h3>
            <div className="flex justify-between items-center">
              <p className="text-lg sm:text-2xl font-bold text-gray-900">3</p>
              <AlertTriangle className="h-6 w-6 sm:h-8 sm:w-8 text-red-100" />
            </div>
            <p className="text-xs sm:text-sm text-red-600 mt-1 sm:mt-2">
              <span className="font-medium">↑ 2</span> new since yesterday
            </p>
          </Card>
          
          <Card className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1 sm:mb-2">Avg. Response Time</h3>
            <div className="flex justify-between items-center">
              <p className="text-lg sm:text-2xl font-bold text-gray-900">15m</p>
              <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-green-100" />
            </div>
            <p className="text-xs sm:text-sm text-green-600 mt-1 sm:mt-2">
              <span className="font-medium">↓ 22%</span> from last month
            </p>
          </Card>
          
          <Card className="p-3 sm:p-4">
            <h3 className="text-xs sm:text-sm font-medium text-gray-500 mb-1 sm:mb-2">Avg. Rating</h3>
            <div className="flex justify-between items-center">
              <div className="flex items-center">
                <p className="text-lg sm:text-2xl font-bold text-gray-900 mr-1 sm:mr-2">4.8</p>
                <Star className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-400 fill-current" />
              </div>
              <Star className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-100" />
            </div>
            <p className="text-xs sm:text-sm text-green-600 mt-1 sm:mt-2">
              <span className="font-medium">↑ 0.2</span> from last quarter
            </p>
          </Card>
        </div>

        {/* Help Section */}
        <div className="mt-6 sm:mt-8">
          <Alert className="bg-blue-50 border-blue-200">
            <div className="flex gap-2 sm:gap-3 items-start">
              <Info className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600 mt-0.5" />
              <AlertDescription className="text-blue-700">
                <p className="font-medium text-xs sm:text-sm mb-1">Admin Chat Management Guide</p>
                <p className="text-xs sm:text-sm">
                  This panel lets you monitor conversations, intervene when necessary, flag problematic messages, and assist with dispute resolution. For training on handling specific situations, check the Admin Knowledge Base.
                </p>
              </AlertDescription>
            </div>
          </Alert>
        </div>
      </main>
    </div>
  );
};

export default ChatManagement;