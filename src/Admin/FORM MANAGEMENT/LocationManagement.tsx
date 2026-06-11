import React, { useState, useEffect } from "react";
import { MapPin, Globe, Plus, Edit, Trash2, Save, Search, Filter, ArrowLeft, ChevronDown, X, Building2, Check, AlertCircle, FileText } from "lucide-react";
import { Card } from "../../components/ui/card";
import { Button } from "../../components/ui/Button";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../../components/ui/dialog";
import AdminHeader from "../../Headers/AdminHeader";

const LocationManagement = () => {
  const [activeTab, setActiveTab] = useState("countries");
  const [searchQuery, setSearchQuery] = useState("");
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [currentLocation, setCurrentLocation] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [seoDialogOpen, setSeoDialogOpen] = useState(false);
  const [bulkImportDialogOpen, setBulkImportDialogOpen] = useState(false);
  const [importData, setImportData] = useState("");

  const [formData, setFormData] = useState<any>({
    id: "", name: "", slug: "", code: "", status: "active", parent: "", locationType: "country"
  });

  const [seoFormData, setSeoFormData] = useState({
    title: "", description: "", keywords: "", canonicalUrl: "", ogTitle: "", ogDescription: "", ogImage: ""
  });

  const [countries, setCountries] = useState([
    { id: "canada", name: "Canada", code: "CA", status: "active", slug: "canada", locationType: "country" },
    { id: "usa", name: "United States", code: "US", status: "active", slug: "usa", locationType: "country" },
    { id: "italy", name: "Italy", code: "IT", status: "active", slug: "italy", locationType: "country" },
    { id: "uk", name: "United Kingdom", code: "GB", status: "inactive", slug: "uk", locationType: "country" },
    { id: "germany", name: "Germany", code: "DE", status: "active", slug: "germany", locationType: "country" }
  ]);

  const [regions, setRegions] = useState([
    { id: "ontario", name: "Ontario", country: "canada", status: "active", slug: "ontario", locationType: "region" },
    { id: "british-columbia", name: "British Columbia", country: "canada", status: "active", slug: "british-columbia", locationType: "region" },
    { id: "quebec", name: "Quebec", country: "canada", status: "active", slug: "quebec", locationType: "region" },
    { id: "alberta", name: "Alberta", country: "canada", status: "active", slug: "alberta", locationType: "region" },
    { id: "lombardy", name: "Lombardy", country: "italy", status: "active", slug: "lombardy", locationType: "region" },
    { id: "lazio", name: "Lazio", country: "italy", status: "active", slug: "lazio", locationType: "region" },
    { id: "veneto", name: "Veneto", country: "italy", status: "active", slug: "veneto", locationType: "region" },
    { id: "sicily", name: "Sicily", country: "italy", status: "active", slug: "sicily", locationType: "region" },
    { id: "california", name: "California", country: "usa", status: "active", slug: "california", locationType: "region" },
    { id: "new-york", name: "New York", country: "usa", status: "active", slug: "new-york", locationType: "region" },
    { id: "texas", name: "Texas", country: "usa", status: "active", slug: "texas", locationType: "region" }
  ]);

  const [cities, setCities] = useState([
    { id: "toronto", name: "Toronto", region: "ontario", country: "canada", status: "active", slug: "toronto", locationType: "city" },
    { id: "vancouver", name: "Vancouver", region: "british-columbia", country: "canada", status: "active", slug: "vancouver", locationType: "city" },
    { id: "montreal", name: "Montreal", region: "quebec", country: "canada", status: "active", slug: "montreal", locationType: "city" },
    { id: "calgary", name: "Calgary", region: "alberta", country: "canada", status: "active", slug: "calgary", locationType: "city" },
    { id: "milan", name: "Milan", region: "lombardy", country: "italy", status: "active", slug: "milan", locationType: "city" },
    { id: "rome", name: "Rome", region: "lazio", country: "italy", status: "active", slug: "rome", locationType: "city" },
    { id: "venice", name: "Venice", region: "veneto", country: "italy", status: "active", slug: "venice", locationType: "city" },
    { id: "palermo", name: "Palermo", region: "sicily", country: "italy", status: "active", slug: "palermo", locationType: "city" },
    { id: "los-angeles", name: "Los Angeles", region: "california", country: "usa", status: "active", slug: "los-angeles", locationType: "city" },
    { id: "new-york-city", name: "New York City", region: "new-york", country: "usa", status: "active", slug: "new-york-city", locationType: "city" },
    { id: "houston", name: "Houston", region: "texas", country: "usa", status: "active", slug: "houston", locationType: "city" }
  ]);

  const [metropolitanCities, setMetropolitanCities] = useState([
    { id: "rome-metro", name: "Rome Metropolitan City", country: "italy", status: "active", slug: "rome-metropolitan-city", locationType: "metropolitan" },
    { id: "milan-metro", name: "Milan Metropolitan City", country: "italy", status: "active", slug: "milan-metropolitan-city", locationType: "metropolitan" },
    { id: "naples-metro", name: "Naples Metropolitan City", country: "italy", status: "active", slug: "naples-metropolitan-city", locationType: "metropolitan" }
  ]);

  const resetFormData = () => {
    setFormData({
      id: "", name: "", slug: "", code: "", status: "active", parent: "", locationType: activeTab === "countries" ? "country" : activeTab === "regions" ? "region" : activeTab === "metro" ? "metropolitan" : "city"
    });
  };

  const resetSeoFormData = () => {
    setSeoFormData({
      title: "", description: "", keywords: "", canonicalUrl: "", ogTitle: "", ogDescription: "", ogImage: ""
    });
  };

  const generateSlug = (name) => {
    return name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    if (name === "name") {
      setFormData({ ...formData, name: value, slug: generateSlug(value) });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSeoFormChange = (e) => {
    const { name, value } = e.target;
    setSeoFormData({ ...seoFormData, [name]: value });
  };

  const handleAdd = () => {
    resetFormData();
    setAddDialogOpen(true);
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    if (item.locationType === "country") {
      setFormData({ id: item.id, name: item.name, slug: item.slug, code: item.code, status: item.status, locationType: "country" });
    } else if (item.locationType === "region") {
      setFormData({ id: item.id, name: item.name, slug: item.slug, status: item.status, parent: item.country, locationType: "region" });
    } else if (item.locationType === "metropolitan") {
      setFormData({ id: item.id, name: item.name, slug: item.slug, status: item.status, parent: item.country, locationType: "metropolitan" });
    } else {
      setFormData({ id: item.id, name: item.name, slug: item.slug, status: item.status, parent: item.region, country: item.country, locationType: "city" });
    }
    setEditDialogOpen(true);
  };

  const handleDelete = (item) => {
    setSelectedItem(item);
    setDeleteDialogOpen(true);
  };

  const handleSeo = (item) => {
    setSelectedItem(item);
    setSeoFormData({
      title: `${item.name} Services - Find Local Providers`,
      description: `Find the best service providers in ${item.name}. Browse top-rated professionals and request quotes.`,
      keywords: `${item.name}, services, local providers, professionals`,
      canonicalUrl: `https://example.com/${item.locationType}/${item.slug}`,
      ogTitle: `${item.name} Services - Find Local Providers`,
      ogDescription: `Find the best service providers in ${item.name}. Browse top-rated professionals and request quotes.`,
      ogImage: ""
    });
    setSeoDialogOpen(true);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newItem = { ...formData };
    if (formData.locationType === "country") {
      setCountries([...countries, newItem]);
    } else if (formData.locationType === "region") {
      setRegions([...regions, newItem]);
    } else if (formData.locationType === "metropolitan") {
      setMetropolitanCities([...metropolitanCities, newItem]);
    } else {
      setCities([...cities, newItem]);
    }
    setAddDialogOpen(false);
    resetFormData();
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (formData.locationType === "country") {
      setCountries(countries.map(country => country.id === formData.id ? { ...formData } : country));
    } else if (formData.locationType === "region") {
      setRegions(regions.map(region => region.id === formData.id ? { ...formData } : region));
    } else if (formData.locationType === "metropolitan") {
      setMetropolitanCities(metropolitanCities.map(metro => metro.id === formData.id ? { ...formData } : metro));
    } else {
      setCities(cities.map(city => city.id === formData.id ? { ...formData } : city));
    }
    setEditDialogOpen(false);
  };

  const handleDeleteConfirm = () => {
    if (selectedItem.locationType === "country") {
      setCountries(countries.filter(country => country.id !== selectedItem.id));
    } else if (selectedItem.locationType === "region") {
      setRegions(regions.filter(region => region.id !== selectedItem.id));
    } else if (selectedItem.locationType === "metropolitan") {
      setMetropolitanCities(metropolitanCities.filter(metro => metro.id !== selectedItem.id));
    } else {
      setCities(cities.filter(city => city.id !== selectedItem.id));
    }
    setDeleteDialogOpen(false);
  };

  const handleSeoSubmit = (e) => {
    e.preventDefault();
    setSeoDialogOpen(false);
    resetSeoFormData();
  };

  const handleBulkImport = (e) => {
    e.preventDefault();
    setBulkImportDialogOpen(false);
    setImportData("");
  };

  const getFilteredItems = () => {
    const query = searchQuery.toLowerCase();
    if (activeTab === "countries") {
      return countries.filter(country => country.name.toLowerCase().includes(query) || country.code.toLowerCase().includes(query));
    } else if (activeTab === "regions") {
      return regions.filter(region => region.name.toLowerCase().includes(query) || (selectedCountry ? region.country === selectedCountry.id : true));
    } else if (activeTab === "metro") {
      return metropolitanCities.filter(metro => metro.name.toLowerCase().includes(query) && (selectedCountry ? metro.country === selectedCountry.id : true));
    } else {
      return cities.filter(city => city.name.toLowerCase().includes(query) && (selectedCountry ? city.country === selectedCountry.id : true) && (selectedRegion ? city.region === selectedRegion.id : true));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" style={{ textAlign: "left" }}>
      <AdminHeader />
      <main className="lg:pl-64 pt-16">
        <div className="p-4 sm:p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Location Management</h1>
                <p className="text-gray-600 mt-1">Manage countries, regions, and cities for your platform</p>
              </div>
              <div className="flex gap-2 flex-col sm:flex-row">
                <Button variant="outline" onClick={() => setBulkImportDialogOpen(true)} className="w-full sm:w-auto"><FileText className="h-4 w-4 mr-2" />Bulk Import</Button>
                <Button onClick={handleAdd} className="w-full sm:w-auto"><Plus className="h-4 w-4 mr-2" />Add Location</Button>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="p-4 sm:p-6"><div className="flex justify-between items-start"><div><p className="text-sm text-gray-500">Total Countries</p><p className="text-2xl font-semibold mt-1">{countries.length}</p></div><div className="p-2 bg-blue-100 rounded-lg"><Globe className="h-5 w-5 text-blue-600" /></div></div></Card>
              <Card className="p-4 sm:p-6"><div className="flex justify-between items-start"><div><p className="text-sm text-gray-500">Total Regions</p><p className="text-2xl font-semibold mt-1">{regions.length}</p></div><div className="p-2 bg-green-100 rounded-lg"><MapPin className="h-5 w-5 text-green-600" /></div></div></Card>
              <Card className="p-4 sm:p-6"><div className="flex justify-between items-start"><div><p className="text-sm text-gray-500">Total Cities</p><p className="text-2xl font-semibold mt-1">{cities.length}</p></div><div className="p-2 bg-purple-100 rounded-lg"><Building2 className="h-5 w-5 text-purple-600" /></div></div></Card>
              <Card className="p-4 sm:p-6"><div className="flex justify-between items-start"><div><p className="text-sm text-gray-500">Active Locations</p><p className="text-2xl font-semibold mt-1">{countries.filter(c => c.status === "active").length + regions.filter(r => r.status === "active").length + cities.filter(c => c.status === "active").length}</p></div><div className="p-2 bg-yellow-100 rounded-lg"><Check className="h-5 w-5 text-yellow-600" /></div></div></Card>
            </div>
            <div className="mb-8 border-b overflow-x-auto">
              <div className="flex gap-4 px-2 min-w-max">{["countries", "regions", "cities", "metro"].map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`py-3 px-2 text-sm relative ${activeTab === tab ? "text-blue-600" : "text-gray-600 hover:text-gray-900"}`}>
                  <span>{tab.charAt(0).toUpperCase() + tab.slice(1)}</span>
                  {activeTab === tab && (<div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />)}
                </button>
              ))}</div>
              <div className="flex gap-2 mt-4 w-full sm:w-auto">
                <div className="relative w-full sm:w-64"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" /><Input type="text" placeholder={`Search ${activeTab}...`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-9 text-sm" /></div>
              </div>
            </div>
            {(activeTab === "regions" || activeTab === "cities" || activeTab === "metro") && (
              <div className="flex items-center gap-2 mb-4 flex-wrap">
                <Button variant="ghost" size="sm" onClick={() => { setSelectedCountry(null); setSelectedRegion(null); }} className="text-sm"><Globe className="h-4 w-4 mr-1" />All Countries</Button>
                {selectedCountry && (<><ChevronDown className="h-4 w-4 text-gray-400" /><Button variant="ghost" size="sm" onClick={() => setSelectedRegion(null)} className="text-sm"><MapPin className="h-4 w-4 mr-1" />{countries.find(c => c.id === selectedCountry.id)?.name}</Button></>)}
                {selectedRegion && activeTab === "cities" && (<><ChevronDown className="h-4 w-4 text-gray-400" /><Button variant="ghost" size="sm" className="text-sm"><Building2 className="h-4 w-4 mr-1" />{regions.find(r => r.id === selectedRegion.id)?.name}</Button></>)}
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {activeTab === "countries" && getFilteredItems().map((country) => (
                <Card key={country.id} className="overflow-hidden">
                  <div className="p-4 sm:p-6"><div className="flex justify-between items-start flex-col sm:flex-row gap-2 sm:gap-4"><div><div className="flex items-center gap-2 flex-wrap"><h3 className="font-medium">{country.name}</h3><Badge variant="outline" className="text-xs">{country.code}</Badge><Badge variant={undefined} className={country.status === "active" ? "bg-green-100 text-green-700 text-xs" : "bg-gray-100 text-gray-700 text-xs"}>{country.status.charAt(0).toUpperCase() + country.status.slice(1)}</Badge></div><p className="text-sm text-gray-500 mt-1">Slug: {country.slug}</p></div><div className="flex gap-1 flex-wrap"><Button variant="ghost" size="sm" onClick={() => handleSeo(country)} className="text-xs"><FileText className="h-4 w-4" /></Button><Button variant="ghost" size="sm" onClick={() => handleEdit(country)} className="text-xs"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm" className="text-red-600 text-xs" onClick={() => handleDelete(country)}><Trash2 className="h-4 w-4" /></Button></div></div></div>
                  <div className="bg-gray-50 p-3 sm:p-4 flex justify-between items-center border-t flex-col sm:flex-row gap-2"><div className="flex gap-2 text-sm flex-wrap"><span className="text-gray-500">{regions.filter(r => r.country === country.id).length} Regions</span><span className="text-gray-500">{cities.filter(c => c.country === country.id).length} Cities</span></div><Button variant="ghost" size="sm" onClick={() => { setSelectedCountry(country); setActiveTab("regions"); }} className="text-xs">View Regions</Button></div>
                </Card>
              ))}
              {activeTab === "regions" && (!selectedCountry ? (
                countries.map((country) => (
                  <Card key={country.id} className="p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedCountry(country)}>
                    <div className="flex justify-between items-center flex-col sm:flex-row gap-2"><div><h3 className="font-medium">{country.name}</h3><p className="text-sm text-gray-500 mt-1">{regions.filter(r => r.country === country.id).length} Regions</p></div><ChevronDown className="h-5 w-5 text-gray-400" /></div>
                  </Card>
                ))
              ) : (
                getFilteredItems().map((region) => (
                  <Card key={region.id} className="overflow-hidden">
                    <div className="p-4 sm:p-6"><div className="flex justify-between items-start flex-col sm:flex-row gap-2 sm:gap-4"><div><div className="flex items-center gap-2 flex-wrap"><h3 className="font-medium">{region.name}</h3><Badge variant={undefined} className={region.status === "active" ? "bg-green-100 text-green-700 text-xs" : "bg-gray-100 text-gray-700 text-xs"}>{region.status.charAt(0).toUpperCase() + region.status.slice(1)}</Badge></div><p className="text-sm text-gray-500 mt-1">Slug: {region.slug}</p></div><div className="flex gap-1 flex-wrap"><Button variant="ghost" size="sm" onClick={() => handleSeo(region)} className="text-xs"><FileText className="h-4 w-4" /></Button><Button variant="ghost" size="sm" onClick={() => handleEdit(region)} className="text-xs"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm" className="text-red-600 text-xs" onClick={() => handleDelete(region)}><Trash2 className="h-4 w-4" /></Button></div></div></div>
                    <div className="bg-gray-50 p-3 sm:p-4 flex justify-between items-center border-t flex-col sm:flex-row gap-2"><div className="flex gap-2 text-sm flex-wrap"><span className="text-gray-500">{cities.filter(c => c.region === region.id).length} Cities</span></div><Button variant="ghost" size="sm" onClick={() => { setSelectedRegion(region); setActiveTab("cities"); }} className="text-xs">View Cities</Button></div>
                  </Card>
                ))
              ))}
              {activeTab === "cities" && (!selectedCountry ? (
                countries.map((country) => (
                  <Card key={country.id} className="p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedCountry(country)}>
                    <div className="flex justify-between items-center flex-col sm:flex-row gap-2"><div><h3 className="font-medium">{country.name}</h3><p className="text-sm text-gray-500 mt-1">{cities.filter(c => c.country === country.id).length} Cities</p></div><ChevronDown className="h-5 w-5 text-gray-400" /></div>
                  </Card>
                ))
              ) : !selectedRegion ? (
                regions.filter(r => r.country === selectedCountry.id).map((region) => (
                  <Card key={region.id} className="p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedRegion(region)}>
                    <div className="flex justify-between items-center flex-col sm:flex-row gap-2"><div><h3 className="font-medium">{region.name}</h3><p className="text-sm text-gray-500 mt-1">{cities.filter(c => c.region === region.id).length} Cities</p></div><ChevronDown className="h-5 w-5 text-gray-400" /></div>
                  </Card>
                ))
              ) : (
                getFilteredItems().map((city) => (
                  <Card key={city.id} className="overflow-hidden">
                    <div className="p-4 sm:p-6"><div className="flex justify-between items-start flex-col sm:flex-row gap-2 sm:gap-4"><div><div className="flex items-center gap-2 flex-wrap"><h3 className="font-medium">{city.name}</h3><Badge variant={undefined} className={city.status === "active" ? "bg-green-100 text-green-700 text-xs" : "bg-gray-100 text-gray-700 text-xs"}>{city.status.charAt(0).toUpperCase() + city.status.slice(1)}</Badge></div><p className="text-sm text-gray-500 mt-1">Slug: {city.slug}</p></div><div className="flex gap-1 flex-wrap"><Button variant="ghost" size="sm" onClick={() => handleSeo(city)} className="text-xs"><FileText className="h-4 w-4" /></Button><Button variant="ghost" size="sm" onClick={() => handleEdit(city)} className="text-xs"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm" className="text-red-600 text-xs" onClick={() => handleDelete(city)}><Trash2 className="h-4 w-4" /></Button></div></div></div>
                  </Card>
                ))
              ))}
              {activeTab === "metro" && (!selectedCountry ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {countries.filter(c => c.id === "italy").map((country) => (
                    <Card key={country.id} className="p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer" onClick={() => setSelectedCountry(country)}>
                      <div className="flex justify-between items-center flex-col sm:flex-row gap-2"><div><h3 className="font-medium">{country.name}</h3><p className="text-sm text-gray-500 mt-1">{metropolitanCities.filter(m => m.country === country.id).length} Metropolitan Cities</p></div><ChevronDown className="h-5 w-5 text-gray-400" /></div>
                    </Card>
                  ))}
                  <Card className="p-4 sm:p-6 bg-gray-50 border-dashed border-2"><div className="flex flex-col items-center justify-center h-full text-center p-4 sm:p-6"><AlertCircle className="h-8 w-8 text-gray-400 mb-2" /><p className="text-gray-500 text-sm">Metropolitan cities are currently only available for Italy</p></div></Card>
                </div>
              ) : (
                getFilteredItems().map((metro) => (
                  <Card key={metro.id} className="overflow-hidden">
                    <div className="p-4 sm:p-6"><div className="flex justify-between items-start flex-col sm:flex-row gap-2 sm:gap-4"><div><div className="flex items-center gap-2 flex-wrap"><h3 className="font-medium">{metro.name}</h3><Badge variant={undefined} className={metro.status === "active" ? "bg-green-100 text-green-700 text-xs" : "bg-gray-100 text-gray-700 text-xs"}>{metro.status.charAt(0).toUpperCase() + metro.status.slice(1)}</Badge></div><p className="text-sm text-gray-500 mt-1">Slug: {metro.slug}</p></div><div className="flex gap-1 flex-wrap"><Button variant="ghost" size="sm" onClick={() => handleSeo(metro)} className="text-xs"><FileText className="h-4 w-4" /></Button><Button variant="ghost" size="sm" onClick={() => handleEdit(metro)} className="text-xs"><Edit className="h-4 w-4" /></Button><Button variant="ghost" size="sm" className="text-red-600 text-xs" onClick={() => handleDelete(metro)}><Trash2 className="h-4 w-4" /></Button></div></div></div>
                  </Card>
                ))
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Add Location Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] p-6">
          <DialogHeader>
            <DialogTitle>Add New Location</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddSubmit} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location Type</label>
                  <select name="locationType" value={formData.locationType} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    <option value="country">Country</option><option value="region">Region</option><option value="city">City</option><option value="metropolitan">Metropolitan City</option>
                  </select>
                </div>
                {(formData.locationType === "region" || formData.locationType === "metropolitan" || formData.locationType === "city") && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{formData.locationType === "region" || formData.locationType === "metropolitan" ? "Country" : "Region"}</label>
                    <select name="parent" value={formData.parent} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                      <option value="">Select {formData.locationType === "region" || formData.locationType === "metropolitan" ? "Country" : "Region"}</option>
                      {formData.locationType === "region" || formData.locationType === "metropolitan" ? countries.map(country => (
                        <option key={country.id} value={country.id}>{country.name}</option>
                      )) : regions.map(region => (
                        <option key={region.id} value={region.id}>{region.name}</option>
                      ))}
                    </select>
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <Input type="text" name="name" value={formData.name} onChange={handleFormChange} placeholder="Enter name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                  <Input type="text" name="slug" value={formData.slug} onChange={handleFormChange} placeholder="Enter slug" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  <p className="text-xs text-gray-500 mt-1">URL-friendly version of the name (auto-generated but editable)</p>
                </div>
                {formData.locationType === "country" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country Code</label>
                    <Input type="text" name="code" value={formData.code} onChange={handleFormChange} placeholder="e.g., US, CA" maxLength={2} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setAddDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Add Location</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Location Dialog */}
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[80vh] p-6">
          <DialogHeader>
            <DialogTitle>Edit Location</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                  <Input type="text" name="name" value={formData.name} onChange={handleFormChange} placeholder="Enter name" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                  <Input type="text" name="slug" value={formData.slug} onChange={handleFormChange} placeholder="Enter slug" required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                {formData.locationType === "country" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Country Code</label>
                    <Input type="text" name="code" value={formData.code} onChange={handleFormChange} placeholder="e.g., US, CA" maxLength={2} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select name="status" value={formData.status} onChange={handleFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all">
                    <option value="active">Active</option><option value="inactive">Inactive</option>
                  </select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setEditDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[500px] p-6">
          <DialogHeader>
            <DialogTitle>Delete Location</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-700">Are you sure you want to delete &apos;<strong>{selectedItem?.name}</strong>&apos;? This action cannot be undone.</p>
            {(selectedItem?.locationType === "country" && regions.some(r => r.country === selectedItem.id)) && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg"><p className="text-red-700 text-sm"><strong>Warning:</strong> Deleting this country will also delete all associated regions and cities.</p></div>
            )}
            {(selectedItem?.locationType === "region" && cities.some(c => c.region === selectedItem.id)) && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg"><p className="text-red-700 text-sm"><strong>Warning:</strong> Deleting this region will also delete all associated cities.</p></div>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
            <Button type="button" variant="destructive" onClick={handleDeleteConfirm}>Delete</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* SEO Dialog */}
      <Dialog open={seoDialogOpen} onOpenChange={setSeoDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] p-6">
          <DialogHeader>
            <DialogTitle>SEO Settings for {selectedItem?.name}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSeoSubmit} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meta Title</label>
                  <Input type="text" name="title" value={seoFormData.title} onChange={handleSeoFormChange} placeholder="Enter meta title" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                  <p className="text-xs text-gray-500 mt-1">Characters: {seoFormData.title.length}/60</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Meta Description</label>
                  <textarea name="description" value={seoFormData.description} onChange={handleSeoFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="Enter meta description" />
                  <p className="text-xs text-gray-500 mt-1">Characters: {seoFormData.description.length}/160</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Keywords</label>
                  <Input type="text" name="keywords" value={seoFormData.keywords} onChange={handleSeoFormChange} placeholder="Enter keywords, separated by commas" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Canonical URL</label>
                  <Input type="text" name="canonicalUrl" value={seoFormData.canonicalUrl} onChange={handleSeoFormChange} placeholder="Enter canonical URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
                <div className="border-t pt-4">
                  <h3 className="font-semibold text-gray-900 mb-4">Social Media Preview</h3>
                  <div className="grid grid-cols-1 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">OG Title</label>
                      <Input type="text" name="ogTitle" value={seoFormData.ogTitle} onChange={handleSeoFormChange} placeholder="Enter Open Graph title" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">OG Description</label>
                      <textarea name="ogDescription" value={seoFormData.ogDescription} onChange={handleSeoFormChange} className="w-full px-4 py-2 border border-gray-300 rounded-lg min-h-[80px] focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="Enter Open Graph description" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">OG Image URL</label>
                      <Input type="text" name="ogImage" value={seoFormData.ogImage} onChange={handleSeoFormChange} placeholder="Enter Open Graph image URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setSeoDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Save SEO Settings</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Bulk Import Dialog */}
      <Dialog open={bulkImportDialogOpen} onOpenChange={setBulkImportDialogOpen}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] p-6">
          <DialogHeader>
            <DialogTitle>Bulk Import Locations</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleBulkImport} className="space-y-6">
            <div className="max-h-[60vh] overflow-y-auto pr-2">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Import Type</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" defaultValue="csv">
                    <option value="csv">CSV Import</option><option value="json">JSON Import</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location Type</label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" defaultValue="city">
                    <option value="country">Countries</option><option value="region">Regions</option><option value="city">Cities</option><option value="metropolitan">Metropolitan Cities</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                  <textarea value={importData} onChange={(e) => setImportData(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg min-h-[150px] focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" placeholder="Paste your CSV or JSON data here" />
                  <p className="text-xs text-gray-500 mt-1">Format: name,slug,code,status,parent</p>
                </div>
                <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h4 className="font-medium text-sm mb-2">Template Example:</h4>
                  <pre className="text-xs overflow-x-auto">name,slug,code,status,parent<br />New York,new-york,,active,usa<br />Los Angeles,los-angeles,,active,usa</pre>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setBulkImportDialogOpen(false)}>Cancel</Button>
              <Button type="submit">Import</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default LocationManagement;