"use client";

import React, { useState } from "react";
import {
  Eye,
  EyeOff,
  LogOut,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface SecuritySettingsTabProps {
  onLogoutAllDevices: () => void;
  onDeleteAccount: () => void;
}

export default function SecuritySettingsTab({
  onLogoutAllDevices,
  onDeleteAccount,
}: SecuritySettingsTabProps) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!currentPassword.trim()) {
      setErrorMsg("Please enter your current password.");
      return;
    }
    if (newPassword.length < 6) {
      setErrorMsg("New password must be at least 6 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("New password and confirm password do not match.");
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setSuccessMsg("Your password has been updated successfully.");
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#ebebeb] pb-4">
        <h2 className="text-[20px] font-semibold text-black">
          Security Settings
        </h2>
        <p className="mt-0.5 text-[13px] text-[#636363]">
          Update your account password, manage active sessions, or permanently
          delete your account.
        </p>
      </div>

      {/* Password Update Form */}
      <form
        onSubmit={handlePasswordChange}
        className="rounded-[6px] border border-[#ebebeb] bg-white p-6"
      >
        <h3 className="text-[16px] font-semibold text-black">
          Change Password
        </h3>
        <p className="mt-0.5 text-[12.5px] text-[#636363]">
          Use a strong password containing letters, numbers, and symbols.
        </p>

        {errorMsg && (
          <div className="mt-4 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-3 text-[13px] text-[#F03333]">
            {errorMsg}
          </div>
        )}

        {successMsg && (
          <div className="mt-4 flex items-center gap-2 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-700">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="sec-current-password"
              className="mb-1.5 block text-[13.5px] font-medium text-black"
            >
              Current password <span className="text-[#F03333]">*</span>
            </label>
            <div className="relative">
              <input
                id="sec-current-password"
                type={showCurrent ? "text" : "password"}
                required
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((p) => !p)}
                aria-label="Toggle current password visibility"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] hover:text-black"
              >
                {showCurrent ? (
                  <EyeOff className="h-[17px] w-[17px]" />
                ) : (
                  <Eye className="h-[17px] w-[17px]" />
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sec-new-password"
                className="mb-1.5 block text-[13.5px] font-medium text-black"
              >
                New password <span className="text-[#F03333]">*</span>
              </label>
              <div className="relative">
                <input
                  id="sec-new-password"
                  type={showNew ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((p) => !p)}
                  aria-label="Toggle new password visibility"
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
                htmlFor="sec-confirm-password"
                className="mb-1.5 block text-[13.5px] font-medium text-black"
              >
                Confirm password <span className="text-[#F03333]">*</span>
              </label>
              <div className="relative">
                <input
                  id="sec-confirm-password"
                  type={showConfirm ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white pl-4 pr-11 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((p) => !p)}
                  aria-label="Toggle confirm password visibility"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#767676] hover:text-black"
                >
                  {showConfirm ? (
                    <EyeOff className="h-[17px] w-[17px]" />
                  ) : (
                    <Eye className="h-[17px] w-[17px]" />
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#ebebeb] pt-5">
          <button
            type="submit"
            className="group/btn relative z-0 flex h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-[4px] bg-black px-7 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full"
          >
            Change password
          </button>
        </div>
      </form>

      {/* Session & Account Controls */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {/* Logout From All Devices */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-6">
          <div>
            <h3 className="text-[15.5px] font-semibold text-black">
              Logout from all devices
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[#636363]">
              Sign out from all active browsers, phones, and saved sessions
              across your account.
            </p>
          </div>
          <button
            type="button"
            onClick={onLogoutAllDevices}
            className="mt-5 inline-flex h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-black bg-white px-5 text-[12.5px] font-semibold uppercase tracking-[0.04em] text-black transition-colors hover:bg-black hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout from all devices</span>
          </button>
        </div>

        {/* Delete Account (Danger Zone) */}
        <div className="flex flex-col justify-between rounded-[6px] border border-[#F03333]/30 bg-[#F03333]/[0.03] p-6">
          <div>
            <h3 className="text-[15.5px] font-semibold text-[#F03333]">
              Delete account
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.6] text-[#636363]">
              Permanently remove your Electro customer account, order history,
              and saved addresses.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="mt-5 inline-flex h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#F03333] px-5 text-[12.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-black"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete account</span>
          </button>
        </div>
      </div>

      {/* Delete Account Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-[440px] rounded-[6px] bg-white p-6 shadow-xl">
            <div className="flex items-center gap-2.5 text-[#F03333]">
              <AlertTriangle className="h-5 w-5" />
              <h3 className="text-[17px] font-semibold text-black">
                Confirm Account Deletion
              </h3>
            </div>
            <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#636363]">
              This action is permanent and cannot be undone. Type{" "}
              <strong className="text-black">DELETE</strong> below to confirm.
            </p>
            <input
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              placeholder="Type DELETE to confirm"
              className="mt-4 h-[44px] w-full rounded-[4px] border border-[#e4e4e4] px-3.5 text-[13.5px] text-black outline-none focus:border-[#F03333]"
            />
            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteConfirmText("");
                }}
                className="h-[40px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-5 text-[12.5px] font-medium text-[#636363] hover:border-black hover:text-black"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={deleteConfirmText.trim().toUpperCase() !== "DELETE"}
                onClick={() => {
                  setShowDeleteModal(false);
                  onDeleteAccount();
                }}
                className="h-[40px] cursor-pointer rounded-[4px] bg-[#F03333] px-5 text-[12.5px] font-semibold text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-45"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
