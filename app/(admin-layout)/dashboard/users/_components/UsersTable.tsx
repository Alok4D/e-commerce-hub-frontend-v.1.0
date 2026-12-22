"use client";

import React from "react";
import { Search, ShieldCheck, ShieldOff } from "lucide-react";
import type { AdminUserRecord } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface UsersTableProps {
  users: AdminUserRecord[];
  search: string;
  onSearchChange: (val: string) => void;
  roleFilter: "all" | "admin" | "vendor" | "user";
  onRoleFilterChange: (val: "all" | "admin" | "vendor" | "user") => void;
  statusFilter: "all" | "active" | "blocked";
  onStatusFilterChange: (val: "all" | "active" | "blocked") => void;
  onToggleRole: (id: string) => void;
  onToggleStatus: (id: string) => void;
}

export default function UsersTable({
  users,
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  statusFilter,
  onStatusFilterChange,
  onToggleRole,
  onToggleStatus,
}: UsersTableProps) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 rounded-[6px] border border-[#ebebeb] bg-white p-4 md:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search name, email, phone..."
            className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] pl-9 pr-3 text-[13px] text-black focus:border-black focus:outline-none"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(e) =>
            onRoleFilterChange(e.target.value as "all" | "admin" | "vendor" | "user")
          }
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Roles</option>
          <option value="user">Customer (User)</option>
          <option value="vendor">Vendor Seller</option>
          <option value="admin">Administrator</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            onStatusFilterChange(e.target.value as "all" | "active" | "blocked")
          }
          className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Provider</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Orders / Spent</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f2f2] text-[13px]">
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-12 text-center text-[13.5px] text-[#767676]"
                >
                  No users found for the current filters.
                </td>
              </tr>
            ) : (
              users.map((u) => (
                <tr key={u.id} className="hover:bg-[#fafafa]">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F03333]/10 text-[12px] font-bold uppercase text-[#F03333]">
                        {u.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-black">{u.name}</p>
                        <p className="text-[11.5px] text-[#767676]">
                          {u.email} &middot; {u.phone}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-0.5 text-[11px] font-medium uppercase text-[#555555]">
                      {u.authProvider}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge
                      label={u.role}
                      tone={
                        u.role === "admin"
                          ? "blue"
                          : u.role === "vendor"
                          ? "amber"
                          : "neutral"
                      }
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-semibold text-black">
                      ${u.totalSpent.toLocaleString()}
                    </span>
                    <div className="text-[11px] text-[#767676]">
                      {u.ordersCount} orders &middot; Joined {u.joinedAt}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge label={u.status} />
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleRole(u.id)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] px-2.5 text-[11px] font-medium text-black hover:border-black"
                      >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        <span>
                          {u.role === "admin" ? "Make User" : "Make Admin"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleStatus(u.id)}
                        className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 text-[11px] font-medium ${
                          u.status === "active"
                            ? "border-[#e4e4e4] text-[#F03333] hover:border-[#F03333]"
                            : "border-emerald-200 bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        <ShieldOff className="h-3.5 w-3.5" />
                        <span>
                          {u.status === "active" ? "Block" : "Activate"}
                        </span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
