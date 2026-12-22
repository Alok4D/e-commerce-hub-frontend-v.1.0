"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Package,
  ShoppingBag,
  MessageSquare,
  Wallet,
  Store,
  ExternalLink,
  LogOut,
  Menu,
  PanelLeft,
  X,
  BadgeCheck,
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  useGetMeQuery,
  useLogoutApiMutation,
} from "@/lib/feature/auth/authApi";
import { logOut, updateUser } from "@/lib/feature/auth/authSlice";
import { useGetMyVendorProfileQuery } from "@/lib/feature/vendor/vendorApi";
import { getResolvedAvatar, getUserInitials } from "@/lib/utils/avatar";
import StatusBadge from "@/app/(admin-layout)/dashboard/_components/StatusBadge";

const VENDOR_ROUTES = [
  { href: "/vendor-dashboard", label: "Overview", icon: Home },
  { href: "/vendor-dashboard/products", label: "My Products", icon: Package },
  { href: "/vendor-dashboard/orders", label: "My Orders", icon: ShoppingBag },
  { href: "/vendor-dashboard/reviews", label: "Product Reviews", icon: MessageSquare },
  { href: "/vendor-dashboard/payouts", label: "Wallet & Payouts", icon: Wallet },
  { href: "/vendor-dashboard/settings", label: "Shop Settings", icon: Store },
];

export default function VendorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, isHydrated } = useAppSelector(
    (state) => state.auth
  );
  const canAccess =
    isAuthenticated && (user?.role === "vendor" || user?.role === "admin");

  const { data: meData } = useGetMeQuery(undefined, { skip: !canAccess });
  const { data: vendorRes } = useGetMyVendorProfileQuery(undefined, {
    skip: !isAuthenticated || user?.role !== "vendor",
  });
  const [logoutApi] = useLogoutApiMutation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    if (meData?.success && meData.data?._id) {
      dispatch(updateUser(meData.data));
    }
  }, [meData, dispatch]);

  useEffect(() => {
    if (isHydrated && !canAccess) {
      router.replace("/vendor-login");
    }
  }, [isHydrated, canAccess, router]);

  useEffect(() => {
    const checkScreenSize = () => setIsCollapsed(window.innerWidth <= 1024);
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch {
      // Clear local session
    } finally {
      dispatch(logOut());
      router.push("/vendor-login");
    }
  };

  if (!isHydrated) {
    return (
      <div className="fixed inset-0 flex h-screen w-screen items-center justify-center bg-[#f8f9fa]">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e4e4e4] border-t-[#F03333]" />
      </div>
    );
  }

  if (!canAccess) return null;

  const vendorProfile = vendorRes?.data;
  const displayName = vendorProfile?.shopName || user?.name || "Vendor Store";
  const resolvedAvatar = getResolvedAvatar(
    vendorProfile?.shopLogo || user?.avatar,
    user?.role || "vendor"
  );

  return (
    <div className="fixed inset-0 flex h-screen w-screen overflow-hidden bg-[#f8f9fa] font-poppins text-[#333e48]">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col border-r border-[#ebebeb] bg-white transition-all duration-300 ease-in-out md:flex ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          className={`flex h-16 shrink-0 items-center overflow-hidden border-b border-[#ebebeb] ${
            isCollapsed ? "justify-center px-2" : "px-6"
          }`}
        >
          <Link href="/" className="flex items-center gap-2 overflow-hidden">
            <img
              src="/logo/electro.svg"
              alt="Electro"
              className="h-7 w-7 shrink-0 object-contain"
            />
            {!isCollapsed && (
              <div className="flex flex-col">
                <span className="text-[15px] font-bold tracking-tight text-black">
                  electro<span className="text-[#F03333]">.</span>
                </span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#767676]">
                  Seller Central
                </span>
              </div>
            )}
          </Link>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-3 py-4">
          {VENDOR_ROUTES.map((route) => {
            const Icon = route.icon;
            const isActive =
              route.href === "/vendor-dashboard"
                ? pathname === "/vendor-dashboard"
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

        <div className="shrink-0 space-y-3 overflow-hidden border-t border-[#ebebeb] p-4">
          {!isCollapsed && vendorProfile && (
            <div className="rounded-[4px] border border-[#ebebeb] bg-[#fafafa] p-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[12px] font-semibold text-black">
                  {vendorProfile.shopName}
                </span>
                <StatusBadge label={vendorProfile.status} />
              </div>
              {vendorProfile.status === "approved" && (
                <Link
                  href={`/store/${vendorProfile.shopSlug}`}
                  target="_blank"
                  className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#0066cc] hover:underline"
                >
                  <span>View Public Store</span>
                  <ExternalLink className="h-3 w-3" />
                </Link>
              )}
            </div>
          )}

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
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-64 flex-col bg-white shadow-xl">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#ebebeb] px-5">
              <span className="text-[16px] font-bold text-black">
                Seller Central
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] text-[#636363]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {VENDOR_ROUTES.map((route) => {
                const Icon = route.icon;
                const isActive =
                  route.href === "/vendor-dashboard"
                    ? pathname === "/vendor-dashboard"
                    : pathname.startsWith(route.href);
                return (
                  <Link
                    key={route.href}
                    href={route.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 rounded-[4px] px-3.5 py-2.5 text-[13.5px] font-medium ${
                      isActive
                        ? "bg-black text-white"
                        : "text-[#636363] hover:bg-[#f5f5f5]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span>{route.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-[#ebebeb] p-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#e4e4e4] text-[13px] font-medium text-[#636363]"
              >
                <LogOut className="h-4 w-4" />
                <span>Log out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#ebebeb] bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsCollapsed((p) => !p)}
              aria-label="Toggle sidebar"
              className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:text-black md:flex"
            >
              <PanelLeft className="h-4 w-4" />
            </button>
            <span className="text-[14px] font-semibold text-black sm:text-[15px]">
              Vendor Store Dashboard
            </span>
            {vendorProfile?.verifiedBadge && (
              <span className="hidden items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
                <BadgeCheck className="h-3.5 w-3.5" />
                <span>Verified Official Seller</span>
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-[13px] font-semibold text-black">
                {displayName}
              </p>
              <p className="text-[11px] text-[#767676]">
                {user?.email || "vendor@electro.com"}
              </p>
            </div>
            <Link
              href="/vendor-dashboard/settings"
              className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#ebebeb] bg-[#fafafa]"
            >
              {!avatarError ? (
                <img
                  src={resolvedAvatar}
                  alt={displayName}
                  onError={() => setAvatarError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-[11px] font-semibold text-black">
                  {getUserInitials(displayName)}
                </span>
              )}
            </Link>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
