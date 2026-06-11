import React, { useState } from "react";
import { 
  CreditCard, ArrowUp, ArrowDown, Search, Filter,
  DollarSign, Clock, Wallet, ArrowRight, ChevronDown,
  BarChart4, Calendar, Download, Zap, AlertTriangle,
  Sun, Moon, Globe, MapPin, Settings, Plus, X, Trash
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/Button";
import { Badge } from "../components/ui/badge";
import SharedFooter2 from "../Footer/SharedFooter2";
import SharedHeader4 from "../Headers/SharedHeader4";

// Component for displaying a transaction row
const TransactionRow = ({ transaction }) => {
  const isCredit = transaction.type === "credit";
  const isEmergency = transaction.isEmergency;
  const isSubscription = transaction.isSubscription;
  
  return (
    <div className="py-4 hover:bg-gray-50 px-4 md:px-6 rounded-lg transition-colors border-b border-gray-100 last:border-b-0"   style={{ textAlign: "left" }}>
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className={`p-2 rounded-lg flex-shrink-0 ${
          isSubscription ? "bg-purple-100" : 
          isCredit ? (isEmergency ? "bg-red-100" : "bg-green-100") : "bg-blue-100"
        }`}>
          {isSubscription ? (
            <Clock className="h-5 w-5 text-purple-600" />
          ) : isCredit ? (
            <ArrowUp className={`h-5 w-5 ${isEmergency ? "text-red-600" : "text-green-600"}`} />
          ) : (
            <ArrowDown className="h-5 w-5 text-blue-600" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <p className="font-medium text-gray-900 truncate">{transaction.description}</p>
            <div className="flex flex-wrap gap-1">
              {isEmergency && !isSubscription && (
                <Badge variant="destructive" className="text-xs whitespace-nowrap">Emergency</Badge>
              )}
              {isSubscription && (
                <Badge variant={undefined}  className="bg-purple-100 text-purple-700 text-xs whitespace-nowrap">Subscription</Badge>
              )}
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-1">{transaction.date}</p>
          {transaction.period && (
            <p className="text-xs text-gray-500">{transaction.period}</p>
          )}
        </div>
        
        <div className="text-right mt-2 sm:mt-0 flex-shrink-0">
          <p className={`font-medium ${
            isSubscription ? "text-purple-600" :
            isCredit ? (isEmergency ? "text-red-600" : "text-green-600") : "text-blue-600"
          }`}>
            {isCredit || isSubscription ? "+" : "-"}${transaction.amount}
          </p>
          {transaction.discount && (
            <p className="text-xs text-green-600">Saved ${transaction.discount}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Credit package component for regular credits
const CreditPackage = ({ package: pkg, onSelect }) => {
  return (
    <Card className="overflow-hidden h-full flex flex-col transition-all duration-300 hover:shadow-lg"   style={{ textAlign: "left" }}> 
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="p-2 rounded-lg bg-blue-100">
            <Wallet className="h-5 w-5 text-blue-600" />
          </div>
          {pkg.popular && (
            <Badge variant={undefined} className="bg-blue-100 text-blue-700 font-medium">
              Popular
            </Badge>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">${pkg.amount} Credits</h3>
        
        <div className="mt-auto pt-3">
          <div className="flex items-baseline">
            <span className="text-2xl font-bold text-gray-900">${pkg.finalPrice}</span>
            {pkg.discount > 0 && (
              <span className="text-sm line-through text-gray-400 ml-2">${pkg.amount}</span>
            )}
          </div>
          {pkg.discount > 0 && (
            <span className="text-sm font-medium text-green-600 mt-1 block">
              Save {pkg.discountPercent}%
            </span>
          )}
        </div>
      </div>

      <Button 
        className="w-full rounded-t-none py-3 bg-blue-600 hover:bg-blue-700 text-white" 
        onClick={() => onSelect(pkg)}
      >
        Buy Credits
      </Button>
    </Card>
  );
};

// Subscription package component
const SubscriptionPackage = ({ selectedOptions, currencySymbol }) => {
  const { timeSlot, provinces, categories } = selectedOptions;
  
  const basePrice = timeSlot === "day" ? 300 : timeSlot === "night" ? 250 : 500;
  const provincePrice = (provinces.length - 1) * 50;
  const categoryPrice = (categories.length - 1) * 75;
  const totalPrice = basePrice + provincePrice + categoryPrice;
  const discount = totalPrice * 0.1;
  const finalPrice = totalPrice - discount;
  
  const timeSlotLabel = 
    timeSlot === "day" ? "6am - 6pm" : 
    timeSlot === "night" ? "6pm - 6am" : 
    "All Day (24 hours)";
  
  return (
    <Card className="p-6 border-purple-200 shadow-md h-full flex flex-col"   style={{ textAlign: "left" }}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 rounded-lg bg-purple-100">
          <Clock className="h-5 w-5 text-purple-600" />
        </div>
        <Badge variant={undefined} className="bg-purple-100 text-purple-700 font-medium">
          Emergency Subscription
        </Badge>
      </div>
      
      <h3 className="text-xl font-bold text-gray-900 mb-4">Subscription Summary</h3>
      
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">Time Slot:</span>
          </div>
          <span className="font-medium">{timeSlotLabel}</span>
        </div>
        
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">Provinces:</span>
          </div>
          <span className="font-medium text-right max-w-[60%]">{provinces.join(", ")}</span>
        </div>
        
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <Settings className="h-4 w-4 text-gray-500" />
            <span className="text-gray-700">Categories:</span>
          </div>
          <span className="font-medium text-right max-w-[60%]">{categories.join(", ")}</span>
        </div>
      </div>
      
      <div className="space-y-2 mb-6 border-t border-b py-4">
        <div className="flex justify-between">
          <span className="text-gray-700">Base Price:</span>
          <span className="font-medium">{currencySymbol}{basePrice}</span>
        </div>
        
        {provincePrice > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-700">Additional Provinces:</span>
            <span className="font-medium">{currencySymbol}{provincePrice}</span>
          </div>
        )}
        
        {categoryPrice > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-700">Additional Categories:</span>
            <span className="font-medium">{currencySymbol}{categoryPrice}</span>
          </div>
        )}
        
        <div className="flex justify-between">
          <span className="text-gray-700">Discount (10%):</span>
          <span className="font-medium text-green-600">-{currencySymbol}{discount}</span>
        </div>
        
        <div className="flex justify-between pt-2 border-t">
          <span className="font-bold text-gray-900">Total:</span>
          <span className="font-bold text-lg text-purple-600">{currencySymbol}{finalPrice}</span>
        </div>
      </div>
      
      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white mt-auto">
        Purchase Subscription
      </Button>
    </Card>
  );
};

// Main Credits Page Component
const CreditsPage = () => {
  const [selectedPeriod, setSelectedPeriod] = useState("all");
  const [selectedType, setSelectedType] = useState("all");
  const [creditType, setCreditType] = useState("regular");
  const [searchQuery, setSearchQuery] = useState("");

  // Currency selection
  const [currency, setCurrency] = useState("CAD");
  const currencySymbols = {
    "CAD": "$",
    "USD": "$",
    "GBP": "£",
    "AUD": "A$",
    "NZD": "NZ$",
    "CZK": "Kč",
    "EUR": "€"
  };
  
  // Emergency subscription options
  const [subscriptionOptions, setSubscriptionOptions] = useState({
    timeSlot: "day",
    provinces: ["Toronto"],
    categories: ["Plumber"]
  });
  
  const availableProvinces = ["Toronto", "Montreal", "Vancouver", "Calgary", "Ottawa"];
  const availableCategories = ["Plumber", "Electrician", "Carpenter", "Painter", "HVAC Technician"];
  
  const addProvince = (province) => {
    if (!subscriptionOptions.provinces.includes(province)) {
      setSubscriptionOptions({
        ...subscriptionOptions,
        provinces: [...subscriptionOptions.provinces, province]
      });
    }
  };
  
  const removeProvince = (province) => {
    if (subscriptionOptions.provinces.length > 1) {
      setSubscriptionOptions({
        ...subscriptionOptions,
        provinces: subscriptionOptions.provinces.filter(p => p !== province)
      });
    }
  };
  
  const addCategory = (category) => {
    if (!subscriptionOptions.categories.includes(category)) {
      setSubscriptionOptions({
        ...subscriptionOptions,
        categories: [...subscriptionOptions.categories, category]
      });
    }
  };
  
  const removeCategory = (category) => {
    if (subscriptionOptions.categories.length > 1) {
      setSubscriptionOptions({
        ...subscriptionOptions,
        categories: subscriptionOptions.categories.filter(c => c !== category)
      });
    }
  };

  const regularCreditPackages = [
    { amount: 100, discountPercent: 10, discount: 10, finalPrice: 90, popular: false },
    { amount: 300, discountPercent: 15, discount: 45, finalPrice: 255, popular: true },
    { amount: 500, discountPercent: 20, discount: 100, finalPrice: 400, popular: false }
  ];

  const transactions = [
    { type: "credit", description: "Credit Purchase", amount: 300, discount: 45, date: "Today, 2:30 PM", isEmergency: false },
    { type: "subscription", description: "Emergency Subscription", amount: 270, discount: 30, date: "Yesterday, 10:15 AM", isEmergency: true, isSubscription: true, period: "Mar 1 - Mar 31" },
    { type: "debit", description: "Emergency Quote Request", amount: 25, date: "Feb 25, 2025", isEmergency: true },
    { type: "subscription", description: "Category Addition: Electrician", amount: 67.5, date: "Feb 20, 2025", isSubscription: true, period: "Remaining subscription period" }
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center w-full"   style={{ textAlign: "left" }}> 
      <SharedHeader4 />
      
      {/* Main content wrapper */}
      <div className="w-full max-w-6xl px-4 sm:px-6 lg:px-8 mx-auto pt-8 sm:pt-12 pb-16"   style={{ textAlign: "left" }}> 
        <div className="w-full">
          {/* Header Section */}
          <div className="mb-6 sm:mb-8 text-center">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-2">Credits & Subscriptions</h1>
            <p className="text-gray-600 text-sm sm:text-base">Manage your credits and emergency service subscriptions</p>
          </div>
          
          {/* Currency Selector */}
          <div className="mb-5 sm:mb-6 flex justify-center sm:justify-end">
            <div className="flex items-center gap-2 bg-white border rounded-lg shadow-sm p-1.5">
              <label htmlFor="currency" className="text-xs sm:text-sm font-medium text-gray-700 pl-1.5">Currency:</label>
              <select 
                id="currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="text-xs sm:text-sm border-0 rounded-md focus:ring-2 focus:ring-blue-500 py-1 pr-2 bg-transparent"
              >
                <option value="CAD">CAD</option>
                <option value="USD">USD</option>
                <option value="GBP">GBP</option>
                <option value="AUD">AUD</option>
                <option value="NZD">NZD</option>
                <option value="CZK">CZK</option>
                <option value="EUR">EUR</option>
              </select>
            </div>
          </div>

          {/* Credit Balance & Quick Actions */}
          <div className="grid gap-4 sm:gap-5 md:gap-6 grid-cols-1 md:grid-cols-3 mb-6 sm:mb-8">
            <Card className="overflow-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white h-full">
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <CreditCard className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <Button variant="ghost" className="text-white hover:bg-white/10 text-xs sm:text-sm py-1 px-2.5 h-auto">
                    View Details
                  </Button>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-1">{currencySymbols[currency]}1,240</h2>
                <p className="text-blue-100 text-sm">Available Credit Balance</p>
              </div>
            </Card>

            <Card className="overflow-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white h-full">
              <div className="p-4 sm:p-5 md:p-6">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="p-2 bg-white/10 rounded-lg">
                    <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <Button variant="ghost" className="text-white hover:bg-white/10 text-xs sm:text-sm py-1 px-2.5 h-auto">
                    View Details
                  </Button>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-1">Active</h2>
                <p className="text-purple-100 text-sm">Toronto Plumbing (6am-6pm)</p>
              </div>
            </Card>

            <Card className="overflow-hidden h-full">
              <div className="p-4 sm:p-5 md:p-6 h-full flex flex-col">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 text-sm sm:text-base">Subscription Status</h3>
                    <p className="text-xs sm:text-sm text-gray-500">Active until Mar 31, 2025</p>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-auto text-xs sm:text-sm">
                  Manage Subscriptions
                </Button>
              </div>
            </Card>
          </div>

          {/* Credit Type Tabs */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-5 sm:mb-6 gap-3 sm:gap-0">
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">Purchase Options</h2>
            <div className="flex gap-2 w-full sm:w-auto">
              <Button 
                variant={creditType === "regular" ? "default" : "outline"}
                onClick={() => setCreditType("regular")}
                className="flex-1 sm:flex-none text-xs sm:text-sm py-2 px-3 sm:py-2 sm:px-4 h-auto"
              >
                Regular Credits
              </Button>
              <Button 
                variant={creditType === "emergency" ? "default" : "outline"}
                className={`flex-1 sm:flex-none text-xs sm:text-sm py-2 px-3 sm:py-2 sm:px-4 h-auto ${creditType === "emergency" ? "bg-purple-600 hover:bg-purple-700" : ""}`}
                onClick={() => setCreditType("emergency")}
              >
                <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4 mr-1 sm:mr-2" />
                Emergency Subscription
              </Button>
            </div>
          </div>
          
          {/* Regular Credits Section */}
          {creditType === "regular" && (
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="bg-blue-50 rounded-lg p-3 sm:p-4 mb-5 sm:mb-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-blue-100 rounded-full flex-shrink-0">
                    <DollarSign className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-blue-800 mb-1 text-sm sm:text-base">Volume Discounts Available</h3>
                    <p className="text-xs sm:text-sm text-blue-600">
                      Purchase more credits to receive higher discounts. Unused credits never expire.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {regularCreditPackages.map((pkg, index) => (
                  <CreditPackage
                    key={index}
                    package={pkg}
                    onSelect={() => console.log("Selected package:", pkg)}
                  />
                ))}
              </div>
            </div>
          )}
          
          {/* Emergency Subscription Section */}
          {creditType === "emergency" && (
            <div className="mb-8 sm:mb-10 md:mb-12">
              <div className="bg-purple-50 rounded-lg p-3 sm:p-4 mb-5 sm:mb-6">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-purple-100 rounded-full flex-shrink-0">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-purple-800 mb-1 text-sm sm:text-base">Emergency Service Subscriptions</h3>
                    <p className="text-xs sm:text-sm text-purple-600">
                      Subscribe to receive emergency requests for your services in specific locations and time periods.
                      All matched requests will be sent directly to you via WhatsApp.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-8">
                {/* Subscription Options */}
                <div className="space-y-5 sm:space-y-6">
                  <Card className="overflow-hidden">
                    <div className="p-4 sm:p-6">
                      <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-3 sm:mb-4">Subscription Options</h3>
                      
                      {/* Time Slot Selection */}
                      <div className="mb-5 sm:mb-6">
                        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">Time Slot</label>
                        <div className="grid grid-cols-3 gap-2">
                          <button 
                            className={`p-2 sm:p-3 border rounded-lg flex flex-col items-center transition-colors ${
                              subscriptionOptions.timeSlot === "day" 
                                ? "bg-purple-100 border-purple-300 text-purple-700" 
                                : "hover:bg-gray-50 border-gray-200"
                            }`}
                            onClick={() => setSubscriptionOptions({
                              ...subscriptionOptions,
                              timeSlot: "day"
                            })}
                          >
                            <Sun className="h-4 w-4 sm:h-5 sm:w-5 mb-1" />
                            <span className="text-xs sm:text-sm">Day</span>
                            <span className="text-[10px] sm:text-xs text-gray-500">6am - 6pm</span>
                          </button>
                          <button 
                            className={`p-2 sm:p-3 border rounded-lg flex flex-col items-center transition-colors ${
                              subscriptionOptions.timeSlot === "night" 
                                ? "bg-purple-100 border-purple-300 text-purple-700" 
                                : "hover:bg-gray-50 border-gray-200"
                            }`}
                            onClick={() => setSubscriptionOptions({
                              ...subscriptionOptions,
                              timeSlot: "night"
                            })}
                          >
                            <Moon className="h-4 w-4 sm:h-5 sm:w-5 mb-1" />
                            <span className="text-xs sm:text-sm">Night</span>
                            <span className="text-[10px] sm:text-xs text-gray-500">6pm - 6am</span>
                          </button>
                          <button 
                            className={`p-2 sm:p-3 border rounded-lg flex flex-col items-center transition-colors ${
                              subscriptionOptions.timeSlot === "fullDay" 
                                ? "bg-purple-100 border-purple-300 text-purple-700" 
                                : "hover:bg-gray-50 border-gray-200"
                            }`}
                            onClick={() => setSubscriptionOptions({
                              ...subscriptionOptions,
                              timeSlot: "fullDay"
                            })}
                          >
                            <Clock className="h-4 w-4 sm:h-5 sm:w-5 mb-1" />
                            <span className="text-xs sm:text-sm">Full Day</span>
                            <span className="text-[10px] sm:text-xs text-gray-500">24 hours</span>
                          </button>
                        </div>
                      </div>
                      
                      {/* Province Selection */}
                      <div className="mb-5 sm:mb-6">
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-xs sm:text-sm font-medium text-gray-700">Provinces</label>
                          <div className="relative">
                            <select 
                              className="text-xs sm:text-sm border rounded-lg pr-6 sm:pr-8 pl-2 sm:pl-3 py-1 sm:py-1.5 focus:ring-2 focus:ring-blue-500"
                              onChange={(e) => {
                                if (e.target.value) addProvince(e.target.value);
                                e.target.value = "";
                              }}
                              value=""
                            >
                              <option value="">Add province...</option>
                              {availableProvinces
                                .filter(p => !subscriptionOptions.provinces.includes(p))
                                .map(province => (
                                  <option key={province} value={province}>{province}</option>
                                ))
                              }
                            </select>
                            <Plus className="h-3 sm:h-4 w-3 sm:w-4 absolute right-2 sm:right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {subscriptionOptions.provinces.map(province => (
                            <div key={province} className="bg-gray-100 rounded-full px-2 sm:px-3 py-0.5 sm:py-1 flex items-center gap-1 transition-colors hover:bg-gray-200">
                              <span className="text-xs sm:text-sm">{province}</span>
                              <button 
                                onClick={() => removeProvince(province)}
                                className="text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label={`Remove ${province}`}
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      {/* Category Selection */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-xs sm:text-sm font-medium text-gray-700">Service Categories</label>
                          <div className="relative">
                            <select 
                              className="text-xs sm:text-sm border rounded-lg pr-6 sm:pr-8 pl-2 sm:pl-3 py-1 sm:py-1.5 focus:ring-2 focus:ring-blue-500"
                              onChange={(e) => {
                                if (e.target.value) addCategory(e.target.value);
                                e.target.value = "";
                              }}
                              value=""
                            >
                              <option value="">Add category...</option>
                              {availableCategories
                                .filter(c => !subscriptionOptions.categories.includes(c))
                                .map(category => (
                                  <option key={category} value={category}>{category}</option>
                                ))
                              }
                            </select>
                            <Plus className="h-3 sm:h-4 w-3 sm:w-4 absolute right-2 sm:right-2.5 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {subscriptionOptions.categories.map(category => (
                            <div key={category} className="bg-gray-100 rounded-full px-2 sm:px-3 py-0.5 sm:py-1 flex items-center gap-1 transition-colors hover:bg-gray-200">
                              <span className="text-xs sm:text-sm">{category}</span>
                              <button 
                                onClick={() => removeCategory(category)}
                                className="text-gray-500 hover:text-gray-700 transition-colors"
                                aria-label={`Remove ${category}`}
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                  
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 sm:p-4">
                    <div className="flex items-start gap-3">
                    <div className="p-1 bg-amber-100 rounded-full flex-shrink-0">
                        <AlertTriangle className="h-4 w-4 text-amber-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-amber-800 text-xs sm:text-sm mb-1">Important Information</h3>
                        <p className="text-xs sm:text-sm text-amber-700">
                          Emergency subscription allows you to receive requests directly via WhatsApp. 
                          You&apos;ll be the exclusive service provider for the selected categories in your chosen provinces 
                          during your selected time slot.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Subscription Summary */}
                <SubscriptionPackage 
                  selectedOptions={subscriptionOptions}
                  currencySymbol={currencySymbols[currency]}
                />
              </div>
            </div>
          )}

          {/* Transaction History */}
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="p-4 sm:p-5 md:p-6 border-b">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Transaction History</h2>
                <Button variant="outline" className="gap-2 text-xs sm:text-sm py-1.5 px-3 h-auto">
                  <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  Export
                </Button>
              </div>

              {/* Filters */}
              <div className="mt-4 sm:mt-5 grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4">
                <div className="md:col-span-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 sm:h-4 sm:w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search transactions..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2 border rounded-lg text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-1 md:col-span-3 gap-2 sm:gap-3">
                  <select 
                    className="border rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedPeriod}
                    onChange={(e) => setSelectedPeriod(e.target.value)}
                  >
                    <option value="all">All Time</option>
                    <option value="month">This Month</option>
                    <option value="week">This Week</option>
                  </select>
                </div>

                <div className="md:col-span-3">
                  <select
                    className="w-full border rounded-lg px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="credits">Credits</option>
                    <option value="subscription">Subscriptions</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              {transactions.map((transaction, index) => (
                <TransactionRow key={index} transaction={transaction} />
              ))}
            </div>

            <div className="p-4 sm:p-5 md:p-6 border-t">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                <p className="text-xs sm:text-sm text-gray-500">
                  Showing 4 of 24 transactions
                </p>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" disabled className="flex-1 sm:flex-none text-xs sm:text-sm py-1.5 px-3 h-auto">
                    Previous
                  </Button>
                  <Button variant="outline" className="flex-1 sm:flex-none text-xs sm:text-sm py-1.5 px-3 h-auto">
                    Next
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <br></br>
      <br></br>
      <br></br>

      <SharedFooter2 />
    </div>
  );
};

export default CreditsPage;