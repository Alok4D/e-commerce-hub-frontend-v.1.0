"use client";

import { useState } from "react";
import { User as UserIcon, Lock } from "lucide-react";
import { UserProfileForm } from "./_components/UserProfileForm";
import { PasswordUpdateForm } from "./_components/PasswordUpdateForm";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"profile" | "password">("profile");

  return (
    <div className="max-w-full space-y-8">
      <div>
        <h1 className="text-[26px] font-semibold tracking-tight text-black">
          My Profile
        </h1>
        <p className="mt-1.5 text-[13.5px] text-[#636363]">
          Manage your personal information and account security.
        </p>
      </div>

      {/* Tab Switcher */}
      <div className="grid w-full max-w-[400px] grid-cols-2 rounded-[4px] border border-[#ebebeb] bg-white p-1">
        <button
          type="button"
          onClick={() => setActiveTab("profile")}
          className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-[4px] text-[13px] font-medium transition-colors ${
            activeTab === "profile"
              ? "bg-black text-white"
              : "text-[#636363] hover:text-black"
          }`}
        >
          <UserIcon className="h-4 w-4" />
          <span>Profile Settings</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("password")}
          className={`flex h-9 cursor-pointer items-center justify-center gap-2 rounded-[4px] text-[13px] font-medium transition-colors ${
            activeTab === "password"
              ? "bg-black text-white"
              : "text-[#636363] hover:text-black"
          }`}
        >
          <Lock className="h-4 w-4" />
          <span>Change Password</span>
        </button>
      </div>

      {activeTab === "profile" ? <UserProfileForm /> : <PasswordUpdateForm />}
    </div>
  );
}
