"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AccountUser,
  DEFAULT_ACCOUNT_USER,
  MY_ACCOUNT_STORAGE_KEY,
} from "./myAccountData";
import MyAccountDashboard from "./MyAccountDashboard";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import {
  useGetMeQuery,
  useLogoutApiMutation,
  useUpdateProfileMutation,
} from "@/lib/feature/auth/authApi";
import { logOut, updateUser } from "@/lib/feature/auth/authSlice";

export default function MyAccountClient() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user: authUser, isAuthenticated } = useAppSelector(
    (state) => state.auth
  );

  const { data: meData } = useGetMeQuery(undefined, {
    skip: !isAuthenticated,
  });
  const [updateProfile] = useUpdateProfileMutation();
  const [logoutApi] = useLogoutApiMutation();

  const [guestUser, setGuestUser] = useState<AccountUser>(DEFAULT_ACCOUNT_USER);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MY_ACCOUNT_STORAGE_KEY);
      if (raw) {
        setGuestUser(JSON.parse(raw) as AccountUser);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (meData?.success && meData.data?._id) {
      dispatch(updateUser(meData.data));
    }
  }, [meData, dispatch]);

  const activeAccountUser: AccountUser = useMemo(() => {
    const liveUser = meData?.data || authUser;
    if (isAuthenticated && liveUser) {
      return {
        ...guestUser,
        fullName: liveUser.name || guestUser.fullName,
        email: liveUser.email || guestUser.email,
        phone: liveUser.phone ?? guestUser.phone,
        avatar: liveUser.avatar || guestUser.avatar,
        role: liveUser.role === "admin" ? "admin" : "customer",
      };
    }
    return guestUser;
  }, [isAuthenticated, meData, authUser, guestUser]);

  const handleUpdateUser = async (nextUser: AccountUser) => {
    setGuestUser(nextUser);
    try {
      localStorage.setItem(MY_ACCOUNT_STORAGE_KEY, JSON.stringify(nextUser));
    } catch {
      // ignore storage errors
    }

    if (isAuthenticated) {
      const res = await updateProfile({
        name: nextUser.fullName,
        phone: nextUser.phone,
        avatar: nextUser.avatar.startsWith("http")
          ? nextUser.avatar
          : undefined,
      }).unwrap();

      if (res.success && res.data) {
        dispatch(updateUser(res.data));
      }
    }
  };

  const handleLogout = async () => {
    try {
      if (isAuthenticated) {
        await logoutApi().unwrap();
      }
    } catch {
      // Always clear local auth session on logout
    } finally {
      dispatch(logOut());
      try {
        localStorage.removeItem(MY_ACCOUNT_STORAGE_KEY);
      } catch {
        // ignore storage errors
      }
      router.push("/login");
    }
  };

  return (
    <section className="pb-20 font-poppins text-[13px] text-[#636363]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <MyAccountDashboard
          user={activeAccountUser}
          onUpdateUser={handleUpdateUser}
          onLogout={handleLogout}
        />
      </div>
    </section>
  );
}
