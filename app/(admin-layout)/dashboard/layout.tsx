"use client";

import React, { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Package,
  ShoppingBag,
  Users,
  User as UserIcon,
  LogOut,
  Menu,
  PanelLeft,
  X,
} from "lucide-react";

const ADMIN_ROUTES = [
  { href: "/dashboard", label: "Overview", icon: Home },
  { href: "/dashboard/products", label: "Products", icon: Package },
  { href: "/dashboard/orders", label: "Orders", icon: ShoppingBag },
  { href: "/dashboard/users", label: "Customers", icon: Users },
  { href: "/dashboard/profile", label: "Profile", icon: UserIcon },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  const adminUser = {
    name: "Electro Admin",
    role: "admin",
  };

  useEffect(() => {
    const checkScreenSize = () => {
      setIsCollapsed(window.innerWidth <= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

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
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            {isCollapsed ? (
              <img
                src="/logo/electro-logo.png"
                alt="Electro"
                className="h-9 w-9 shrink-0 object-contain"
              />
            ) : (
              <img
                src="/logo/electro.svg"
                alt="Electro"
                className="h-8 w-auto object-contain"
              />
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
            onClick={() => router.push("/login")}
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
                className="flex items-center gap-2"
              >
                <img
                  src="/logo/electro.svg"
                  alt="Electro"
                  className="h-7 w-auto object-contain"
                />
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
                  router.push("/login");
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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F03333]/10 text-xs font-bold uppercase text-[#F03333] transition-colors hover:bg-[#F03333] hover:text-white"
            >
              {adminUser.name.charAt(0)}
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
