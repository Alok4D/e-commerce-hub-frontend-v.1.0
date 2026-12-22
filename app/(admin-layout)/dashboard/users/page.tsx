"use client";

import React, { useMemo, useState } from "react";
import {
  useGetAllUsersAdminQuery,
  useChangeUserRoleAdminMutation,
  useChangeUserStatusAdminMutation,
} from "@/lib/feature/auth/authApi";
import { useAppSelector } from "@/lib/hooks/redux";
import { useAdminStore } from "../_lib/useAdminStore";
import type { AdminUserRecord } from "../_lib/adminTypes";
import AdminPageHeader from "../_components/AdminPageHeader";
import UsersTable from "./_components/UsersTable";

export default function UsersPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: localData, hydrated, updateStore, resetDemoData } = useAdminStore();
  const { data: apiUsers } = useGetAllUsersAdminQuery(undefined, { skip: !isAdminAuth });
  const [changeUserRole] = useChangeUserRoleAdminMutation();
  const [changeUserStatus] = useChangeUserStatusAdminMutation();

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "vendor" | "user">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blocked">("all");

  const users: AdminUserRecord[] = useMemo(() => {
    if (isAdminAuth && apiUsers?.data) {
      return apiUsers.data.map((u) => ({
        id: u._id,
        name: u.name,
        email: u.email,
        phone: u.phone || "—",
        role: u.role,
        authProvider: u.authProvider || "local",
        status: u.status || "active",
        ordersCount: u.ordersCount ?? 0,
        totalSpent: u.totalSpent ?? 0,
        joinedAt: u.createdAt?.slice(0, 10) || "",
      }));
    }
    return localData.users;
  }, [isAdminAuth, apiUsers, localData.users]);

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== "all" && u.role !== roleFilter) return false;
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (
        q &&
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !u.phone.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [users, search, roleFilter, statusFilter]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Users & Roles"
        subtitle="Manage store customers, Google/Local auth accounts, roles, and access status."
        onResetDemo={!isAdminAuth ? resetDemoData : undefined}
      />

      {!hydrated ? (
        <div className="h-64 animate-pulse rounded-[6px] border border-[#ebebeb] bg-white" />
      ) : (
        <UsersTable
          users={filteredUsers}
          search={search}
          onSearchChange={setSearch}
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onToggleRole={async (id) => {
            const target = users.find((u) => u.id === id);
            if (!target) return;
            const nextRole = target.role === "admin" ? "user" : "admin";
            if (isAdminAuth) {
              await changeUserRole({ id, role: nextRole });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              users: prev.users.map((u) =>
                u.id === id ? { ...u, role: nextRole } : u
              ),
            }));
          }}
          onToggleStatus={async (id) => {
            const target = users.find((u) => u.id === id);
            if (!target) return;
            const nextStatus = target.status === "active" ? "blocked" : "active";
            if (isAdminAuth) {
              await changeUserStatus({ id, status: nextStatus });
              return;
            }
            updateStore((prev) => ({
              ...prev,
              users: prev.users.map((u) =>
                u.id === id ? { ...u, status: nextStatus } : u
              ),
            }));
          }}
        />
      )}
    </div>
  );
}
