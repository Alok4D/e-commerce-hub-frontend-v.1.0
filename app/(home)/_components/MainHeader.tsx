"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { categories } from "./header/headerData";
import CartDropdown from "./header/CartDropdown";
import ElectronicMegaMenu from "./header/ElectronicMegaMenu";
import AllCategoriesMenu from "./header/AllCategoriesMenu";
import ImageSearchModal from "./header/ImageSearchModal";
import { Camera, SlidersHorizontal, Truck, LayoutDashboard, User as UserIcon, LogOut } from "lucide-react";
import { useCompare } from "@/app/compare/_components/CompareContext";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { useGetMeQuery, useLogoutApiMutation } from "@/lib/feature/auth/authApi";
import { logOut } from "@/lib/feature/auth/authSlice";
import { getResolvedAvatar, getUserInitials } from "@/lib/utils/avatar";


export default function MainHeader() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [advOpen, setAdvOpen] = useState(false);
  const [filterBrand, setFilterBrand] = useState("All");
  const [filterMaxPrice, setFilterMaxPrice] = useState("350");
  const [filterWarranty, setFilterWarranty] = useState("All");
  const [filterMoq, setFilterMoq] = useState("all");
  const [imageSearchOpen, setImageSearchOpen] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);
  const { items: compareItems } = useCompare();
  const dispatch = useAppDispatch();
  const wishlistItems = useAppSelector((s) => s.cart.wishlist);
  const { user: authUser, isAuthenticated, isHydrated: authHydrated } =
    useAppSelector((s) => s.auth);
  const { data: meRes } = useGetMeQuery(undefined, { skip: !isAuthenticated });
  const [logoutApi] = useLogoutApiMutation();

  const activeUser = meRes?.data || authUser;
  const resolvedAvatar = getResolvedAvatar(activeUser?.avatar, activeUser?.role);
  const dashboardHref =
    isAuthenticated && activeUser?.role === "admin"
      ? "/dashboard"
      : isAuthenticated && activeUser?.role === "vendor"
        ? "/vendor-dashboard"
        : isAuthenticated
          ? "/my-account"
          : "/login";

  useEffect(() => {
    setAvatarLoadError(false);
  }, [resolvedAvatar]);

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch {
      // Clear local session even if request fails
    } finally {
      dispatch(logOut());
      router.push("/login");
    }
  };

  const categoryRef = useRef<HTMLDivElement>(null);
  const advRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target as Node)
      ) {
        setCategoryOpen(false);
      }
      if (advRef.current && !advRef.current.contains(event.target as Node)) {
        setAdvOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (selectedCategory !== "All Categories") {
      params.set("cat", selectedCategory);
    }
    if (filterBrand !== "All") params.set("brand", filterBrand);
    if (filterMaxPrice !== "350") params.set("maxPrice", filterMaxPrice);
    if (filterWarranty !== "All") params.set("warranty", filterWarranty);
    if (filterMoq !== "all") params.set("moq", filterMoq);

    setAdvOpen(false);
    const qs = params.toString();
    router.push(qs ? `/shop?${qs}` : "/shop");
  };

  return (
    <div className="relative z-40 w-full bg-white font-open-sans text-[#333e48]">
      <div className="mx-auto flex max-w-[1430px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:flex-nowrap lg:gap-7 lg:px-8">
        {/* Left: Exact Electro Vector SVG Logo */}
        <div className="flex shrink-0 items-center">
          <Link href="/" aria-label="Electro" className="inline-block">
            <svg
              version="1.1"
              x="0px"
              y="0px"
              width="175.748px"
              height="42.52px"
              viewBox="0 0 175.748 42.52"
              className="h-[36px] w-auto sm:h-[42px]"
            >
              <ellipse
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#FDD700"
                cx="170.05"
                cy="36.341"
                rx="5.32"
                ry="5.367"
              />
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                fill="#333E48"
                d="M30.514,0.71c-0.034,0.003-0.066,0.008-0.056,0.056C30.263,0.995,29.876,1.181,29.79,1.5c-0.148,0.548,0,1.568,0,2.427v36.459c0.265,0.221,0.506,0.465,0.725,0.734h6.187c0.2-0.25,0.423-0.477,0.669-0.678V1.387C37.124,1.185,36.9,0.959,36.701,0.71H30.514z M117.517,12.731c-0.232-0.189-0.439-0.64-0.781-0.734c-0.754-0.209-2.039,0-3.121,0h-3.176V4.435c-0.232-0.189-0.439-0.639-0.781-0.733c-0.719-0.2-1.969,0-3.01,0h-3.01c-0.238,0.273-0.625,0.431-0.725,0.847c-0.203,0.852,0,2.399,0,3.725c0,1.393,0.045,2.748-0.055,3.725h-6.41c-0.184,0.237-0.629,0.434-0.725,0.791c-0.178,0.654,0,1.813,0,2.765v2.766c0.232,0.188,0.439,0.64,0.779,0.733c0.777,0.216,2.109,0,3.234,0c1.154,0,2.291-0.045,3.176,0.057v21.277c0.232,0.189,0.439,0.639,0.781,0.734c0.719,0.199,1.969,0,3.01,0h3.01c1.008-0.451,0.725-1.889,0.725-3.443c-0.002-6.164-0.047-12.867,0.055-18.625h6.299c0.182-0.236,0.627-0.434,0.725-0.79c0.176-0.653,0-1.813,0-2.765V12.731z M135.851,18.262c0.201-0.746,0-2.029,0-3.104v-3.104c-0.287-0.245-0.434-0.637-0.781-0.733c-0.824-0.229-1.992-0.044-2.898,0c-2.158,0.104-4.506,0.675-5.74,1.411c-0.146-0.362-0.451-0.853-0.893-0.96c-0.693-0.169-1.859,0-2.842,0h-2.842c-0.258,0.319-0.625,0.42-0.725,0.79c-0.223,0.82,0,2.338,0,3.443c0,8.109-0.002,16.635,0,24.381c0.232,0.189,0.439,0.639,0.779,0.734c0.707,0.195,1.93,0,2.955,0h3.01c0.918-0.463,0.725-1.352,0.725-2.822V36.21c-0.002-3.902-0.242-9.117,0-12.473c0.297-4.142,3.836-4.877,8.527-4.686C135.312,18.816,135.757,18.606,135.851,18.262z M14.796,11.376c-5.472,0.262-9.443,3.178-11.76,7.056c-2.435,4.075-2.789,10.62-0.501,15.126c2.043,4.023,5.91,7.115,10.701,7.9c6.051,0.992,10.992-1.219,14.324-3.838c-0.687-1.1-1.419-2.664-2.118-3.951c-0.398-0.734-0.652-1.486-1.616-1.467c-1.942,0.787-4.272,2.262-7.134,2.145c-3.791-0.154-6.659-1.842-7.524-4.91h19.452c0.146-2.793,0.22-5.338-0.279-7.563C26.961,15.728,22.503,11.008,14.796,11.376z M9,23.284c0.921-2.508,3.033-4.514,6.298-4.627c3.083-0.107,4.994,1.976,5.685,4.627C17.119,23.38,12.865,23.38,9,23.284z M52.418,11.376c-5.551,0.266-9.395,3.142-11.76,7.056c-2.476,4.097-2.829,10.493-0.557,15.069c1.997,4.021,5.895,7.156,10.646,7.957c6.068,1.023,11-1.227,14.379-3.781c-0.479-0.896-0.875-1.742-1.393-2.709c-0.312-0.582-1.024-2.234-1.561-2.539c-0.912-0.52-1.428,0.135-2.23,0.508c-0.564,0.262-1.223,0.523-1.672,0.676c-4.768,1.621-10.372,0.268-11.537-4.176h19.451c0.668-5.443-0.419-9.953-2.73-13.037C61.197,13.388,57.774,11.12,52.418,11.376z M46.622,23.343c0.708-2.553,3.161-4.578,6.242-4.686c3.08-0.107,5.08,1.953,5.686,4.686H46.622z M160.371,15.497c-2.455-2.453-6.143-4.291-10.869-4.064c-2.268,0.109-4.297,0.65-6.02,1.524c-1.719,0.873-3.092,1.957-4.234,3.217c-2.287,2.519-4.164,6.004-3.902,11.007c0.248,4.736,1.979,7.813,4.627,10.326c2.568,2.439,6.148,4.254,10.867,4.064c4.457-0.18,7.889-2.115,10.199-4.684c2.469-2.746,4.012-5.971,3.959-11.063C164.949,21.134,162.732,17.854,160.371,15.497z M149.558,33.952c-3.246-0.221-5.701-2.615-6.41-5.418c-0.174-0.689-0.26-1.25-0.4-2.166c-0.035-0.234,0.072-0.523-0.045-0.77c0.682-3.698,2.912-6.257,6.799-6.547c2.543-0.189,4.258,0.735,5.52,1.863c1.322,1.182,2.303,2.715,2.451,4.967C157.789,30.669,154.185,34.267,149.558,33.952z M88.812,29.55c-1.232,2.363-2.9,4.307-6.13,4.402c-4.729,0.141-8.038-3.16-8.025-7.563c0.004-1.412,0.324-2.65,0.947-3.726c1.197-2.061,3.507-3.688,6.633-3.612c3.222,0.079,4.966,1.708,6.632,3.668c1.328-1.059,2.529-1.948,3.9-2.99c0.416-0.315,1.076-0.688,1.227-1.072c0.404-1.031-0.365-1.502-0.891-2.088c-2.543-2.835-6.66-5.377-11.704-5.137c-6.02,0.288-10.218,3.697-12.484,7.846c-1.293,2.365-1.951,5.158-1.729,8.408c0.209,3.053,1.191,5.496,2.619,7.508c2.842,4.004,7.385,6.973,13.656,6.377c5.976-0.568,9.574-3.936,11.816-8.354c-0.141-0.271-0.221-0.604-0.336-0.902C92.929,31.364,90.843,30.485,88.812,29.55z"
              />
            </svg>
          </Link>
        </div>

        {/* Center: Upgraded Multi-Attribute Search Bar + Image Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="relative order-3 flex w-full items-center rounded-full border-2 border-[#FED700] bg-white lg:order-2 lg:max-w-[650px] xl:max-w-[700px]"
        >
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products, brands, specs..."
            aria-label="Search for products"
            className="h-[42px] min-w-0 flex-1 rounded-l-full bg-transparent pl-5 pr-2 text-[13.5px] text-[#333e48] placeholder:text-[#7c7c7c] focus:outline-none"
          />

          {/* Image Search Button */}
          <button
            type="button"
            onClick={() => setImageSearchOpen(true)}
            title="Search by Image"
            aria-label="Image Search"
            className="flex h-[34px] w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[#555555] transition-colors hover:bg-[#f5f5f5] hover:text-[#F03333]"
          >
            <Camera className="h-[17px] w-[17px]" />
          </button>

          {/* Multi-Attribute Search Filters Toggle */}
          <div className="relative shrink-0" ref={advRef}>
            <button
              type="button"
              onClick={() => setAdvOpen((prev) => !prev)}
              title="Multi-Attribute Filters (Brand, Price, Warranty, MOQ)"
              aria-label="Search Filters"
              className={`flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                advOpen ||
                filterBrand !== "All" ||
                filterWarranty !== "All" ||
                filterMoq !== "all" ||
                filterMaxPrice !== "350"
                  ? "bg-[#F03333]/10 text-[#F03333]"
                  : "text-[#555555] hover:bg-[#f5f5f5] hover:text-black"
              }`}
            >
              <SlidersHorizontal className="h-[16px] w-[16px]" />
            </button>

            {advOpen && (
              <div className="absolute right-0 top-full z-50 mt-2.5 w-[290px] rounded-[6px] border border-[#ebebeb] bg-white p-4 font-poppins text-[12.5px] shadow-xl sm:w-[330px]">
                <div className="mb-3 flex items-center justify-between border-b border-[#f0f0f0] pb-2">
                  <span className="font-semibold text-black">
                    Multi-Attribute Search Filters
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterBrand("All");
                      setFilterMaxPrice("350");
                      setFilterWarranty("All");
                      setFilterMoq("all");
                    }}
                    className="cursor-pointer text-[11px] font-medium text-[#F03333] hover:underline"
                  >
                    Reset
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-[11px] font-medium uppercase text-[#636363]">
                      Brand
                    </label>
                    <select
                      value={filterBrand}
                      onChange={(e) => setFilterBrand(e.target.value)}
                      className="h-[36px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-2 text-[12px] text-black focus:border-black focus:outline-none"
                    >
                      <option value="All">All Brands</option>
                      <option value="Dell">Dell</option>
                      <option value="Iphone">Iphone</option>
                      <option value="Nokia">Nokia</option>
                      <option value="Realme">Realme</option>
                      <option value="Samsung">Samsung</option>
                      <option value="Xiaomi">Xiaomi</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-medium uppercase text-[#636363]">
                      Warranty
                    </label>
                    <select
                      value={filterWarranty}
                      onChange={(e) => setFilterWarranty(e.target.value)}
                      className="h-[36px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-2 text-[12px] text-black focus:border-black focus:outline-none"
                    >
                      <option value="All">Any Warranty</option>
                      <option value="2 Years Official">2 Years Official</option>
                      <option value="1 Year Official">1 Year Official</option>
                      <option value="6 Months Seller">6 Months Seller</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-medium uppercase text-[#636363]">
                      B2B MOQ
                    </label>
                    <select
                      value={filterMoq}
                      onChange={(e) => setFilterMoq(e.target.value)}
                      className="h-[36px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-2 text-[12px] text-black focus:border-black focus:outline-none"
                    >
                      <option value="all">All Quantities</option>
                      <option value="1">Retail (MOQ 1 pc)</option>
                      <option value="5+">B2B Bulk (5+ pcs)</option>
                      <option value="10+">Wholesale (10+ pcs)</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-medium uppercase text-[#636363]">
                      Max Price: ${filterMaxPrice}
                    </label>
                    <input
                      type="range"
                      min={50}
                      max={350}
                      step={25}
                      value={filterMaxPrice}
                      onChange={(e) => setFilterMaxPrice(e.target.value)}
                      className="mt-2 w-full cursor-pointer accent-[#F03333]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-4 h-[36px] w-full cursor-pointer rounded-[4px] bg-black text-[11.5px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
                >
                  Apply &amp; Search
                </button>
              </div>
            )}
          </div>

          {/* Category Selector */}
          <div className="relative hidden shrink-0 sm:block" ref={categoryRef}>
            <button
              type="button"
              onClick={() => setCategoryOpen((prev) => !prev)}
              aria-expanded={categoryOpen}
              className="inline-flex h-[42px] cursor-pointer items-center gap-1.5 border-l border-[#ececec] px-3.5 text-[13px] text-[#555555] transition-colors hover:text-[#333e48]"
            >
              <span className="max-w-[125px] truncate">{selectedCategory}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={`transition-transform duration-150 ${categoryOpen ? "rotate-180" : ""
                  }`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>

            {categoryOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-[4px] border border-[#e5e5e5] bg-white py-1.5 shadow-lg">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCategoryOpen(false);
                    }}
                    className={`block w-full cursor-pointer px-4 py-1.5 text-left text-[13px] transition-colors hover:bg-[#f5f5f5] ${selectedCategory === cat
                      ? "font-semibold text-[#333e48]"
                      : "text-[#4f5962]"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Yellow Search Button */}
          <button
            type="submit"
            aria-label="Search"
            className="flex h-[42px] w-[58px] shrink-0 cursor-pointer items-center justify-center rounded-r-full bg-[#FED700] text-[#333e48] transition-colors hover:bg-[#ebca00]"
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
        </form>

        {/* Right: Utility Icons */}
        <div className="order-2 flex shrink-0 items-center gap-6 lg:order-3">
          {/* Action Icons: Compare, Wishlist, Cart */}
          <div className="flex items-center gap-5 sm:gap-6">
            {authHydrated && isAuthenticated && activeUser ? (
              <div className="group/avatar relative">
                <Link
                  href={dashboardHref}
                  aria-label={
                    activeUser.role === "admin"
                      ? "Admin Dashboard"
                      : "My Account Dashboard"
                  }
                  title={`${activeUser.name} (${
                    activeUser.role === "admin" ? "Admin Dashboard" : "My Account"
                  })`}
                  className="flex items-center justify-center rounded-full ring-2 ring-[#ebebeb] transition-all hover:ring-[#FED700]"
                >
                  {!avatarLoadError ? (
                    <img
                      src={resolvedAvatar}
                      alt={activeUser.name}
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarLoadError(true)}
                      className="h-[32px] w-[32px] rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-gradient-to-br from-[#333e48] to-[#111827] text-[11px] font-semibold tracking-wider text-white">
                      {getUserInitials(activeUser.name)}
                    </span>
                  )}
                </Link>

                {/* Quick Role & Logout Hover Menu */}
                <div className="invisible absolute right-0 top-full z-50 w-52 pt-2 opacity-0 transition-all duration-150 group-hover/avatar:visible group-hover/avatar:opacity-100">
                  <div className="border border-[#ebebeb] bg-white p-2 shadow-xl">
                    <div className="border-b border-[#f0f0f0] px-2.5 py-2">
                      <p className="truncate text-[12.5px] font-semibold text-black">
                        {activeUser.name}
                      </p>
                      <p className="text-[10.5px] uppercase tracking-wider text-[#F03333]">
                        {activeUser.role === "admin"
                          ? "Administrator"
                          : activeUser.role === "vendor"
                            ? "Vendor Seller"
                            : "Customer Account"}
                      </p>
                    </div>
                    <Link
                      href={dashboardHref}
                      className="mt-1 flex items-center gap-2 px-2.5 py-2 text-[12.5px] text-[#333e48] transition-colors hover:bg-[#f5f5f5] hover:text-black"
                    >
                      {activeUser.role === "admin" || activeUser.role === "vendor" ? (
                        <LayoutDashboard className="h-3.5 w-3.5 text-[#F03333]" />
                      ) : (
                        <UserIcon className="h-3.5 w-3.5 text-[#F03333]" />
                      )}
                      <span>
                        {activeUser.role === "admin"
                          ? "Admin Dashboard"
                          : activeUser.role === "vendor"
                            ? "Vendor Portal"
                            : "My Account"}
                      </span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2 px-2.5 py-2 text-left text-[12.5px] text-[#636363] transition-colors hover:bg-[#fff5f5] hover:text-[#F03333]"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      <span>Logout</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                href="/login"
                aria-label="Sign in"
                className="text-[#333e48] transition-colors hover:text-[#0062bd]"
              >
                <svg
                  width="22.5"
                  height="22.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M17.925 20.056a6 6 0 0 0-11.851.001" />
                  <circle cx="12" cy="11" r="4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
              </Link>
            )}
            <Link
              href="/compare"
              aria-label="Compare products"
              className="relative text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17 2l3 3-3 3" />
                <path d="M3 11v-1a5 5 0 0 1 5-5h12" />
                <path d="M7 22l-3-3 3-3" />
                <path d="M21 13v1a5 5 0 0 1-5 5H4" />
              </svg>
              {compareItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F03333] px-1 text-[10px] font-semibold text-white">
                  {compareItems.length}
                </span>
              )}
            </Link>

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative text-[#333e48] transition-colors hover:text-[#0062bd]"
            >
              <svg
                width="21"
                height="21"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
              </svg>
              {wishlistItems.length > 0 && (
                <span className="absolute -right-2 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#F03333] px-1 text-[10px] font-semibold text-white">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <CartDropdown />
          </div>
        </div>
      </div>

      {/* Digic Navigation Bar: Full-bleed white left + visible 38px diagonal black slant */}
      <div className="relative z-30 w-full border-t border-[#ebebeb] bg-white font-poppins lg:bg-[linear-gradient(to_right,#ffffff_50%,#000000_50%)]">
        <div className="mx-auto flex max-w-[1440px] items-stretch px-4 sm:px-6 lg:px-8">
          {/* Left: White All Categories with Techno Store Hover & Flyout Animations */}
          <AllCategoriesMenu />

          {/* Right: Black Nav Bar with non-clipping 40px Diagonal Slant */}
          <div className="relative z-30 flex flex-1 items-center justify-between bg-black pl-12 text-white lg:bg-transparent lg:pl-14">
            {/* Diagonal Slanted Black Background Layer (isolated so dropdowns are never clipped) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[1px] inset-x-0 top-0 -z-10 bg-black"
              style={{
                clipPath: "polygon(40px 0, 100% 0, 100% 100%, 0 100%)",
              }}
            />
            {/* Primary Nav Links with Hover Dropdowns / Mega-Menus */}
            <nav
              aria-label="Main Menu"
              className="hidden items-center gap-7 lg:flex xl:gap-8"
            >
              {/* HOME */}
              <Link
                href="/"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                HOME
              </Link>

              {/* ABOUT US */}
              <Link
                href="/about"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                ABOUT US
              </Link>


              {/* SHOP 3-Column 6-Group Mega Menu */}
              <div className="group/nav relative">
                <Link
                  href="/shop"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>SHOP</span>

                </Link>
             
              </div>

              {/* ELECTRONIC 4-Column + 2 Promo Banners Mega Menu */}
              <ElectronicMegaMenu />

              {/* BLOG Mega Menu */}
              <div className="group/nav relative">
                <Link
                  href="/blog"
                  className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
                >
                  <span>BLOG</span>
                </Link>

              </div>

              {/* CONTACT */}
              <Link
                href="/contact"
                className="inline-flex h-[50px] items-center text-[13px] font-medium uppercase tracking-[0.03em] text-white transition-colors hover:text-[#F03333]"
              >
                CONTACT
              </Link>




            </nav>

            {/* Right Shipping Promo */}
            <div className="ml-auto hidden items-center gap-2 text-[13px] font-normal text-white sm:flex">
              <Truck className="h-4 w-4 text-white" />
              <span>Free Shipping on Orders $300</span>
            </div>
          </div>
        </div>
      </div>

      <ImageSearchModal
        open={imageSearchOpen}
        onClose={() => setImageSearchOpen(false)}
      />
    </div>
  );
}
