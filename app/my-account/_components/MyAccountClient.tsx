"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AccountUser,
  DEFAULT_ACCOUNT_USER,
  MY_ACCOUNT_STORAGE_KEY,
} from "./myAccountData";
import MyAccountDashboard from "./MyAccountDashboard";

export default function MyAccountClient() {
  const router = useRouter();
  const [user, setUser] = useState<AccountUser>(DEFAULT_ACCOUNT_USER);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MY_ACCOUNT_STORAGE_KEY);
      if (raw) {
        setUser(JSON.parse(raw) as AccountUser);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleUpdateUser = (nextUser: AccountUser) => {
    setUser(nextUser);
    try {
      localStorage.setItem(MY_ACCOUNT_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem(MY_ACCOUNT_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    router.push("/login");
  };

  return (
    <section className="pb-20 font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <MyAccountDashboard
          user={user}
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
        />
      </div>
    </section>
  );
}
