import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Home, Wallet, MessageCircle, User, FileText, Shield, 
  Bell, Search, Bookmark, LogOut, Settings, Lock, 
  AlertCircle, Briefcase, FileCheck, Menu, X, ChevronRight, 
  Globe, Facebook, Twitter, Instagram, Music, User2, 
  Settings2, ChartAreaIcon, Star, UserCheck
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/badge";
import { Avatar } from "../components/ui/avatar";
import PolicyModals from "../components/ui/PolicyModals";
import SharedHeader5 from "../Headers/SharedHeader5";
import SharedFooter3 from "../Footer/SharedFooter3";
import { MdReviews } from "react-icons/md";
import AdminHeader from "../Headers/AdminHeader";

const Favorites2 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [activeTab, setActiveTab] = useState("professionals");

  // Sample data for favorite professionals
  const favoriteProfessionals = [
    {
      id: "pro1",
      name: "Sarah Johnson",
      avatar: "https://i.pravatar.cc/150?img=32",
      profession: "Web Developer",
      rating: 4.9,
      totalJobs: 87,
      location: "London, UK",
      isOnline: true,
      tags: ["Frontend", "React", "UI/UX"]
    },
    {
      id: "pro2",
      name: "Michael Chang",
      avatar: "https://i.pravatar.cc/150?img=12",
      profession: "Graphic Designer",
      rating: 4.7,
      totalJobs: 64,
      location: "Toronto, Canada",
      isOnline: false,
      tags: ["Logo Design", "Branding", "Illustrations"]
    },
    {
      id: "pro3",
      name: "Elena Rodriguez",
      avatar: "https://i.pravatar.cc/150?img=5",
      profession: "Content Writer",
      rating: 4.8,
      totalJobs: 45,
      location: "Barcelona, Spain",
      isOnline: true,
      tags: ["Copywriting", "Blog Posts", "SEO"]
    },
    {
      id: "pro4",
      name: "James Wilson",
      avatar: "https://i.pravatar.cc/150?img=53",
      profession: "Mobile Developer",
      rating: 4.6,
      totalJobs: 51,
      location: "Sydney, Australia",
      isOnline: false,
      tags: ["iOS", "Android", "Flutter"]
    },
    {
      id: "pro5",
      name: "Aisha Patel",
      avatar: "https://i.pravatar.cc/150?img=9",
      profession: "Digital Marketer",
      rating: 4.9,
      totalJobs: 72,
      location: "Mumbai, India",
      isOnline: true,
      tags: ["Social Media", "PPC", "Analytics"]
    }
  ];

  // Sample data for favorite clients
  const favoriteClients = [
    {
      id: "client1",
      name: "Tech Innovations Inc.",
      avatar: "https://i.pravatar.cc/150?img=60",
      industry: "Software Development",
      totalProjects: 34,
      location: "San Francisco, USA",
      isActive: true,
      projectTypes: ["Web Applications", "Mobile Apps", "Enterprise Software"]
    },
    {
      id: "client2",
      name: "Global Media Group",
      avatar: "https://i.pravatar.cc/150?img=61",
      industry: "Media & Entertainment",
      totalProjects: 27,
      location: "New York, USA",
      isActive: true,
      projectTypes: ["Content Creation", "Digital Marketing", "Video Production"]
    },
    {
      id: "client3",
      name: "EcoSolutions",
      avatar: "https://i.pravatar.cc/150?img=62",
      industry: "Environmental Services",
      totalProjects: 19,
      location: "Berlin, Germany",
      isActive: false,
      projectTypes: ["Sustainability Reports", "Green Marketing", "Research"]
    },
    {
      id: "client4",
      name: "FastRetail",
      avatar: "https://i.pravatar.cc/150?img=63",
      industry: "E-commerce",
      totalProjects: 42,
      location: "Tokyo, Japan",
      isActive: true,
      projectTypes: ["Online Store Development", "Product Photography", "Marketplace Integration"]
    }
  ];

  const sidebarItems = [
    {
      icon: <Home className="h-5 w-5" />,
      label: "Dashboard",
      path: "/clients",
      align: "center"
    },
    {
      icon: <Star className="h-5 w-5" />,
      label: "My Favorites",
      path: "/favorites",
      align: "center"
    },
    {
      icon: <FileText className="h-5 w-5" />,
      label: "Find Local Professionals",
      path: "/local-professionals",
      align: "center"
    },
    {
      icon: <Globe className="h-5 w-5" />,
      label: "Find International Professionals",
      path: "/professional-international",
      align: "center"
    },
    {
      icon: <Briefcase className="h-5 w-5" />,
      label: "Post a Job: Local",
      path: "/",
      align: "center"
    },
    {
      icon: <Briefcase className="h-5 w-5" />,
      label: "Post a Job: International",
      path: "/internationalhompage",
      align: "left"
    },
    {
      icon: <User2 className="h-5 w-5" />,
      label: "My Profile",
      path: "/client/profile",
      align: "left"
    },
    {
      icon: <Settings2 className="h-5 w-5" />,
      label: "Settings",
      path: "/client/settings",
      align: "left"
    },
    {
      icon: <MessageCircle className="h-5 w-5" />,
      label: "Messages",
      path: "/client/MessageAndVideoCall",
      align: "left"
    },
    {
      icon: <FileCheck className="h-5 w-5" />,
      label: "My Orders",
      path: "/client/myorders",
      align: "left"
    },
    {
      icon: <MdReviews className="h-5 w-5" />,
      label: "Reviews",
      path: "/client/reviews",
      align: "left"
    },
    {
      icon: <Wallet className="h-5 w-5" />,
      label: "Wallet",
      path: "/client/Wallet",
      align: "left"
    },
    {
      icon: <Shield className="h-5 w-5" />,
      label: "Support",
      path: "/client/support",
      align: "left"
    },
    {
      icon: <LogOut className="h-5 w-5" />,
      label: "Log Out",
      path: "/logout",
      align: "left"
    }
  ];

  const StoreLinks = () => (
    <div className="flex justify-center gap-2 pt-6 px-4">
      <a
        href="https://play.google.com/store/apps/details?id=com.kokobeo"
        className="w-1/2"
      >
        <img
          src="https://texttofloss.com/wp-content/uploads/2021/01/Google-Play-Store-Button.png"
          alt="Get it on Google Play"
          className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
          style={{ maxWidth: "120px" }}
        />
      </a>
      <a href="https://apps.apple.com/app/kokobeo" className="w-1/2">
        <img
          src="https://e7.pngegg.com/pngimages/422/842/png-clipart-apple-store-logo-app-store-android-google-play-get-started-now-button-text-logo.png"
          alt="Download on App Store"
          className="w-full h-auto rounded-md hover:opacity-90 transition-opacity"
          style={{ maxWidth: "120px" }}
        />
      </a>
    </div>
  );
  
  const SocialIcons = () => (
    <div className="flex justify-center space-x-4 pt-4 px-4 pb-6">
      <a
        href="https://web.facebook.com/profile.php?id=61567111596784"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
          <Facebook className="h-5 w-5 text-white" />
        </div>
      </a>
      <a
        href="https://www.instagram.com/serviceskokobeo/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
          <Instagram className="h-5 w-5 text-white" />
        </div>
      </a>
      <a
        href="https://x.com/Alldresskokobeo"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center overflow-hidden">
          <Twitter className="h-5 w-5 text-white" />
        </div>
      </a>
      <a
        href="https://www.tiktok.com/@alldresskokobeo"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center overflow-hidden">
          <Music className="h-5 w-5 text-white" />
        </div>
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
      {/* Fixed Header */}
      <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16 w-full">
        <AdminHeader />
      </div>

      <div className="flex min-h-[calc(100vh-64px)] pt-16">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r overflow-y-auto h-[calc(100vh-64px)]">
          <nav className="p-4 space-y-1 h-full flex flex-col">
            <div className="flex-1 overflow-y-auto">
              {sidebarItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                    location.pathname === item.path
                      ? "text-blue-600 bg-blue-50 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  } ${
                    item.align === "center" ? "justify-center-important" : ""
                  }`}
                >
                  <span
                    className="flex items-center gap-3"
                    style={
                      item.align === "center"
                        ? { justifyContent: "center !important" }
                        : { justifyContent: "flex-start" }
                    }
                  >
                    {item.icon}
                    {item.label}
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-auto">
              <StoreLinks />
              <SocialIcons />
            </div>
          </nav>
        </aside>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                className="fixed inset-y-0 left-0 w-full max-w-xs bg-white shadow-xl z-50 lg:hidden overflow-y-auto h-[calc(100vh-64px)]"
              >
                <div className="p-4 h-full flex flex-col">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <img
                        src="https://assests.netlify.app/assets/images/logo.png"
                        alt="Logo"
                        className="h-8 w-8"
                      />
                      <span className="text-blue-600 text-lg font-bold">
                        Kokobeo
                      </span>
                    </div>
                    <button
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    >
                      <X className="h-6 w-6" />
                    </button>
                  </div>
                  <nav className="space-y-1 flex-1 overflow-y-auto">
                    {sidebarItems.map((item, index) => (
                      <Link
                        key={index}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-colors ${
                          location.pathname === item.path
                            ? "text-blue-600 bg-blue-50 font-medium"
                            : "text-gray-600 hover:bg-gray-50"
                        } ${
                          item.align === "center" ? "justify-center-important" : ""
                        }`}
                        style={
                          item.align === "center"
                            ? { justifyContent: "center !important" }
                            : { justifyContent: "flex-start" }
                        }
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <span className="flex items-center gap-3">
                          {item.icon}
                          {item.label}
                        </span>
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto">
                    <StoreLinks />
                    <SocialIcons />
                  </div>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <div className="flex-1 w-full lg:pl-64">
          <main className="p-4 lg:p-8 overflow-y-auto h-[calc(100vh-64px)] w-full">
            <div className="max-w-7xl mx-auto space-y-8 w-full">
              {/* Page Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 w-full">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">My Favorites</h1>
                  <p className="text-gray-600 mt-1">
                    Keep track of your preferred professionals and clients
                  </p>
                </div>
                <div className="flex items-center gap-2 lg:hidden">
                  {/* <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => setIsMobileMenuOpen(true)}
                  >
                    <Menu className="h-5 w-5 mr-2" />
                    Menu
                  </Button> */}
                </div>
              </div>

              {/* Manual Tabs Container */}
              <Card className="overflow-hidden w-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-600 w-full max-w-md grid grid-cols-2">
                    <button
                      onClick={() => setActiveTab("professionals")}
                      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                        activeTab === "professionals"
                          ? "bg-white text-gray-900 shadow-sm"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      <UserCheck className="h-4 w-4 mr-2" />
                      Favorite Professionals
                    </button>
                    <button
                      onClick={() => setActiveTab("clients")}
                      className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium transition-all ${
                        activeTab === "clients"
                          ? "bg-white text-gray-900 shadow-sm"
                          : "text-gray-600 hover:text-gray-900"
                      }`}
                    >
                      <Briefcase className="h-4 w-4 mr-2" />
                      Favorite Clients
                    </button>
                  </div>
                  <Button variant="outline" size="sm" className="hidden md:flex">
                    <Star className="h-4 w-4 mr-2" />
                    Manage Favorites
                  </Button>
                </div>

                {/* Professionals Tab Content */}
                {activeTab === "professionals" && (
                  <>
                    <div className="p-4 bg-blue-50 flex items-center gap-3">
                      <Search className="h-5 w-5 text-blue-600" />
                      <p className="text-sm text-blue-700">
                        These are professionals you&apos;ve favorited for quick access to their services
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                      {favoriteProfessionals.length > 0 ? (
                        favoriteProfessionals.map((professional) => (
                          <Card key={professional.id} className="overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <img 
                                    src={professional.avatar} 
                                    alt={professional.name} 
                                    className="h-12 w-12 rounded-full object-cover border-2 border-white"
                                  />
                                  {professional.isOnline && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
                                  )}
                                </div>
                                <div>
                                  <h3 className="font-medium text-gray-900">{professional.name}</h3>
                                  <p className="text-sm text-gray-600">{professional.profession}</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              </Button>
                            </div>
                            <div className="p-4">
                              <div className="flex items-center gap-2 mb-3">
                                <div className="flex items-center">
                                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                  <span className="ml-1 text-sm font-medium">{professional.rating}</span>
                                </div>
                                <span className="text-gray-300">|</span>
                                <span className="text-sm text-gray-600">{professional.totalJobs} jobs</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-3 flex items-center">
                                <Globe className="h-4 w-4 mr-1 text-gray-500" />
                                {professional.location}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {professional.tags.map((tag, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="p-4 border-t bg-gray-50 flex justify-between">
                              <Button size="sm" variant="outline">View Profile</Button>
                              <Button size="sm">Contact</Button>
                            </div>
                          </Card>
                        ))
                      ) : (
                        <div className="col-span-full p-8 text-center">
                          <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                            <UserCheck className="h-8 w-8 text-gray-400" />
                          </div>
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No favorite professionals yet</h3>
                          <p className="text-gray-600 mb-4">Browse professionals and click the star icon to add them to your favorites</p>
                          <Button>Browse Professionals</Button>
                        </div>
                      )}
                    </div>
                  </>
                )}

                {/* Clients Tab Content */}
                {activeTab === "clients" && (
                  <>
                    <div className="p-4 bg-green-50 flex items-center gap-3">
                      <Search className="h-5 w-5 text-green-600" />
                      <p className="text-sm text-green-700">
                        These are clients you&apos;ve worked with and favorited for future opportunities
                      </p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                      {favoriteClients.length > 0 ? (
                        favoriteClients.map((client) => (
                          <Card key={client.id} className="overflow-hidden hover:shadow-md transition-shadow">
                            <div className="p-4 border-b bg-gray-50 flex justify-between items-center">
                              <div className="flex items-center gap-3">
                                <div className="relative">
                                  <img 
                                    src={client.avatar} 
                                    alt={client.name} 
                                    className="h-12 w-12 rounded-full object-cover border-2 border-white"
                                  />
                                  {client.isActive && (
                                    <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-500 border-2 border-white"></span>
                                  )}
                                </div>
                                <div>
                                  <h3 className="font-medium text-gray-900">{client.name}</h3>
                                  <p className="text-sm text-gray-600">{client.industry}</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="sm">
                                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                              </Button>
                            </div>
                            <div className="p-4">
                              <div className="flex items-center gap-2 mb-3">
                                <span className="text-sm text-gray-600">{client.totalProjects} total projects</span>
                              </div>
                              <p className="text-sm text-gray-700 mb-3 flex items-center">
                                <Globe className="h-4 w-4 mr-1 text-gray-500" />
                                {client.location}
                              </p>
                              <div className="flex flex-wrap gap-2 mt-3">
                                {client.projectTypes.map((type, idx) => (
                                  <Badge key={idx} variant="secondary" className="text-xs">
                                    {type}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div className="p-4 border-t bg-gray-50 flex justify-between">
                              <Button size="sm" variant="outline">View Profile</Button>
                              <Button size="sm">Contact</Button>
                            </div>
                          </Card>
                        ))
                      ) : (
                        <div className="col-span-full p-8 text-center">
                          <div className="mx-auto w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                            <Briefcase className="h-8 w-8 text-gray-400" />
                          </div>
                          <h3 className="text-lg font-medium text-gray-900 mb-2">No favorite clients yet</h3>
                          <p className="text-gray-600 mb-4">As you work with clients, you can add them to your favorites for easy access</p>
                          <Button>Browse Jobs</Button>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </Card>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t mt-auto w-full">
            <div className="max-w-7xl mx-auto">
              {/* <SharedFooter3 /> */}
            </div>
          </footer>
        </div>
      </div>

      {/* Modals */}
      <PolicyModals
        showPrivacyModal={showPrivacyModal}
        showTermsModal={showTermsModal}
        onClosePrivacy={() => setShowPrivacyModal(false)}
        onCloseTerms={() => setShowTermsModal(false)}
      />
    </div>
  );
};

export default Favorites2;