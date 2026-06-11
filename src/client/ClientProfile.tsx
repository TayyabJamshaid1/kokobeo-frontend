import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Edit, MapPin, Globe, Star, Shield, Link as LinkIcon, Award, FileText, Clock, DollarSign, Briefcase, Calendar, Languages, Mail, Phone, MessageSquare, X, Settings, Check, Camera, Building, Home, Users, ChartAreaIcon, Menu, Bell } from "lucide-react";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/badge";
import { Card } from "../components/ui/card";
import SharedHeader5 from "../Headers/SharedHeader5";
import SharedFooter2 from "../Footer/SharedFooter2";
import { GoReport } from "react-icons/go";
import { BiAnalyse } from "react-icons/bi";

const ClientProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [selectedTab, setSelectedTab] = useState("overview");
  const [reviewType, setReviewType] = useState("professional");
  const [editedProfile, setEditedProfile] = useState(null);
  const [editingContact, setEditingContact] = useState(false);

  const sidebarItems = [
    { icon: <Home className="h-5 w-5" />, label: "Dashboard", href: "/clients" },
    { icon: <MessageSquare className="h-5 w-5" />, label: "Messages", href: "/client/messageandvideocall" },
    { icon: <FileText className="h-5 w-5" />, label: "My Orders", href: "/client/myorders" },
    { icon: <ChartAreaIcon className="h-5 w-5" />, label: "Progress", href: "/client/progress" },
    { icon: <Shield className="h-5 w-5" />, label: "Support Tickets", href: "/client/support" },
    { icon: <DollarSign className="h-5 w-5" />, label: "Wallet", href: "/client/Wallet" },
    { icon: <Bell className="h-5 w-5" />, label: "Notifications", href: "/client/myoffers" },
    { icon: <User className="h-5 w-5" />, label: "Profile", href: "/client/profile", active: true },
    { icon: <Settings className="h-5 w-5" />, label: "Settings", href: "/client/profilesettings" },
    { icon: <BiAnalyse className="h-5 w-5" />, label: "Report", href: "/client/reports" },
  ];

  const [profileData, setProfileData] = useState({
    personal: {
      name: "Emma Thompson",
      title: "Senior Project Manager",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3",
      coverPhoto: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3",
      location: "London, United Kingdom",
      bio: "Experienced project manager with 10+ years specializing in digital transformation and innovation initiatives.",
      email: "emma.thompson@email.com",
      phone: "+44 20 1234 5678",
      joined: "September 2023",
      lastActive: "2 hours ago",
      verified: true,
      projectsPosted: 15,
      hiredProfessionals: 12,
      successRate: 95,
      totalSpent: 125000,
      preferredLanguages: ["English (Native)", "French (Professional)", "German (Basic)"],
      socialLinks: {
        linkedin: "https://linkedin.com/in/emmathompson",
        website: "https://emmathompson.com",
      },
      company: {
        name: "TechVision Solutions Ltd",
        industry: "Technology & Software",
        size: "50-100 employees",
        founded: "2018",
        website: "https://techvision.com",
        description: "Leading digital transformation consultancy specializing in enterprise solutions",
      },
    },
    stats: {
      totalInvested: "£250,000+",
      avgProjectValue: "£15,000",
      completionRate: 98,
      repeatHireRate: 85,
      avgRating: 4.9,
      totalReviews: 45,
    },
    projectPreferences: {
      projectTypes: ["Web Development", "Mobile Apps", "UI/UX Design", "Cloud Infrastructure", "AI/ML Integration"],
      industries: ["Technology", "Finance", "E-commerce", "Healthcare", "Education"],
    },
    hiring: {
      activeJobs: 3,
      totalHires: 25,
      successfulProjects: 22,
      preferredSkills: ["React.js", "Node.js", "Python", "AWS", "UI/UX Design", "Mobile Development"],
    },
    achievements: [
      { title: "Top Client 2023", description: "Recognized for exceptional project management and professional relationships" },
      { title: "95% Success Rate", description: "Maintained high project success rate across all engagements" },
      { title: "Team Builder", description: "Successfully built and managed diverse remote teams" },
    ],
    reviews: {
      professional: [
        {
          id: 1,
          freelancer: { name: "John Doe", photo: "https://randomuser.me/api/portraits/men/1.jpg", title: "Senior Full Stack Developer" },
          rating: 5,
          date: "2024-01-15",
          project: "E-commerce Platform Development",
          comment: "Emma is an exceptional client to work with. Clear communication and timely feedback made the project a great success.",
        },
      ],
    },
    activeProjects: [
      {
        id: "PRJ-2024-001",
        title: "E-commerce Platform Development",
        status: "in_progress",
        completion: 75,
        budget: 25000,
        timeline: "3 months",
        startDate: "2024-01-01",
        dueDate: "2024-03-31",
        team: [
          { name: "John Doe", role: "Lead Developer", photo: "https://randomuser.me/api/portraits/men/1.jpg" },
          { name: "Sarah Wilson", role: "UI/UX Designer", photo: "https://randomuser.me/api/portraits/women/1.jpg" },
        ],
        technologies: ["React", "Node.js", "MongoDB", "AWS"],
        nextMilestone: "Development Phase Completion",
      },
    ],
  });

  const startEditing = () => {
    setEditedProfile({ ...profileData.personal });
    setIsEditing(true);
  };

  const startEditingContact = () => {
    if (!editedProfile) {
      setEditedProfile({ ...profileData.personal });
    }
    setEditingContact(true);
  };

  const handleSaveChanges = () => {
    setProfileData((prev) => ({ ...prev, personal: { ...editedProfile } }));
    setIsEditing(false);
    setEditingContact(false);
    setEditedProfile(null);
  };

  const handleCancelEdit = () => {
    setEditedProfile(null);
    setIsEditing(false);
    setEditingContact(false);
  };

  const handleFieldChange = (field, value) => {
    setEditedProfile((prev) => ({ ...prev, [field]: value }));
  };

  const handleCompanyFieldChange = (companyField, value) => {
    setEditedProfile((prev) => ({
      ...prev,
      company: { ...prev.company, [companyField]: value },
    }));
  };

  const handleSocialLinkChange = (platform, value) => {
    setEditedProfile((prev) => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [platform]: value },
    }));
  };

  const headerStyle = ".header-content-wrapper{display:flex;flex-direction:column;min-height:100vh}.profile-main-container{flex:1;margin-top:0;padding-top:0}.profile-cover-photo{margin-top:0;padding-top:0}.profile-content *{margin-top:0}.profile-photo-container{position:relative;margin:-3rem auto 1rem;z-index:10;width:fit-content}.edit-profile-image{position:absolute;bottom:0;right:0;background-color:rgba(0,0,0,0.6);color:white;border-radius:50%;padding:0.375rem;transition:all 0.2s}.edit-profile-image:hover{background-color:rgba(0,0,0,0.8)}";

  return (
    <div className="min-h-screen bg-gray-50 w-full overflow-x-hidden header-content-wrapper">
      <style>{headerStyle}</style>
      <SharedHeader5 />
      <div className="flex min-h-[calc(100vh-64px)] profile-main-container" style={{ textAlign: "left" }}>
        <aside className="hidden lg:block fixed left-0 top-16 bottom-0 w-64 bg-white border-r shadow-sm overflow-y-auto">
          <nav className="p-4 space-y-1">
            {sidebarItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-colors ${
                  item.active ? "text-blue-600 bg-blue-50 font-medium" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </a>
            ))}
          </nav>
        </aside>
        <main className="flex-1 lg:pl-64 w-full profile-content">
          <div className="hidden sm:block relative h-64 w-full profile-cover-photo" style={{ marginTop: "-1px" }}>
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${profileData.personal.coverPhoto})`, backgroundColor: "rgba(0, 0, 0, 0.5)", backgroundBlendMode: "overlay" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/70"></div>
            <div className="absolute bottom-0 left-0 right-0 px-6 pb-6">
              <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                <div className="flex items-end gap-6">
                  <div className="relative -mb-2">
                    <div className="h-28 w-28 rounded-full overflow-hidden border-4 border-white bg-WhiteIsh">
                      <img
                        src={profileData.personal.photo}
                        alt={profileData.personal.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {(isEditing || editingContact) && (
                      <button className="edit-profile-image">
                        <Camera className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                  <div className="text-white pb-1">
                    <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
                      {profileData.personal.name}
                      {profileData.personal.verified && <Check className="w-5 h-5 text-green-400" />}
                    </h1>
                    <p className="text-xl text-gray-200">{profileData.personal.title}</p>
                    <div className="flex items-center gap-5 mt-1 text-gray-300 text-sm">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {profileData.personal.location}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Building className="w-4 h-4" />
                        {profileData.personal.company.name}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={startEditing}
                    variant="outline"
                    className="bg-black/20 border-white/20 hover:bg-black/40 text-black text-sm"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white text-sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className="sm:hidden" style={{ marginTop: "-1px" }}>
            <div
              className="relative h-56 bg-cover bg-center"
              style={{ backgroundImage: `url(${profileData.personal.coverPhoto})`, backgroundColor: "rgba(0, 0, 0, 0.5)", backgroundBlendMode: "overlay" }}
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black/70"></div>
            </div>
            <div className="profile-photo-container">
              <div className="h-24 w-24 rounded-full overflow-hidden border-4 border-white bg-gray-100 shadow-md">
                <img
                  src={profileData.personal.photo}
                  alt={profileData.personal.name}
                  className="h-full w-full object-cover"
                />
              </div>
              {(isEditing || editingContact) && (
                <button className="edit-profile-image">
                  <Camera className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="px-4 mb-4 text-center">
              <h1 className="text-xl font-bold text-gray-900 flex items-center justify-center gap-2 mb-1">
                {profileData.personal.name}
                {profileData.personal.verified && <Check className="w-4 h-4 text-green-500" />}
              </h1>
              <p className="text-gray-700 mb-3">{profileData.personal.title}</p>
              <div className="flex justify-center gap-5 mb-3">
                <div className="flex items-center gap-1.5 text-gray-700">
                  <MapPin className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">{profileData.personal.location}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gray-700">
                  <Building className="w-4 h-4 text-gray-500" />
                  <span className="text-sm">{profileData.personal.company.name}</span>
                </div>
              </div>
            </div>
            <div className="px-4 space-y-3 mb-6">
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 text-sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact
              </Button>
              <Button
                onClick={startEditing}
                variant="outline"
                className="w-full border-gray-300 text-gray-700 hover:bg-gray-50 py-2 text-sm"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
            </div>
          </div>
          <div className="max-w-6xl mx-auto py-6 px-4 sm:px-6 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <Card className="p-4 bg-blue-50 w-full">
                <div className="flex items-center justify-between mb-2">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                  <Badge variant="secondary" className="bg-blue-100 text-blue-700 text-xs">Total Invested</Badge>
                </div>
                <p className="text-xl font-bold text-gray-900">{profileData.stats.totalInvested}</p>
                <p className="text-xs text-gray-600">Across {profileData.stats.totalReviews} projects</p>
              </Card>
              <Card className="p-4 bg-green-50 w-full">
                <div className="flex items-center justify-between mb-2">
                  <Check className="h-5 w-5 text-green-600" />
                  <Badge variant="secondary" className="bg-green-100 text-green-700 text-xs">Success Rate</Badge>
                </div>
                <p className="text-xl font-bold text-gray-900">{profileData.stats.completionRate}%</p>
                <p className="text-xs text-gray-600">Project completion rate</p>
              </Card>
              <Card className="p-4 bg-purple-50 w-full">
                <div className="flex items-center justify-between mb-2">
                  <Briefcase className="h-5 w-5 text-purple-600" />
                  <Badge variant="secondary" className="bg-purple-100 text-purple-700 text-xs">Active Projects</Badge>
                </div>
                <p className="text-xl font-bold text-gray-900">{profileData.hiring.activeJobs}</p>
                <p className="text-xs text-gray-600">Currently in progress</p>
              </Card>
              <Card className="p-4 bg-yellow-50 w-full">
                <div className="flex items-center justify-between mb-2">
                  <Users className="h-5 w-5 text-yellow-600" />
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-700 text-xs">Total Hires</Badge>
                </div>
                <p className="text-xl font-bold text-gray-900">{profileData.hiring.totalHires}</p>
                <p className="text-xs text-gray-600">Professionals hired</p>
              </Card>
            </div>
            <div className="mb-8 border-b overflow-x-auto">
              <div className="flex gap-4 px-2 min-w-max">
                {["overview", "projects", "reviews", "hiring"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setSelectedTab(tab)}
                    className={`py-3 px-2 text-sm relative ${selectedTab === tab ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}`}
                  >
                    <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                    {selectedTab === tab && (
                      <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                    )}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-col lg:flex-row gap-6 w-full">
              <div className="lg:w-2/3 space-y-6 w-full">
                {selectedTab === "overview" && (
                  <>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
                        About
                        {!isEditing && (
                          <Button variant="ghost" size="sm" onClick={startEditing} className="text-blue-600 hover:text-blue-700">
                            <Edit className="h-4 w-4" />
                          </Button>
                        )}
                      </h2>
                      {isEditing ? (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                            <input
                              type="text"
                              value={editedProfile.name}
                              onChange={(e) => handleFieldChange("name", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                            <input
                              type="text"
                              value={editedProfile.title}
                              onChange={(e) => handleFieldChange("title", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Bio</label>
                            <textarea
                              value={editedProfile.bio}
                              onChange={(e) => handleFieldChange("bio", e.target.value)}
                              className="w-full p-2 border rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                            <input
                              type="email"
                              value={editedProfile.email}
                              onChange={(e) => handleFieldChange("email", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                            <input
                              type="tel"
                              value={editedProfile.phone}
                              onChange={(e) => handleFieldChange("phone", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div className="flex justify-end gap-2">
                            <Button variant="outline" onClick={handleCancelEdit} className="text-sm">Cancel</Button>
                            <Button onClick={handleSaveChanges} className="text-sm">Save</Button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <p className="text-gray-600 text-sm mb-4">{profileData.personal.bio}</p>
                          <div className="pt-4 border-t space-y-3 text-sm">
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-gray-400" />
                              <span>{profileData.personal.email}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-gray-400" />
                              <span>{profileData.personal.phone}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </Card>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Building className="h-5 w-5 text-blue-600" />
                        Company Information
                      </h2>
                      {isEditing ? (
                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                            <input
                              type="text"
                              value={editedProfile.company.name}
                              onChange={(e) => handleCompanyFieldChange("name", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                            <input
                              type="text"
                              value={editedProfile.company.industry}
                              onChange={(e) => handleCompanyFieldChange("industry", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Size</label>
                            <input
                              type="text"
                              value={editedProfile.company.size}
                              onChange={(e) => handleCompanyFieldChange("size", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Founded</label>
                            <input
                              type="text"
                              value={editedProfile.company.founded}
                              onChange={(e) => handleCompanyFieldChange("founded", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                            <input
                              type="url"
                              value={editedProfile.company.website}
                              onChange={(e) => handleCompanyFieldChange("website", e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                            <textarea
                              value={editedProfile.company.description}
                              onChange={(e) => handleCompanyFieldChange("description", e.target.value)}
                              className="w-full p-2 border rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-2 text-sm">
                          <h3 className="font-medium text-gray-900">{profileData.personal.company.name}</h3>
                          <p className="text-gray-600">{profileData.personal.company.description}</p>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Industry:</span>
                            <span className="font-medium">{profileData.personal.company.industry}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Size:</span>
                            <span className="font-medium">{profileData.personal.company.size}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-500">Founded:</span>
                            <span className="font-medium">{profileData.personal.company.founded}</span>
                          </div>
                        </div>
                      )}
                    </Card>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />
                        Project Preferences
                      </h2>
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2 text-sm">Project Types</h3>
                          <div className="flex flex-wrap gap-2">
                            {profileData.projectPreferences.projectTypes.map((type) => (
                              <Badge key={type} variant="secondary" className="bg-blue-50 text-blue-700 text-xs">{type}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2 text-sm">Industries</h3>
                          <div className="flex flex-wrap gap-2">
                            {profileData.projectPreferences.industries.map((industry) => (
                              <Badge key={industry} variant="secondary" className="bg-purple-50 text-purple-700 text-xs">{industry}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                        <Award className="h-5 w-5 text-blue-600" />
                        Achievements
                      </h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {profileData.achievements.map((achievement, index) => (
                          <div key={index} className="p-3 rounded-lg bg-blue-50">
                            <h3 className="font-medium text-gray-900 text-sm">{achievement.title}</h3>
                            <p className="text-xs text-gray-600">{achievement.description}</p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </>
                )}
                {selectedTab === "projects" && (
                  <Card className="p-4 w-full">
                    {profileData.activeProjects.map((project) => (
                      <div key={project.id} className="border rounded-lg p-4">
                        <div className="flex justify-between items-start gap-2 mb-4">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{project.title}</h3>
                            <p className="text-xs text-gray-500">Started {project.startDate}</p></div>
                          <Badge variant={undefined} className="bg-blue-100 text-blue-800 text-xs">In Progress</Badge>
                        </div>
                        <div className="mb-4">
                          <div className="flex justify-between text-xs mb-1">
                            <span>Progress</span>
                            <span>{project.completion}%</span>
                          </div>
                          <div className="w-full h-2 bg-gray-200 rounded-full">
                            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${project.completion}%` }} />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4 text-xs">
                          <div>
                            <p className="text-gray-500">Budget</p>
                            <p className="font-medium">${project.budget.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Timeline</p>
                            <p className="font-medium">{project.timeline}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Due Date</p>
                            <p className="font-medium">{project.dueDate}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Next Milestone</p>
                            <p className="font-medium">{project.nextMilestone}</p>
                          </div>
                        </div>
                        <div className="mb-4">
                          <h4 className="font-medium mb-2 text-sm">Team</h4>
                          <div className="flex flex-wrap gap-4">
                            {project.team.map((member) => (
                              <div key={member.name} className="flex items-center gap-2">
                                <img src={member.photo} alt={member.name} className="w-8 h-8 rounded-full" />
                                <div>
                                  <p className="text-xs font-medium">{member.name}</p>
                                  <p className="text-xs text-gray-500">{member.role}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium mb-2 text-sm">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="secondary" className="text-xs">{tech}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </Card>
                )}
                {selectedTab === "reviews" && (
                  <Card className="p-4 w-full">
                    <h2 className="text-lg font-semibold mb-4">Reviews</h2>
                    <div className="space-y-4">
                      {profileData.reviews.professional.map((review) => (
                        <div key={review.id} className="border rounded-lg p-4">
                          <div className="flex justify-between items-start gap-2 mb-3">
                            <div className="flex items-center gap-3">
                              <img src={review.freelancer.photo} alt={review.freelancer.name} className="w-10 h-10 rounded-full" />
                              <div>
                                <h3 className="font-medium text-gray-900 text-sm">{review.freelancer.name}</h3>
                                <p className="text-xs text-gray-500">{review.freelancer.title}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="font-medium text-sm">{review.rating}</span>
                            </div>
                          </div>
                          <div className="mb-3 text-xs">
                            <div className="flex items-center gap-2 text-gray-600 mb-1">
                              <Briefcase className="w-4 h-4" />
                              <span>{review.project}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="w-4 h-4" />
                              <span>{review.date}</span>
                            </div>
                          </div>
                          <p className="text-gray-600 text-sm">{review.comment}</p>
                        </div>
                      ))}
                      {profileData.reviews.professional.length === 0 && (
                        <div className="text-center py-6">
                          <p className="text-gray-500 text-sm">No reviews yet.</p>
                        </div>
                      )}
                    </div>
                  </Card>
                )}
                {selectedTab === "hiring" && (
                  <>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4">Hiring Overview</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <h3 className="font-medium text-sm mb-1">Active Jobs</h3>
                          <p className="text-2xl font-bold">{profileData.hiring.activeJobs}</p>
                          <p className="text-xs text-gray-600">Currently open positions</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <h3 className="font-medium text-sm mb-1">Total Hires</h3>
                          <p className="text-2xl font-bold">{profileData.hiring.totalHires}</p>
                          <p className="text-xs text-gray-600">Professionals hired</p>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <h3 className="font-medium text-sm mb-1">Successful Projects</h3>
                          <p className="text-2xl font-bold">{profileData.hiring.successfulProjects}</p>
                          <p className="text-xs text-gray-600">Completed successfully</p>
                        </div>
                        <div className="p-3 bg-yellow-50 rounded-lg">
                          <h3 className="font-medium text-sm mb-1">Success Rate</h3>
                          <p className="text-2xl font-bold">{profileData.personal.successRate}%</p>
                          <p className="text-xs text-gray-600">Project completion rate</p>
                        </div>
                      </div>
                    </Card>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4">Preferred Skills</h2>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {profileData.hiring.preferredSkills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="bg-green-50 text-green-700 text-xs">{skill}</Badge>
                        ))}
                      </div>
                      <h3 className="font-medium text-gray-900 mb-3 text-sm">Hiring Statistics</h3>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Average Project Value</span>
                          <span className="font-medium text-sm">{profileData.stats.avgProjectValue}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Repeat Hire Rate</span>
                          <span className="font-medium text-sm">{profileData.stats.repeatHireRate}%</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Average Rating from Freelancers</span>
                          <div className="flex items-center">
                            <span className="font-medium text-sm mr-1">{profileData.stats.avgRating}</span>
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          </div>
                        </div>
                      </div>
                    </Card>
                    <Card className="p-4 w-full">
                      <h2 className="text-lg font-semibold mb-4">Project Preferences</h2>
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2 text-sm">Project Types</h3>
                          <div className="flex flex-wrap gap-2">
                            {profileData.projectPreferences.projectTypes.map((type) => (
                              <Badge key={type} variant="secondary" className="bg-blue-50 text-blue-700 text-xs">{type}</Badge>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 mb-2 text-sm">Industries</h3>
                          <div className="flex flex-wrap gap-2">
                            {profileData.projectPreferences.industries.map((industry) => (
                              <Badge key={industry} variant="secondary" className="bg-purple-50 text-purple-700 text-xs">{industry}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  </>
                )}
              </div>
              <div className="lg:w-1/3 space-y-6 w-full">
                {(selectedTab === "overview" || window.innerWidth >= 1024) && (
                  <Card className="p-4 w-full">
                    <h2 className="text-lg font-semibold mb-4 flex items-center justify-between">
                      Contact Information
                      {!editingContact && !isEditing && (
                        <Button variant="ghost" size="sm" onClick={startEditingContact} className="text-blue-600 hover:text-blue-700">
                          <Edit className="h-4 w-4" />
                        </Button>
                      )}
                    </h2>
                    {editingContact || isEditing ? (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Company Website</label>
                          <input
                            type="url"
                            value={editedProfile.company.website}
                            onChange={(e) => handleCompanyFieldChange("website", e.target.value)}
                            className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                          />
                        </div>
                        <h3 className="text-sm font-medium mt-6 mb-2">Social Profiles</h3>
                        {Object.entries(editedProfile.socialLinks).map(([platform, url]:any) => (
                          <div key={platform}>
                            <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">{platform}</label>
                            <input
                              type="url"
                              value={url}
                              onChange={(e) => handleSocialLinkChange(platform, e.target.value)}
                              className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm"
                            />
                          </div>
                        ))}
                        {!isEditing && (
                          <div className="flex justify-end gap-2 mt-4">
                            <Button variant="outline" onClick={handleCancelEdit} className="text-sm">Cancel</Button>
                            <Button onClick={handleSaveChanges} className="text-sm">Save</Button>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center gap-2">
                          <Globe className="w-4 h-4 text-gray-400" />
                          <a href={profileData.personal.company.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                            {profileData.personal.company.website}
                          </a>
                        </div>
                        <div className="mt-4 pt-4 border-t">
                          <h3 className="text-sm font-medium mb-2">Social Profiles</h3>
                          <div className="space-y-2 text-sm">
                            {Object.entries(profileData.personal.socialLinks).map(([platform, url]) => (
                              <a
                                key={platform}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                              >
                                <LinkIcon className="w-4 h-4" />
                                {platform.charAt(0).toUpperCase() + platform.slice(1)}
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </Card>
                )}
                <Card className="p-4 w-full">
                  <h2 className="text-lg font-semibold mb-4">Languages</h2>
                  <div className="space-y-3">
                    {profileData.personal.preferredLanguages.map((language, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        <span className="text-sm">{language}</span>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-4 w-full">
                  <h2 className="text-lg font-semibold mb-4">Account Info</h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Member Since</span>
                      <span className="font-medium">{profileData.personal.joined}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Last Active</span>
                      <span className="font-medium">{profileData.personal.lastActive}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Projects Posted</span>
                      <span className="font-medium">{profileData.personal.projectsPosted}</span>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <SharedFooter2 />
    </div>
  );
};

export default ClientProfile;