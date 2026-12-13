"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { useUpdateProfileMutation } from "@/lib/feature/auth/authApi";
import { useUploadImageMutation } from "@/lib/feature/catalog/catalogApi";
import { updateUser } from "@/lib/feature/auth/authSlice";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export function UserProfileForm() {
  const dispatch = useAppDispatch();
  const authUser = useAppSelector((state) => state.auth.user);
  const [updateProfile, { isLoading }] = useUpdateProfileMutation();
  const [uploadImage, { isLoading: isUploadingAvatar }] =
    useUploadImageMutation();

  const [name, setName] = useState(authUser?.name || "Electro Admin");
  const email = authUser?.email || "admin@electro.com";
  const [phone, setPhone] = useState(authUser?.phone || "");
  const [avatarPreview, setAvatarPreview] = useState<string | null>(
    authUser?.avatar || null
  );
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (authUser) {
      setName(authUser.name || "Electro Admin");
      setPhone(authUser.phone || "");
      if (authUser.avatar && !avatarFile) {
        setAvatarPreview(authUser.avatar);
      }
    }
  }, [authUser, avatarFile]);

  useEffect(() => {
    return () => {
      if (avatarPreview && avatarPreview.startsWith("blob:")) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrorMessage("Image size must be under 2MB.");
      return;
    }

    if (avatarPreview && avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }

    setErrorMessage(null);
    setStatusMessage(null);
    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  };

  const handleRemoveAvatar = () => {
    if (avatarPreview && avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setAvatarPreview(null);
    setAvatarFile(null);
    setErrorMessage(null);
    setStatusMessage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    try {
      let nextAvatarUrl =
        avatarPreview && !avatarPreview.startsWith("blob:")
          ? avatarPreview
          : authUser?.avatar || "";

      if (avatarFile) {
        const formData = new FormData();
        formData.append("image", avatarFile);
        formData.append("folder", "electro-ecommerce/avatars");
        const uploadRes = await uploadImage(formData).unwrap();
        if (uploadRes.success && uploadRes.data?.url) {
          nextAvatarUrl = uploadRes.data.url;
          setAvatarFile(null);
        }
      }

      const res = await updateProfile({
        name: name.trim(),
        phone: phone.trim(),
        avatar: nextAvatarUrl,
      }).unwrap();
      if (res.success && res.data) {
        dispatch(updateUser(res.data));
        setStatusMessage(res.message || "Profile updated successfully.");
      }
    } catch (err) {
      setErrorMessage(
        getErrorMessage(err, "Failed to update profile. Please try again.")
      );
    }
  };

  const initials =
    name
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl rounded-[6px] border border-[#ebebeb] bg-white p-6"
    >
      <h2 className="text-[17px] font-semibold text-black">
        Profile Information
      </h2>
      <p className="mt-1 text-[13px] text-[#636363]">
        Update your profile photo, display name, and contact phone number.
      </p>

      {statusMessage && (
        <div className="mt-4 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-700">
          {statusMessage}
        </div>
      )}

      {errorMessage && (
        <div className="mt-4 rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/5 px-4 py-2.5 text-[13px] text-[#F03333]">
          {errorMessage}
        </div>
      )}

      <div className="mt-6 space-y-5">
        {/* Profile Avatar Upload Section */}
        <div className="flex flex-col gap-4 border-b border-[#ebebeb] pb-5 sm:flex-row sm:items-center">
          <div
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            aria-label="Upload profile photo"
            className="group relative flex h-20 w-20 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-[#e4e4e4] bg-[#fafafa] transition-colors hover:border-black"
          >
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt={name || "User avatar"}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-[20px] font-semibold tracking-wide text-black">
                {initials}
              </span>
            )}

            <div className="absolute inset-0 flex items-center justify-center bg-black/45 opacity-0 transition-opacity group-hover:opacity-100">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                <circle cx="12" cy="13" r="3" />
              </svg>
            </div>
          </div>

          <div className="flex-1">
            <p className="text-[13.5px] font-medium text-black">
              Profile Photo
            </p>
            <p className="mt-0.5 text-[12.5px] text-[#636363]">
              JPG, PNG or WebP. Max size 2MB.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="h-[36px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[12.5px] font-medium text-black transition-colors hover:border-black"
              >
                {avatarPreview ? "Change Photo" : "Upload Photo"}
              </button>

              {avatarPreview && (
                <button
                  type="button"
                  onClick={handleRemoveAvatar}
                  className="h-[36px] cursor-pointer rounded-[4px] px-3 text-[12.5px] font-medium text-[#636363] transition-colors hover:text-[#F03333]"
                >
                  Remove
                </button>
              )}
            </div>
          </div>
        </div>

        <div>
          <label
            htmlFor="admin-profile-name"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Full Name
          </label>
          <input
            id="admin-profile-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (statusMessage) setStatusMessage(null);
            }}
            className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors focus:border-black"
          />
        </div>

        <div>
          <label
            htmlFor="admin-profile-email"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Email Address
          </label>
          <input
            id="admin-profile-email"
            type="email"
            disabled
            value={email}
            className="h-[46px] w-full cursor-not-allowed rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-4 text-[13.5px] text-[#767676] outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="admin-profile-phone"
            className="mb-2 block text-[13.5px] font-medium text-black"
          >
            Phone Number
          </label>
          <input
            id="admin-profile-phone"
            type="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (statusMessage) setStatusMessage(null);
            }}
            placeholder="Enter your phone number"
            className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
          />
        </div>
      </div>

      <div className="mt-6 flex justify-end border-t border-[#ebebeb] pt-5">
        <button
          type="submit"
          disabled={isLoading || isUploadingAvatar}
          className="h-[44px] cursor-pointer rounded-[4px] bg-black px-7 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors hover:bg-[#F03333] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isUploadingAvatar
            ? "Uploading Photo..."
            : isLoading
              ? "Saving..."
              : "Save Changes"}
        </button>
      </div>
    </form>
  );
}