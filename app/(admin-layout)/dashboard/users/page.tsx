"use client";

import React, { useMemo, useState } from "react";
import { useAdminStore } from "../_lib/useAdminStore";
import AdminPageHeader from "../_components/AdminPageHeader";
import UsersTable from "./_components/UsersTable";

export default function UsersPage() {
  const { data, hydrated, updateStore, resetDemoData } = useAdminStore();
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "admin" | "user">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "blocked">(
    "all"
  );

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return data.users.filter((u) => {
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
  }, [data.users, search, roleFilter, statusFilter]);

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Users & Roles"
        subtitle="Manage store customers, Google/Local auth accounts, roles, and access status."
        onResetDemo={resetDemoData}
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
          onToggleRole={(id) =>
            updateStore((prev) => ({
              ...prev,
              users: prev.users.map((u) =>
                u.id === id
                  ? { ...u, role: u.role === "admin" ? "user" : "admin" }
                  : u
              ),
            }))
          }
          onToggleStatus={(id) =>
            updateStore((prev) => ({
              ...prev,
              users: prev.users.map((u) =>
                u.id === id
                  ? {
                      ...u,
                      status: u.status === "active" ? "blocked" : "active",
                    }
                  : u
              ),
            }))
          }
        />
      )}
    </div>
  );
}
