"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useChangePasswordMutation } from "@/lib/feature/auth/authApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export function PasswordUpdateForm() {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    try {
      const res = await changePassword({
        oldPassword,
        newPassword,
      }).unwrap();
      if (res.success) {
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        setStatusMsg(res.message || "Password updated successfully.");
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Failed to update password. Please check current password.")
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl rounded-[6px] border border-[#ebebeb] bg-white p-6"
    >
      <h2 className="text-[17px] font-semibold text-black">
        Update Password
      </h2>
      <p className="mt-1 text-[13px] text-[#636363]">
        Ensure your account uses a strong, unique password.
      </p>

      {errorMsg && (
        <div className="mt-4 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-2.5 text-[13px] text-[#F03333]">
          {errorMsg}
        </div>
      )}

      {statusMsg && (
        <div className="mt-4 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-700">
          {statusMsg}
        </div>
      )}

      <div className="mt-6 space-y-5">
        <div>
          <label
            htmlFor="admin-old-password"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Current Password
          </label>
          <div className="relative">
            <input
              id="admin-old-password"
              type={showOld ? "text" : "password"}
              required
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
              placeholder="Enter current password"
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
            <button
              type="button"
              onClick={() => setShowOld((prev) => !prev)}
              aria-label={showOld ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] hover:text-black"
            >
              {showOld ? (
                <EyeOff className="h-[17px] w-[17px]" />
              ) : (
                <Eye className="h-[17px] w-[17px]" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-new-password"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            New Password
          </label>
          <div className="relative">
            <input
              id="admin-new-password"
              type={showNew ? "text" : "password"}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Enter new password"
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
            <button
              type="button"
              onClick={() => setShowNew((prev) => !prev)}
              aria-label={showNew ? "Hide password" : "Show password"}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] hover:text-black"
            >
              {showNew ? (
                <EyeOff className="h-[17px] w-[17px]" />
              ) : (
                <Eye className="h-[17px] w-[17px]" />
              )}
            </button>
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-confirm-password"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Confirm New Password
          </label>
          <input
            id="admin-confirm-password"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-[#ebebeb] pt-5">
        <button
          type="submit"
          disabled={isLoading}
          className="h-[44px] cursor-pointer rounded-[4px] bg-black px-7 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </form>
  );
}
