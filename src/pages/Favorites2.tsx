import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate, useLocation, Link } from "react-router-dom";
import {
  Home, Wallet, MessageCircle, User, FileText, Shield, 
  Bell, Search, Bookmark, LogOut, Settings, Lock, 
  AlertCircle, Briefcase, FileCheck, Menu, X, ChevronRight, 
  Globe, Facebook, Twitter, Instagram, Music, User2, 
  Settings2, ChartAreaIcon, Star, UserCheck, Users, History
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/badge";
import { Avatar } from "../components/ui/avatar";
import PolicyModals from "../components/ui/PolicyModals";
import SharedHeader5 from "../Headers/SharedHeader5";
import SharedFooter3 from "../Footer/SharedFooter3";
import { MdReviews } from "react-icons/md";

const Favorites22 = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);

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

  // Using menu items from SharedHeader5
  const sidebarItems = [
    { icon: <Home className="h-5 w-5" />, label: "Dashboard", path: "/clients" },
    { icon: <Users className="h-5 w-5" />, label: "Find your local professionals", path: "/local-professionals" },
    { icon: <Globe className="h-5 w-5" />, label: "Finds your international professionals", path: "/professional-international" },
    { icon: <FileText className="h-5 w-5" />, label: "Post a Job: Quote or Hire International", path: "/internationalhompage" },
    { icon: <MessageCircle className="h-5 w-5" />, label: "Post a Job: Quote or Hire Local", path: "/" },
    { icon: <User2 className="h-5 w-5" />, label: "My profile", path: "/client/profile" },
    { icon: <Shield className="h-5 w-5" />, label: "Profile Settings", path: "/client/profilesettings" },
    { icon: <Shield className="h-5 w-5" />, label: "Report", path: "/client/reports" },
    { icon: <Settings2 className="h-5 w-5" />, label: "My settings", path: "/client/settings" },
    { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", path: "/client/progress" },
    { icon: <FileText className="h-5 w-5" />, label: "Message or Video Call", path: "/client/MessageAndVideoCall" },
    { icon: <Shield className="h-5 w-5" />, label: "My Orders", path: "/client/myorders" },
    { icon: <MdReviews className="h-5 w-5" />, label: "Reviews", path: "/client/reviews" },    
    { icon: <Wallet className="h-5 w-5" />, label: "My Offers", path: "/client/myoffers" },
    { icon: <History className="h-5 w-5" />, label: "Wallet", path: "/client/Wallet" },
    { icon: <Star className="h-5 w-5" />, label: "Support tickets", path: "/client/support" },
    { icon: <User className="h-5 w-5" />, label: "Log Out", path: "/auth/login" }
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
        <SharedHeader5 />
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
                  <h1 className="text-2xl font-bold text-gray-900">Favorite Professionals</h1>
                  <p className="text-gray-600 mt-1">
                    Keep track of your preferred professionals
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

              {/* Professionals Card */}
              <Card className="overflow-hidden w-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <UserCheck className="h-5 w-5 mr-2 text-blue-600" />
                    Your Favorite Professionals
                  </h2>
                  <Button variant="outline" size="sm">
                    <Star className="h-4 w-4 mr-2" />
                    Manage Favorites
                  </Button>
                </div>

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

export default Favorites22;