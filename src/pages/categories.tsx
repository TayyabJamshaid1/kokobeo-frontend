import React, { useState, useEffect } from "react";
import { Search, MapPin, Plus, X, Globe, ChevronDown, Check } from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/input";
import SharedHeader from "../Headers/SharedHeader";
import SharedFooter2 from "../Footer/SharedFooter2";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import SharedHeader11 from "../Headers/SharedHeader11";

// Initial locations data structure - this would be replaced by API calls to fetch from admin-managed data
const initialLocations = {
  canada: {
    name: "Canada",
    provinces: [
      "Alberta",
      "British Columbia",
      "Manitoba",
      "New Brunswick",
      "Newfoundland and Labrador",
      "Northwest Territories",
      "Nova Scotia",
      "Nunavut",
      "Ontario",
      "Prince Edward Island",
      "Quebec",
      "Saskatchewan",
      "Yukon"
    ],
    cities: {
      alberta: ["Calgary", "Edmonton", "Red Deer", "Lethbridge"],
      "british columbia": ["Vancouver", "Victoria", "Surrey", "Kelowna"],
      manitoba: ["Winnipeg", "Brandon", "Steinbach", "Thompson"],
      "new brunswick": ["Fredericton", "Moncton", "Saint John", "Bathurst"],
      "newfoundland and labrador": ["St. Johns", "Corner Brook", "Grand Falls-Windsor", "Gander"],
      "northwest territories": ["Yellowknife", "Inuvik", "Hay River", "Fort Smith"],
      "nova scotia": ["Halifax", "Sydney", "Truro", "Dartmouth"],
      nunavut: ["Iqaluit", "Rankin Inlet", "Arviat", "Baker Lake"],
      ontario: ["Toronto", "Ottawa", "Hamilton", "London"],
      "prince edward island": ["Charlottetown", "Summerside", "Stratford", "Cornwall"],
      quebec: ["Montreal", "Quebec City", "Laval", "Gatineau"],
      saskatchewan: ["Saskatoon", "Regina", "Prince Albert", "Moose Jaw"],
      yukon: ["Whitehorse", "Dawson City", "Watson Lake", "Haines Junction"]
    }
  },
  italy: {
    name: "Italy",
    provinces: [
      "Abruzzo",
      "Basilicata",
      "Calabria",
      "Campania",
      "Emilia-Romagna",
      "Friuli-Venezia Giulia",
      "Lazio",
      "Liguria",
      "Lombardia",
      "Marche",
      "Molise",
      "Piemonte",
      "Puglia",
      "Sardegna",
      "Sicilia",
      "Toscana",
      "Trentino-Alto Adige",
      "Umbria",
      "Valle dAosta",
      "Veneto"
    ],
    cities: {
      lombardia: ["Milano", "Bergamo", "Brescia", "Como", "Varese"],
      lazio: ["Roma", "Frosinone", "Latina", "Rieti", "Viterbo"],
      campania: ["Napoli", "Avellino", "Benevento", "Caserta", "Salerno"],
      "emilia-romagna": ["Bologna", "Ferrara", "Modena", "Parma", "Ravenna"],
      sicilia: ["Palermo", "Catania", "Messina", "Siracusa", "Trapani"]
    },
    metropolitanCities: [
      "Torino",
      "Milano",
      "Venezia",
      "Genova",
      "Bologna",
      "Firenze",
      "Roma Capitale",
      "Napoli",
      "Bari",
      "Reggio Calabria"
    ]
  },
  unitedStates: {
    name: "United States",
    provinces: [
      "Alabama",
      "Alaska",
      "Arizona",
      "Arkansas",
      "California",
      "Colorado",
      "Connecticut",
      "Delaware",
      "Florida",
      "Georgia",
      "Hawaii",
      "Idaho",
      "Illinois",
      "Indiana",
      "Iowa",
      "Kansas",
      "Kentucky",
      "Louisiana",
      "Maine",
      "Maryland",
      "Massachusetts",
      "Michigan",
      "Minnesota",
      "Mississippi",
      "Missouri",
      "Montana",
      "Nebraska",
      "Nevada",
      "New Hampshire",
      "New Jersey",
      "New Mexico",
      "New York",
      "North Carolina",
      "North Dakota",
      "Ohio",
      "Oklahoma",
      "Oregon",
      "Pennsylvania",
      "Rhode Island",
      "South Carolina",
      "South Dakota",
      "Tennessee",
      "Texas",
      "Utah",
      "Vermont",
      "Virginia",
      "Washington",
      "West Virginia",
      "Wisconsin",
      "Wyoming"
    ],
    cities: {
      california: ["Los Angeles", "San Francisco", "San Diego", "San Jose"],
      newyork: ["New York City", "Buffalo", "Rochester", "Syracuse"],
      texas: ["Houston", "Austin", "Dallas", "San Antonio"],
      florida: ["Miami", "Orlando", "Tampa", "Jacksonville"]
    }
  },
  international: {
    // No provinces or cities as per requirement
  }
};

const CategoriesAndLocation = () => {
  const [selectedType, setSelectedType] = useState("local-home");
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [newTags, setNewTags] = useState("");
  const [customCategories, setCustomCategories] = useState([]);
  const [locations, setLocations] = useState(initialLocations);
  const [selectedNation, setSelectedNation] = useState("canada");
  const [isNationDropdownOpen, setIsNationDropdownOpen] = useState(false);

  // Simulating API call to fetch locations data
  useEffect(() => {
    // In a real implementation, this would be an API call to fetch data
    // For example: fetchLocationsFromAPI().then(data => setLocations(data));
    
    // For now, we"re using the initial data
    setLocations(initialLocations);
  }, []);

  const categories = {
    "local-home": [
      // Home Maintenance & Repair
      "Plumber",
      "Electrician",
      "Carpenter",
      "Gardener",
      "Gardening",
      "Painter",
      "Painting",
      "Handyman",
      "Glazier",
      "Locksmith",
      "System Engineer",
      "Bricklayer",
      "Drywaller",
      "Tiler",
      "Assembler",
      "Furniture Assembly",

      // Cleaning Services
      "Cleaner",
      "Cleaning",
      "Cleaning Company",
      "House Cleaning",
      "Apartment Cleaning",
      "Deep Cleaning",
      "Window Cleaning",
      "Window Glass Cleaning",
      "Carpet Cleaning",
      "Mattress Cleaning",
      "Sofa Cleaning",
      "Home Sofa Cleaning",
      "Floor Cleaning",
      "Post Renovation Cleaning",
      "Office Cleaning",
      "B&B Cleaning",
      "Domestic Cleaning",
      "Environmental Sanitization",
      "Holiday Home Cleaning",
      "Condominium Cleaning",
      "Condominium Stair Cleaning",

      // Installation & Systems
      "Electrical Installer",
      "Air Conditioning Installation",
      "Air Conditioning Assistance",
      "Electrical System Installation",
      "Plumbing Installation",
      "Shower Installation",
      "Sink and Tap Installation",
      "Video Surveillance",
      "Solar Panels",
      "Photovoltaic",
      "Renewable Energy",
      "Gate Automation",
      "Video Intercom Installation",
      "Underfloor Heating Installation",
      "Radiator Installation",

      // Maintenance & Repair
      "Boiler Services",
      "Boiler Repair",
      "Boiler Installation",
      "Boiler Maintenance",
      "Boiler Replacement",
      "Boiler Overhaul",
      "Air Conditioning Maintenance",
      "Water Heater Maintenance",
      "Radiator Maintenance",
      "Air Conditioning Assembly",
      "Air Conditioning Cleaning",
      "Air Conditioning Gas Refill",
      "Appliance Repair",
      "Computer Repair",
      "Air Conditioner Repair",
      "Plumbing Repair",
      "Dishwasher Repair",
      "Washing Machine Repair",
      "Faucet Repair",
      "Electronic Board Repair",
      "Pipe Repair",
      "Data Recovery",
      "PC Assembly",
      "Internet Device Connection Assistance",

      // Renovation & Construction
      "Bathroom Renovation",
      "Kitchen Remodeling",
      "House Renovation",
      "Renovations",
      "Wall Plastering",
      "Wall Repair",
      "Electrical System Renovation",
      "Custom Furniture",
      "Custom Wardrobe",
      "Furniture Restoration",
      "Interior Wall Decoration",
      "Interior Design",
      "Floor Installation",
      "Drywall False Ceiling",
      "Drywall Bookcase",
      "Drywall Partition Walls",
      "Construction Company",

      // Moving & Storage
      "Moving Services",
      "Small Removals",
      "Furniture Transport",
      "Storage Services",
      "Self Storage",
      "Furniture Disposal",
      "Used Furniture Pickup",
      "Clearance",
      "Apartment Clearance",
      "Asbestos Disposal",
      "Waste Disposal",
      "Cellular Clearance",
      "Relocation",
      "Furniture Removal",
    ],
    "local-professional": [
      // Legal & Professional Services
      "Lawyer",
      "Civil Lawyer",
      "Notary",
      
      // Healthcare & Wellness
      "Psychologist",
      "Child Psychologist",
      "Online Psychologist",
      "Psychologist for Adolescents",
      "Psychotherapist",
      "Marriage Counselor",
      "Dietician",
      "Online Dietitian",
      "Physiotherapist",
      "Physiotherapy",
      "Nutritionist",
      "Online Nutritionist",
      "Osteopath",
      "Sexologist",
      
      // Therapy & Counseling
      "Couple Therapy",
      "Online Therapy",
      "Psychotherapy",
      "Cognitive Behavioral Psychotherapy",
      
      // Personal Training & Fitness
      "Personal Trainer",
      "Home Personal Trainer",
      "Online Personal Trainer",
      
      // Massage Therapy
      "Massage",
      "Massage Therapist",
      "Anti-Cellulite Massage",
      "Ayurvedic Massage",
      "Californian Massage",
      "Decontracting Massage",
      "Lymphatic Drainage Massage",
      "Holistic Massage",
      "Relaxing Massage",
      "Shiatsu Massage",
      "Sports Massage",
      "Therapeutic Massage",
      "Massage for Men",
      
      // Transportation Services
      "Airport Transfer",
      "Chauffeur Service",
      
      // Event Services
      "Childrens Birthday Entertainment"
    ],
    "international": [
      // Tech & Development
      "Web Development",
      "Mobile Development",
      "Web Developer",
      "Mobile App Developer",
      "IT Support Specialist",
      
      // Marketing & Digital
      "Digital Marketing",
      "Advertising Marketing",
      "Google Specialist",
      "Google Adwords Specialist",
      "Social Marketing Specialist",
      "Social Media Manager",
      
      // Business & Legal
      "Business Consulting",
      "Business Consultant",
      "Legal Services",
      "Financial Advisor",
      "Lawyer",
      
      // Language Services
      "Language Tutor",
      "Translator",
      
      // Creative Services
      "Design",
      "Writing",
      "Content Writer",
      "Graphic Designer",
      
      // Event Services
      "Wedding Planner",
      "Event Organizer"
    ]
  };

  const handleAddCategory = () => {
    if (newCategory.trim() !== "") {
      const tags = newTags.split(",").map(tag => tag.trim()).filter(tag => tag !== "");
      const newCustomCategory = {
        name: newCategory.trim(),
        tags,
        type: selectedType
      };
      setCustomCategories([...customCategories, newCustomCategory]);
      setNewCategory("");
      setNewTags("");
      setIsDialogOpen(false);
    }
  };

  const filteredCategories = [
    ...categories[selectedType] || [],
    ...customCategories
      .filter(cat => cat.type === selectedType)
      .map(cat => cat.name)
  ].filter(category => 
    category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getNationsArray = () => {
    return Object.keys(locations)
      .filter(key => key !== "international")
      .map(key => ({ 
        id: key,
        name: locations[key].name || key.charAt(0).toUpperCase() + key.slice(1)
      }));
  };

  const handleNationSelect = (nationId) => {
    setSelectedNation(nationId);
    setLocationQuery(""); // Reset location query when nation changes
    setIsNationDropdownOpen(false);
  };

  const getSelectedNationName = () => {
    const nation = locations[selectedNation];
    return nation ? (nation.name || selectedNation) : "Select Nation";
  };

  const filteredLocations:any = selectedType === "international" 
    ? [] 
    : (selectedNation === "italy" && locationQuery.toLowerCase() === "metropolitan")
      ? { metropolitanCities: locations.italy.metropolitanCities }
      : {
          provinces: locations[selectedNation]?.provinces.filter(province =>
            province.toLowerCase().includes(locationQuery.toLowerCase())
          ) || []
        };

  return (
    <div className="min-h-screen bg-white" style={{ textAlign: "left" }}>
      <SharedHeader11 />
      
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Type Selector - Fixed to display horizontally */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-md shadow-sm">
            <button
              onClick={() => setSelectedType("local-home")}
              className={`px-6 py-2 rounded-l-md border border-r-0 ${
                selectedType === "local-home" 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "text-gray-600 hover:bg-gray-100 border-gray-200"
              }`}
            >
              Home Services
            </button>
            <button
              onClick={() => setSelectedType("local-professional")}
              className={`px-6 py-2 border-y ${
                selectedType === "local-professional" 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "text-gray-600 hover:bg-gray-100 border-gray-200"
              }`}
            >
              Professional Services
            </button>
            <button
              onClick={() => setSelectedType("international")}
              className={`px-6 py-2 rounded-r-md border border-l-0 ${
                selectedType === "international" 
                  ? "bg-blue-600 text-white border-blue-600" 
                  : "text-gray-600 hover:bg-gray-100 border-gray-200"
              }`}
            >
              International
            </button>
          </div>
        </div>

        {/* Search Section */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              placeholder="Search location..."
              value={locationQuery}
              onChange={(e) => setLocationQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={selectedType === "international"} // Disable for international
            />
          </div>
        </div>

        {/* Add Category Button */}
        <button 
          onClick={() => setIsDialogOpen(true)}
          className="mb-8 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add New Category
        </button>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-12">
          {filteredCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-4 hover:shadow-md transition-shadow cursor-pointer bg-white"
            >
              <p className="text-center text-sm font-medium text-gray-800">{category}</p>
            </Card>
          ))}
        </div>

        {/* Add Category Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader className="flex justify-between items-center">
              <DialogTitle>Add New Category</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 rounded-full"
                onClick={() => setIsDialogOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium">Category Name</label>
                <Input
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  placeholder="Enter category name"
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tags (comma-separated)</label>
                <Input
                  value={newTags}
                  onChange={(e) => setNewTags(e.target.value)}
                  placeholder="Enter tags, separated by commas"
                  className="mt-1"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={handleAddCategory}>
                  Add Category
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Locations Section with inline dropdown */}
        <section>
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Available Locations
            </h2>
            
            {/* Nation Selector - Moved next to heading */}
            {selectedType !== "international" && (
              <div className="relative">
                <div 
                  className="flex items-center gap-2 px-3 py-1.5 border rounded-lg cursor-pointer bg-white hover:bg-gray-50 transition-colors"
                  onClick={() => setIsNationDropdownOpen(!isNationDropdownOpen)}
                >
                  <Globe className="h-4 w-4 text-blue-500" />
                  <span className="text-sm font-medium">{getSelectedNationName()}</span>
                  <ChevronDown className={`h-3 w-3 text-gray-500 transition-transform ${isNationDropdownOpen ? "transform rotate-180" : ""}`} />
                </div>
                
                {isNationDropdownOpen && (
                  <div className="absolute z-10 mt-1 w-48 right-0 sm:left-0 bg-white border rounded-lg shadow-lg">
                    <ul className="py-1">
                      {getNationsArray().map((nation) => (
                        <li 
                          key={nation.id}
                          className={`px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center justify-between ${selectedNation === nation.id ? "bg-blue-50 text-blue-600" : ""}`}
                          onClick={() => handleNationSelect(nation.id)}
                        >
                          <span>{nation.name}</span>
                          {selectedNation === nation.id && <Check className="h-4 w-4" />}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {selectedType === "international" ? (
            <p className="text-gray-600">Available worldwide - no specific locations</p>
          ) : (
            <div>
              {/* Show Metropolitan Cities for Italy if searched */}
              {selectedNation === "italy" && locationQuery.toLowerCase() === "metropolitan" && (
                <div className="mb-6">
                  <h3 className="font-medium mb-3">Metropolitan Cities</h3>
                  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {filteredLocations?.metropolitanCities?.map((city, cityIndex) => (
                      <div 
                        key={cityIndex}
                        className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer p-3 border rounded-lg"
                      >
                        {city}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Provinces/States and Cities */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredLocations?.provinces?.map((province, index) => {
                  const provinceLower = province.toLowerCase();
                  const cities = locations[selectedNation]?.cities[provinceLower] || [];
                  
                  return (
                    <Card key={index} className="p-4 bg-white">
                      <h3 className="font-medium mb-3">{province}</h3>
                      <div className="space-y-2">
                        {cities.map((city, cityIndex) => (
                          <div 
                            key={cityIndex}
                            className="text-sm text-gray-600 hover:text-blue-600 cursor-pointer"
                          >
                            {city}
                          </div>
                        ))}
                        {cities.length === 0 && (
                          <p className="text-sm text-gray-500 italic">No cities available</p>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </main>
      <div className="py-12"></div>
      <SharedFooter2 />
    </div>
  );
};

export default CategoriesAndLocation;