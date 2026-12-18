"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronDownIcon, Bars3Icon, XMarkIcon, MagnifyingGlassIcon, UserCircleIcon, ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/solid";
import { LOCATION_DATA } from "@/constants/locations";
import { cachedFetch, invalidateCache } from "@/lib/client-cache";

export default function Header() {
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null); // 'trades', 'advice', 'location', or null
  // Mobile accordion states
  const [mobileExpanded, setMobileExpanded] = useState({ trades: false, advice: false, location: false });

  // Dynamic Locations State
  const [dbLocations, setDbLocations] = useState([]);
  const [servicesByLocation, setServicesByLocation] = useState({});

  // Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [trades, setTrades] = useState([]);
  const [groupedTrades, setGroupedTrades] = useState({});
  const [activeTradeCategory, setActiveTradeCategory] = useState(null);

  // User state
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    let isMounted = true;

    // Fetch trades with shared cache
    cachedFetch('/api/subcategories', {}, 600000)
      .then(data => {
        if (!isMounted || !Array.isArray(data)) return;
        setTrades(data.map(t => t.name));

        // Group trades by category
        const grouped = data.reduce((acc, trade) => {
          const catName = trade.category?.name || "Other";
          if (!acc[catName]) acc[catName] = [];
          acc[catName].push(trade);
          return acc;
        }, {});

        setGroupedTrades(grouped);
        const categories = Object.keys(grouped);
        if (categories.length > 0) {
          setActiveTradeCategory(categories[0]);
        }
      })
      .catch(err => console.error(err));

    // Fetch services by location with shared cache
    cachedFetch('/api/services', {}, 600000)
      .then(data => {
        if (!isMounted || !Array.isArray(data)) return;
        const grouped = data.reduce((acc, service) => {
          const loc = service.location || (service.name.includes(" in ") ? service.name.split(" in ")[1] : "Other");
          if (!acc[loc]) acc[loc] = [];
          acc[loc].push(service);
          return acc;
        }, {});
        setServicesByLocation(grouped);
      })
      .catch(err => console.error(err));

    // Fetch locations with shared cache
    cachedFetch('/api/locations', {}, 600000)
      .then(data => {
        if (!isMounted || !Array.isArray(data)) return;
        setDbLocations(data);
        if (data.length > 0) setActiveRegion(data[0].name);
      })
      .catch(err => console.error(err));

    // Fetch user with shared cache
    fetchUser();

    return () => {
      isMounted = false;
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (event.target.id !== "sub_category" && event.target.tagName !== 'BUTTON' && event.target.tagName !== 'svg' && event.target.tagName !== 'path') {
        setActiveDropdown(null);
        setShowUserMenu(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const fetchUser = async () => {
    try {
      const data = await cachedFetch("/api/profile", {
        credentials: "include"
      }, 60000);
      if (data && data.data) {
        setUser(data.data);
      }
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      invalidateCache();
      setUser(null);
      setShowUserMenu(false);
      router.push("/auth/login");
      router.refresh();
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const filteredHeaderTrades = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase().trim();
    return trades.filter((t) => t.toLowerCase().includes(q)).slice(0, 10);
  }, [searchQuery, trades]);

  const adviceLinks = {
    "Ask a tradesperson": "/ask-a-tradesperson",
    "Cost guides": "/cost-guides",
    "Homeowner advice centre": "/homeowner-advice",
    "Inspiration centre": "/inspiration",
    "Trade advice centre": "/trade-advice",
    "Trends report": "/trends-report"
  };

  const [groupedAdvice, setGroupedAdvice] = useState({
    "Homeowner Advice": ["Ask a tradesperson", "Cost guides", "Homeowner advice centre", "Inspiration centre"],
    "Trade Advice": ["Trade advice centre", "Trends report"]
  });
  const [activeAdviceCategory, setActiveAdviceCategory] = useState("Homeowner Advice");

  const [activeRegion, setActiveRegion] = useState("Abbotsford");

  const toggleMobileSection = (section) => {
    setMobileExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const getDashboardLink = () => {
    if (!user) return "/";
    if (user.role === "ADMIN") return "/admin";
    if (user.role === "TRADESPERSON") return "/tradesperson";
    return "/homeowner";
  };

  return (
    <header className="w-full bg-[#fefaf6] border-b border-red-100 sticky top-0 z-50 font-sans">
      {/* Festive Holiday Greeting Banner */}
      <div className="bg-gradient-to-r from-[#14532d] via-[#991b1b] to-[#14532d] text-white text-xs font-semibold py-2 px-4 text-center pt-3">
        <div className="mx-auto max-w-7xl flex items-center justify-center gap-2 flex-wrap">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="w-4 h-4 text-[#fde047] shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
          </svg>
          <span>
            Season&apos;s Greetings from All Care Pros — Trusted local pros ready for your holiday &amp; winter projects
          </span>
          <Link
            href="/create-job"
            className="inline-flex items-center rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#fde047] hover:bg-white/25 transition-colors"
          >
            Post a Job →
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-6 h-16 lg:h-20 flex justify-between items-center bg-[#fefaf6]">
        {/* Logo with Festive Holly Accent */}
        <a href="/" className="relative flex items-center gap-2 group flex-shrink-0">
          <img
            src="/allcarepros-logo.png"
            alt="All Care Pros"
            className="h-8 lg:h-10 w-auto object-contain"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 32 32"
            className="w-5 h-5 -ml-1 -mt-4 shrink-0"
          >
            <path d="M8 20 C12 10, 20 8, 26 16 C20 18, 14 20, 8 20 Z" fill="#166534" />
            <path d="M16 8 C22 10, 26 16, 22 24 C17 20, 15 14, 16 8 Z" fill="#15803d" />
            <circle cx="15" cy="18" r="2.6" fill="#dc2626" />
            <circle cx="19" cy="16" r="2.3" fill="#b91c1c" />
            <circle cx="17.5" cy="20.5" r="2.2" fill="#ef4444" />
          </svg>
        </a>


        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-gray-700 h-full cursor-pointer">




          {/* Find a Trade Dropdown */}
          <div
            className="h-full flex items-center cursor-pointer"
            onClick={() => {
              setActiveDropdown(activeDropdown === 'trades' ? null : 'trades');
              setShowUserMenu(false);
            }}
          >
            <button className={`flex items-center gap-1 py-2 ${activeDropdown === 'trades' ? 'text-[#1149C7]' : 'hover:text-[#1149C7]'}`}>
              Find a Trade
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeDropdown === 'trades' ? 'rotate-180' : ''}`} />
            </button>

            {/* Mega Menu */}
            {activeDropdown === 'trades' && (
              <div
                className="absolute left-0 top-full w-full bg-white border-t border-red-100 shadow-xl z-40 animate-in fade-in slide-in-from-top-2 duration-200 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="max-w-7xl mx-auto flex min-h-[600px] max-h-[80vh]">
                  {/* Left Column: Categories */}
                  <div className="w-1/3 border-r border-gray-100 overflow-y-auto py-6 scrollbar-hide">
                    {Object.keys(groupedTrades).map((category) => (
                      <div
                        key={category}
                        id="sub_category"
                        className={`px-8 py-2 cursor-pointer text-sm font-medium transition-colors flex justify-between items-center ${activeTradeCategory === category
                          ? "text-[#1149C7]"
                          : "text-gray-600 hover:text-[#1149C7]"
                          }`}
                        onClick={() => setActiveTradeCategory(category)}
                      >
                        {category}
                        {activeTradeCategory === category && <span className="text-[#1149C7]">›</span>}
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Subcategories for Selected Category */}
                  <div className="w-2/3 bg-white p-8 overflow-y-auto scrollbar-hide">
                    <h3 className="text-[#1149C7] font-bold text-xl mb-6 border-b border-gray-100 pb-4">
                      {activeTradeCategory}
                    </h3>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                      {activeTradeCategory && groupedTrades[activeTradeCategory] && groupedTrades[activeTradeCategory].map((trade) => (
                        <Link
                          key={trade._id}
                          href={user?.role === 'HOMEOWNER' ? "/jobs" : `/auth/register?role=HOMEOWNER&trade=${trade.name.toLowerCase().replace(/ /g, '-')}`}
                          className="text-gray-600 hover:text-[#1149C7] text-sm font-medium transition-colors hover:underline"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {trade.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Advice Centre Dropdown */}
          <div
            className="h-full flex items-center cursor-pointer"
            onClick={() => {
              setActiveDropdown(activeDropdown === 'advice' ? null : 'advice');
              setShowUserMenu(false);
            }}
          >
            <button className={`flex items-center gap-1 py-2 ${activeDropdown === 'advice' ? 'text-[#1149C7]' : 'hover:text-[#1149C7]'}`}>
              Advice centre
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeDropdown === 'advice' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'advice' && (
              <div
                className="absolute left-0 top-full w-full bg-white border-t border-red-100 shadow-xl z-40 animate-in fade-in slide-in-from-top-2 duration-200 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="max-w-7xl mx-auto flex min-h-[600px] max-h-[80vh]">
                  {/* Left Column: Categories */}
                  <div className="w-1/3 border-r border-gray-100 overflow-y-auto py-6 scrollbar-hide">
                    {Object.keys(groupedAdvice).map((category) => (
                      <div
                        key={category}
                        id="sub_category"
                        className={`px-8 py-2 cursor-pointer text-sm font-medium transition-colors flex justify-between items-center ${activeAdviceCategory === category
                          ? "text-[#1149C7]"
                          : "text-gray-600 hover:text-[#1149C7]"
                          }`}
                        onClick={() => setActiveAdviceCategory(category)}
                      >
                        {category}
                        {activeAdviceCategory === category && <span className="text-[#1149C7]">›</span>}
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Items for Selected Category */}
                  <div className="w-2/3 bg-white p-8 overflow-y-auto scrollbar-hide">
                    <h3 className="text-[#1149C7] font-bold text-xl mb-6 border-b border-gray-100 pb-4">
                      {activeAdviceCategory}
                    </h3>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                      {activeAdviceCategory && groupedAdvice[activeAdviceCategory] && groupedAdvice[activeAdviceCategory].map((item) => (
                        <Link
                          key={item}
                          href={adviceLinks[item] || "#"}
                          className="text-gray-600 hover:text-[#1149C7] text-sm font-medium transition-colors hover:underline"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Location Dropdown */}
          <div
            className="h-full flex items-center cursor-pointer"
            onClick={() => {
              setActiveDropdown(activeDropdown === 'location' ? null : 'location');
              setShowUserMenu(false);
            }}
          >
            <button className={`flex items-center gap-1 py-2 ${activeDropdown === 'location' ? 'text-[#1149C7]' : 'hover:text-[#1149C7]'}`}>
              Location
              <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeDropdown === 'location' ? 'rotate-180' : ''}`} />
            </button>

            {activeDropdown === 'location' && (
              <div
                className="absolute left-0 top-full w-full bg-white border-t border-red-100 shadow-xl z-40 animate-in fade-in slide-in-from-top-2 duration-200 cursor-default"
                onClick={(e) => e.stopPropagation()}
              >
                <style jsx global>{`
                  .scrollbar-hide::-webkit-scrollbar {
                      display: none;
                  }
                  .scrollbar-hide {
                      -ms-overflow-style: none;
                      scrollbar-width: none;
                  }
                `}</style>
                <div className="max-w-7xl mx-auto flex min-h-[600px] max-h-[80vh]">
                  {/* Left Column: Regions */}
                  <div className="w-1/3 border-r border-gray-100 overflow-y-auto py-6 scrollbar-hide">
                    {dbLocations.map((locObj) => (
                      <div
                        key={locObj._id}
                        id="sub_category"
                        className={`px-8 py-2 cursor-pointer text-sm font-medium transition-colors flex justify-between items-center ${activeRegion === locObj.name
                          ? "text-[#1149C7]"
                          : "text-gray-600 hover:text-[#1149C7]"
                          }`}
                        onClick={() => setActiveRegion(locObj.name)}
                      >
                        {locObj.name}
                        {activeRegion === locObj.name && <span className="text-[#1149C7]">›</span>}
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Areas for Selected Region */}
                  <div className="w-2/3 bg-white p-8 overflow-y-auto scrollbar-hide">
                    <h3 className="text-[#1149C7] font-bold text-xl mb-6 border-b border-gray-100 pb-4">
                      {activeRegion}
                    </h3>
                    <div className="grid grid-cols-3 gap-x-8 gap-y-4">
                      {activeRegion && servicesByLocation[activeRegion] && servicesByLocation[activeRegion].map((service) => (
                        <Link
                          key={service._id}
                          href={`/local-tradespeople/${service.slug || service.name.toLowerCase().replace(/ /g, '-')}`}
                          className="text-gray-600 hover:text-[#1149C7] text-sm font-medium transition-colors hover:underline"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {service.name}
                        </Link>
                      ))}
                      {activeRegion && !servicesByLocation[activeRegion] && LOCATION_DATA[activeRegion] && LOCATION_DATA[activeRegion].map((area) => (
                        <Link
                          key={area}
                          href={`/local-tradespeople/${area.toLowerCase().replace(/ /g, '-')}`}
                          className="text-gray-600 hover:text-[#1149C7] text-sm font-medium transition-colors hover:underline"
                          onClick={() => setActiveDropdown(null)}
                        >
                          {area}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link href="/blog" className="hover:text-[#1149C7] py-2">
            Blog
          </Link>
        </nav>

        {/* Right Side Actions - Desktop */}
        <div className="hidden lg:flex items-center space-x-6">
          {user ? (
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserMenu(!showUserMenu);
                  setActiveDropdown(null);
                }}
                className="flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-[#1149C7] transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#b91c1c] overflow-hidden border border-red-200">
                  {user.profile_image || user.profileImage ? (
                    <img
                      src={user.profile_image || user.profileImage}
                      alt={user.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <UserCircleIcon className="w-6 h-6" />
                  )}
                </div>
                <span>{user.name}</span>
                <ChevronDownIcon className={`w-4 h-4 transition-transform ${showUserMenu ? 'rotate-180' : ''}`} />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 animate-in fade-in slide-in-from-top-2 z-50">
                  <div className="px-4 py-2 border-b border-gray-50 mb-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wider font-bold">Signed in as</p>
                    <p className="font-bold text-gray-900 truncate">{user.email}</p>
                  </div>
                  <Link
                    href={getDashboardLink()}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#1149C7]"
                    onClick={() => setShowUserMenu(false)}
                  >
                    Dashboard
                  </Link>

                  {/* <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#1149C7]"
                    onClick={() => setShowUserMenu(false)}
                  >
                    My Profile
                  </Link> */}

                  <div className="border-t border-gray-100 my-1"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <ArrowRightStartOnRectangleIcon className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/auth/login" className="text-sm font-medium hover:text-[#1149C7]">Log in</Link>
              <Link
                href="/auth/register?role=TRADESPERSON"
                className="rounded-md bg-[#1149C7] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0d38a0]"
              >
                Trade sign up
              </Link>
            </>
          )}
        </div>

        {/* Mobile Right Side - Login and Trade buttons + Menu */}
        <div className="lg:hidden flex items-center gap-3">
          {!user && (
            <>
              <Link href="/auth/login" className="text-sm font-medium text-gray-700 hover:text-[#155DFC] transition-colors">
                Log in
              </Link>
              <Link
                href="/auth/register?role=TRADESPERSON"
                className="rounded-md bg-[#1149C7] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0d38a0]"
              >
                Trade
              </Link>
            </>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="text-gray-700 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full h-[calc(100dvh-6rem)] bg-white z-[999] overflow-y-auto scrollbar-hide border-t border-red-100 shadow-xl">
          <div className="flex flex-col min-h-[calc(100vh-4rem)] p-4">

            {/* Menu Items Section */}
            <div className="flex-1 space-y-2">
              {/* Mobile Trade Section */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleMobileSection('trades')}
                  className="flex w-full justify-between items-center py-2 font-bold text-gray-800"
                >
                  Find a Trade
                  <ChevronDownIcon className={`w-5 h-5 transition-transform ${mobileExpanded.trades ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded.trades && (
                  <div className="pl-4 flex flex-col gap-2 mt-2 bg-gray-50 p-3 rounded-lg">
                    {Object.keys(groupedTrades).map((category) => (
                      <div key={category} className="border-b border-gray-200 last:border-0 pb-2">
                        <button
                          className="flex w-full justify-between items-center py-2 text-sm font-bold text-gray-700 hover:text-[#1149C7]"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveTradeCategory(activeTradeCategory === category ? null : category);
                          }}
                        >
                          {category}
                          <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeTradeCategory === category ? 'rotate-180' : ''}`} />
                        </button>

                        {activeTradeCategory === category && (
                          <div className="pl-4 mt-2 grid grid-cols-1 gap-1">
                            {groupedTrades[category] && groupedTrades[category].map((trade) => (
                              <Link
                                key={trade._id}
                                href={user?.role === 'HOMEOWNER' ? "/jobs" : `/auth/register?role=HOMEOWNER&trade=${trade.name.toLowerCase().replace(/ /g, '-')}`}
                                className="text-gray-600 text-sm py-1 hover:text-[#1149C7] block"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {trade.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Advice Section */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleMobileSection('advice')}
                  className="flex w-full justify-between items-center py-2 font-bold text-gray-800"
                >
                  Advice centre
                  <ChevronDownIcon className={`w-5 h-5 transition-transform ${mobileExpanded.advice ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded.advice && (
                  <div className="pl-4 flex flex-col gap-2 mt-2 bg-gray-50 p-3 rounded-lg">
                    {Object.keys(groupedAdvice).map((category) => (
                      <div key={category} className="border-b border-gray-200 last:border-0 pb-2">
                        <button
                          className="flex w-full justify-between items-center py-2 text-sm font-bold text-gray-700 hover:text-[#1149C7]"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveAdviceCategory(activeAdviceCategory === category ? null : category);
                          }}
                        >
                          {category}
                          <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeAdviceCategory === category ? 'rotate-180' : ''}`} />
                        </button>

                        {activeAdviceCategory === category && (
                          <div className="pl-4 mt-2 grid grid-cols-1 gap-1">
                            {groupedAdvice[category] && groupedAdvice[category].map((item) => (
                              <Link key={item} href={adviceLinks[item] || "#"} className="text-gray-600 text-sm py-1 hover:text-[#1149C7] block" onClick={() => setIsMobileMenuOpen(false)}>
                                {item}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Location Section */}
              <div className="border-b border-gray-100 pb-2">
                <button
                  onClick={() => toggleMobileSection('location')}
                  className="flex w-full justify-between items-center py-2 font-bold text-gray-800"
                >
                  Location
                  <ChevronDownIcon className={`w-5 h-5 transition-transform ${mobileExpanded.location ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded.location && (
                  <div className="pl-4 flex flex-col gap-2 mt-2 bg-gray-50 p-3 rounded-lg">
                    {dbLocations.map((locObj) => (
                      <div key={locObj._id} className="border-b border-gray-200 last:border-0 pb-2">
                        <button
                          className="flex w-full justify-between items-center py-2 text-sm font-bold text-gray-700 hover:text-[#1149C7]"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveRegion(activeRegion === locObj.name ? null : locObj.name);
                          }}
                        >
                          {locObj.name}
                          <ChevronDownIcon className={`w-4 h-4 transition-transform ${activeRegion === locObj.name ? 'rotate-180' : ''}`} />
                        </button>

                        {activeRegion === locObj.name && (
                          <div className="pl-4 mt-2 grid grid-cols-1 gap-1">
                            {servicesByLocation[locObj.name] && servicesByLocation[locObj.name].map((service) => (
                              <Link
                                key={service._id}
                                href={`/local-tradespeople/${service.slug || service.name.toLowerCase().replace(/ /g, '-')}`}
                                className="text-gray-600 text-sm py-1 hover:text-[#1149C7] block"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {service.name}
                              </Link>
                            ))}
                            {!servicesByLocation[locObj.name] && LOCATION_DATA[locObj.name] && LOCATION_DATA[locObj.name].map((area) => (
                              <Link
                                key={area}
                                href={`/local-tradespeople/${area.toLowerCase().replace(/ /g, '-')}`}
                                className="text-gray-600 text-sm py-1 hover:text-[#1149C7] block"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {area}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Mobile User Section - Moved to Bottom */}
            {user && (
              <div className="mt-auto pt-4 border-t border-gray-100">
                <div className="flex items-center gap-3 px-2 mb-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[#1149C7] overflow-hidden border border-blue-200">
                    {user.profile_image || user.profileImage ? (
                      <img
                        src={user.profile_image || user.profileImage}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserCircleIcon className="w-7 h-7" />
                    )}
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                  </div>
                </div>
                <Link
                  href={getDashboardLink()}
                  className="block w-full text-left px-2 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 rounded-lg"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-2 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg"
                >
                  Sign out
                </button>
              </div>
            )}

          </div>
        </div>
      )}
      {/* Festive Hairline Accent */}
      <div aria-hidden="true" className="h-[3px] w-full bg-gradient-to-r from-[#14532d] via-[#b91c1c] to-[#d97706]" />
    </header>
  );
}
























