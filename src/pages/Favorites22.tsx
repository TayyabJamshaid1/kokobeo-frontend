import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Home, Wallet, MessageCircle, User, FileText, Shield, 
  Bell, Search, Bookmark, LogOut, Settings, Lock, 
  AlertCircle, Briefcase, FileCheck, Menu, X, ChevronRight, 
  Globe, Facebook, Twitter, Instagram, Music, User2, 
  Settings2, ChartAreaIcon, Star, UserCheck, UserSearchIcon
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/badge";
import { Avatar } from "../components/ui/avatar";
import PolicyModals from "../components/ui/PolicyModals";
import SharedHeader5 from "../Headers/SharedHeader5";
import SharedFooter3 from "../Footer/SharedFooter3";
import { MdReviews } from "react-icons/md";
import SharedHeader4 from "../Headers/SharedHeader4";

const Favorites222 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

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

  // Using menu items from SharedHeader4
  const sidebarItems = [
    { icon: <Home className="h-5 w-5" />, label: "Dashboard", path: "/professionals" },
    { icon: <UserSearchIcon className="h-5 w-5" />, label: "Local Customers", path: "/professional" },
    { icon: <Bookmark className="h-5 w-5" />, label: "International Clients", path: "/international-professionals" },
    { icon: <MessageCircle className="h-5 w-5" />, label: "Message or Video Call", path: "/MessageAndVideoCall" },
    { icon: <User2 className="h-5 w-5" />, label: "My Profile", path: "/myprofile" },
    { icon: <Settings2 className="h-5 w-5" />, label: "My Settings", path: "/Settings" },
    { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", path: "/Progress" },
    { icon: <FileCheck className="h-5 w-5" />, label: "My Orders", path: "/myorders" },
    { icon: <MdReviews className="h-5 w-5" />, label: "Reviews", path: "/professional/reviews" },
    { icon: <Bell className="h-5 w-5" />, label: "My Offers", path: "/myoffers" },
    { icon: <FileText className="h-5 w-5" />, label: "My Proposals", path: "/myproposals" },
    { icon: <Shield className="h-5 w-5" />, label: "Support tickets", path: "/support" },
    { icon: <Wallet className="h-5 w-5" />, label: "Wallet", path: "/wallet" },
    { icon: <FileText className="h-5 w-5" />, label: "Withdraw History", path: "/withdrawalhistroy" },
    { icon: <FileCheck className="h-5 w-5" />, label: "Subscriptions", path: "/credits" },
    { icon: <Lock className="h-5 w-5" />, label: "Change Password", path: "/changepassword" },
    { icon: <AlertCircle className="h-5 w-5" />, label: "Account Delete", path: "/DeleteAccount" },
    { icon: <LogOut className="h-5 w-5" />, label: "Log Out", path: "/auth/login" }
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
    <div className="flex justify-center space-x-3 pt-4 px-4 pb-6 border-t border-gray-100 mt-2">
      <a
        href="https://web.facebook.com/profile.php?id=61567111596784"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center overflow-hidden">
          <Facebook className="h-4 w-4 text-white" />
        </div>
      </a>
      <a
        href="https://www.instagram.com/serviceskokobeo/"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-8 h-8 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full flex items-center justify-center overflow-hidden">
          <Instagram className="h-4 w-4 text-white" />
        </div>
      </a>
      <a
        href="https://x.com/Alldresskokobeo"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center overflow-hidden">
          <Twitter className="h-4 w-4 text-white" />
        </div>
      </a>
      <a
        href="https://www.tiktok.com/@alldresskokobeo"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center overflow-hidden">
          <Music className="h-4 w-4 text-white" />
        </div>
      </a>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
      {/* Fixed Header */}
      <div className="fixed top-0 inset-x-0 z-50 bg-white border-b h-16 w-full">
        <SharedHeader4 />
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
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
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
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.icon}
                        <span>{item.label}</span>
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
                  <h1 className="text-2xl font-bold text-gray-900">Favorite Clients</h1>
                  <p className="text-gray-600 mt-1">
                    Track clients you&apos;ve worked with for future opportunities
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

              {/* Clients Card */}
              <Card className="overflow-hidden w-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Briefcase className="h-5 w-5 mr-2 text-green-600" />
                    Your Favorite Clients
                  </h2>
                  <Button variant="outline" size="sm">
                    <Star className="h-4 w-4 mr-2" />
                    Manage Favorites
                  </Button>
                </div>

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
              </Card>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t mt-auto w-full">
            <div className="max-w-7xl mx-auto">
              <SharedFooter3 />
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

export default Favorites222;