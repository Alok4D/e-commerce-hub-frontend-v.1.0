"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  FolderTree,
  Package,
  ShoppingBag,
  Users,
  TicketPercent,
  MessageSquare,
  User as UserIcon,
  Image as ImageIcon,
  LogOut,
  Menu,
  PanelLeft,
  Store,
  X,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  useGetMeQuery,
  useLogoutApiMutation,
} from "@/lib/feature/auth/authApi";
import { logOut, updateUser } from "@/lib/feature/auth/authSlice";
import { getResolvedAvatar, getUserInitials } from "@/lib/utils/avatar";

const STRICT_ADMIN_AUTH = process.env.NEXT_PUBLIC_STRICT_ADMIN_AUTH !== "false";

const ADMIN_ROUTES = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/vendors", label: "Vendors & Payouts", icon: Store },
  { href: "/dashboard/categories", label: "Categories & Brands", icon: FolderTree },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/coupons", label: "Coupons", icon: TicketPercent },
  { href: "/dashboard/reviews", label: "Reviews & Inbox", icon: MessageSquare },
  { href: "/dashboard/banners", label: "Banners & Hero", icon: ImageIcon },
  { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
];

function ElectroWordmark({ className = "h-7 w-auto" }: { className?: string }) {
  return (
    <svg
      version="1.1"
      x="0px"
      y="0px"
      width="175.748px"
      height="42.52px"
      viewBox="0 0 175.748 42.52"
      className={className}
      aria-label="Electro"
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
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isHydrated } = useAppSelector(
    (state) => state.auth
  );
  const { data: meData } = useGetMeQuery(undefined, {
    skip: !isAuthenticated || user?.role !== "admin",
  });
  const [logoutApi] = useLogoutApiMutation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [adminAvatarError, setAdminAvatarError] = useState(false);

  useEffect(() => {
    if (meData?.success && meData.data?._id) {
      dispatch(updateUser(meData.data));
    }
  }, [meData, dispatch]);

  useEffect(() => {
    if (
      STRICT_ADMIN_AUTH &&
      isHydrated &&
      (!isAuthenticated || user?.role !== "admin")
    ) {
      router.replace("/login");
    }
  }, [isHydrated, isAuthenticated, user?.role, router]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsCollapsed(window.innerWidth <= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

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

  if (STRICT_ADMIN_AUTH && !isHydrated) {
    return (
      <div className="fixed inset-0 flex h-screen w-screen items-center justify-center bg-[#f8f9fa]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e4e4e4] border-t-[#F03333]" />
      </div>
    );
  }

  if (STRICT_ADMIN_AUTH && (!isAuthenticated || user?.role !== "admin")) {
    return null;
  }

  const adminUser = {
    name: user?.name || "Electro Admin",
    role: user?.role || "admin",
    avatar: getResolvedAvatar(user?.avatar, user?.role || "admin"),
  };

  return (
    <div className="fixed inset-0 flex h-screen w-screen overflow-hidden bg-[#f8f9fa] font-poppins text-[#333e48]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-[#ebebeb] bg-white transition-all duration-300 ease-in-out md:flex ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        {/* Sidebar Brand */}
        <div
          className={`flex h-16 shrink-0 items-center overflow-hidden border-b border-[#ebebeb] ${
            isCollapsed ? "justify-center px-2" : "px-6"
          }`}
        >
          <Link href="/" className="flex items-center overflow-hidden">
            {isCollapsed ? (
              <img
                src="/logo/electro.svg"
                alt="Electro"
                className="h-8 w-8 shrink-0 object-contain"
              />
            ) : (
              <ElectroWordmark className="h-[28px] w-auto" />
            )}
          </Link>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          {ADMIN_ROUTES.map((route) => {
            const Icon = route.icon;
            const isActive =
              route.href === "/dashboard"
                ? pathname === "/dashboard"
                : pathname.startsWith(route.href);

            return (
              <Link
                key={route.href}
                href={route.href}
                title={isCollapsed ? route.label : undefined}
                className={`flex items-center rounded-[4px] py-2.5 text-[13.5px] font-medium transition-colors ${
                  isCollapsed ? "justify-center px-2" : "gap-3 px-3.5"
                } ${
                  isActive
                    ? "bg-black text-white"
                    : "text-[#636363] hover:bg-[#f5f5f5] hover:text-black"
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" />
                {!isCollapsed && (
                  <span className="whitespace-nowrap">{route.label}</span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Sidebar Bottom User & Logout */}
        <div className="shrink-0 space-y-3.5 overflow-hidden border-t border-[#ebebeb] p-4">
          <div
            className={`flex items-center ${
              isCollapsed ? "justify-center" : "gap-3 px-2"
            }`}
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F03333]/10 text-xs font-bold uppercase text-[#F03333]">
              {adminUser.name.charAt(0)}
            </div>
            {!isCollapsed && (
              <div className="flex flex-col truncate">
                <span className="truncate text-[13.5px] font-medium leading-none text-black">
                  {adminUser.name}
                </span>
                <span className="mt-1 text-[11.5px] capitalize text-[#767676]">
                  {adminUser.role}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            title={isCollapsed ? "Log out" : undefined}
            onClick={handleLogout}
            className={`flex h-10 w-full cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] bg-white text-[13px] font-medium text-[#636363] transition-colors hover:border-black hover:text-black ${
              isCollapsed ? "px-0" : "gap-2 px-4"
            }`}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span>Log out</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/45 transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-64 flex-col bg-white shadow-xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#ebebeb] px-5">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center"
              >
                <ElectroWordmark className="h-[26px] w-auto" />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] text-[#636363] hover:bg-[#f5f5f5] hover:text-black"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {ADMIN_ROUTES.map((route) => {
                const Icon = route.icon;
                const isActive =
                  route.href === "/dashboard"
                    ? pathname === "/dashboard"
                    : pathname.startsWith(route.href);

                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-[4px] px-3.5 py-2.5 text-[13.5px] font-medium transition-colors ${
                      isActive
                        ? "bg-black text-white"
                        : "text-[#636363] hover:bg-[#f5f5f5] hover:text-black"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{route.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto border-t border-[#ebebeb] p-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  void handleLogout();
                }}
                className="flex h-10 w-full cursor-pointer items-center justify-start gap-2 rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13px] font-medium text-[#636363] transition-colors hover:border-black hover:text-black"
              >
                <LogOut className="h-4 w-4" />
                <span>Log out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        {/* Top Header Bar */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#ebebeb] bg-white px-4 md:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Toggle menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] text-[#333e48] hover:bg-[#f5f5f5] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label="Toggle sidebar"
              className="-ml-2 hidden h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] text-[#636363] transition-colors hover:bg-[#f5f5f5] hover:text-black md:flex"
            >
              <PanelLeft className="h-5 w-5" />
            </button>

            <span className="hidden text-[16px] font-semibold text-black md:block">
              Electro Admin Dashboard
            </span>
            <span className="text-[15px] font-semibold text-black md:hidden">
              {adminUser.name}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {!STRICT_ADMIN_AUTH && (
              <span className="hidden rounded-[4px] border border-[#e9e9e9] bg-[#f8f9fa] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#666666] sm:inline-flex">
                Static Preview
              </span>
            )}
            <div className="hidden flex-col text-right sm:flex">
              <span className="text-[13.5px] font-medium leading-none text-black">
                {adminUser.name}
              </span>
              <span className="mt-1 text-[11.5px] capitalize text-[#767676]">
                {adminUser.role}
              </span>
            </div>
            <Link
              href="/dashboard/profile"
              className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F03333]/10 text-xs font-bold uppercase text-[#F03333] transition-colors hover:bg-[#F03333] hover:text-white"
            >
              {adminUser.avatar && !adminAvatarError ? (
                <img
                  src={adminUser.avatar}
                  alt={adminUser.name}
                  referrerPolicy="no-referrer"
                  onError={() => setAdminAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                getUserInitials(adminUser.name)
              )}
            </Link>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-8">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
