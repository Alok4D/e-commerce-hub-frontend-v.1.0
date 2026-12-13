"use client";

import React, { useEffect, useRef, useState } from "react";
import { Camera, Trash2, CheckCircle2, Pencil } from "lucide-react";
import { AccountUser, GenderOption } from "./myAccountData";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import { useUploadImageMutation } from "@/lib/feature/catalog/catalogApi";

interface PersonalInfoTabProps {
  user: AccountUser;
  onUpdateUser: (updated: AccountUser) => void | Promise<void>;
}

const GENDERS: GenderOption[] = ["Male", "Female", "Other"];

export default function PersonalInfoTab({
  user,
  onUpdateUser,
}: PersonalInfoTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [gender, setGender] = useState<GenderOption>(user.gender);
  const [dateOfBirth, setDateOfBirth] = useState(user.dateOfBirth);
  const [avatar, setAvatar] = useState(user.avatar);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadImage] = useUploadImageMutation();

  useEffect(() => {
    setFullName(user.fullName);
    setEmail(user.email);
    setPhone(user.phone);
    setGender(user.gender);
    setDateOfBirth(user.dateOfBirth);
    setAvatar(user.avatar);
  }, [user]);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg("Image size must be 5MB or less.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("folder", "electro-ecommerce/avatars");
      const res = await uploadImage(formData).unwrap();
      if (res.success && res.data?.url) {
        setAvatar(res.data.url);
        setIsEditing(true);
        return;
      }
    } catch {
      // Fallback to local FileReader preview if offline/unauthenticated
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        setIsEditing(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setErrorMsg(null);
    setSavedMsg(null);
    setIsSaving(true);
    try {
      await onUpdateUser({
        ...user,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        gender,
        dateOfBirth,
        avatar,
      });
      setIsEditing(false);
      setSavedMsg("Personal information updated successfully.");
    } catch (err) {
      setErrorMsg(getErrorMessage(err, "Failed to update personal information."));
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFullName(user.fullName);
    setEmail(user.email);
    setPhone(user.phone);
    setGender(user.gender);
    setDateOfBirth(user.dateOfBirth);
    setAvatar(user.avatar);
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4">
        <div>
          <h2 className="text-[22px] font-semibold text-black">
            Personal Information
          </h2>
          <p className="mt-1 text-[13.5px] text-[#636363]">
            Manage your profile photo, full name, contact info, gender, and date
            of birth.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => {
              setSavedMsg(null);
              setIsEditing(true);
            }}
            className="inline-flex h-[42px] cursor-pointer items-center gap-2 bg-black px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit profile</span>
          </button>
        )}
      </div>

      {errorMsg && (
        <div className="border-l-4 border-[#F03333] bg-[#fafafa] px-4 py-3 text-[13.5px] text-[#F03333]">
          {errorMsg}
        </div>
      )}

      {savedMsg && (
        <div className="flex items-center gap-2 border-l-4 border-[#F03333] bg-[#fafafa] px-4 py-3 text-[13.5px] text-black">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F03333]" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="border border-[#e9e9e9] bg-white p-6"
      >
        {/* Profile Photo Upload */}
        <div className="mb-7 flex flex-wrap items-center gap-5 border-b border-[#e9e9e9] pb-6">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden border border-[#e4e4e4] bg-[#f4f4f4] text-[24px] font-semibold uppercase text-black">
            {avatar ? (
              <img
                src={avatar}
                alt={fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              fullName.charAt(0) || "A"
            )}
          </div>

          <div className="space-y-2">
            <div className="text-[14.5px] font-semibold text-black">
              Profile photo
            </div>
            <p className="text-[12.5px] text-[#888888]">
              JPG or PNG up to 2MB. Displayed across your account profile.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-[36px] cursor-pointer items-center gap-1.5 border border-[#e4e4e4] bg-white px-4 text-[12px] font-medium uppercase tracking-[0.04em] text-black transition-colors hover:border-black"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Upload photo</span>
              </button>
              {avatar && (
                <button
                  type="button"
                  onClick={() => {
                    setAvatar("");
                    setIsEditing(true);
                  }}
                  className="inline-flex h-[36px] cursor-pointer items-center gap-1 border border-[#e4e4e4] bg-white px-3.5 text-[12px] font-medium uppercase tracking-[0.04em] text-[#F03333] transition-colors hover:border-[#F03333]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Fields matching Blog inputs */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pi-fullname"
              className="mb-2 block text-[13px] font-medium text-black"
            >
              Full name <span className="text-[#F03333]">*</span>
            </label>
            <input
              id="pi-fullname"
              type="text"
              required
              disabled={!isEditing}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="h-[46px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#636363]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-email"
              className="mb-2 block text-[13px] font-medium text-black"
            >
              Email address <span className="text-[#F03333]">*</span>
            </label>
            <input
              id="pi-email"
              type="email"
              required
              disabled={!isEditing}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-[46px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#636363]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-phone"
              className="mb-2 block text-[13px] font-medium text-black"
            >
              Phone number
            </label>
            <input
              id="pi-phone"
              type="tel"
              disabled={!isEditing}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+880 17XX-XXXXXX"
              className="h-[46px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#636363]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-dob"
              className="mb-2 block text-[13px] font-medium text-black"
            >
              Date of birth
            </label>
            <input
              id="pi-dob"
              type="date"
              disabled={!isEditing}
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="h-[46px] w-full border border-[#e4e4e4] bg-white px-4 text-[13px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#636363]"
            />
          </div>
        </div>

        {/* Custom Gender Radio Buttons */}
        <div className="mt-5">
          <span className="mb-2.5 block text-[13px] font-medium text-black">
            Gender
          </span>
          <div className="grid grid-cols-3 gap-3 sm:max-w-[420px]">
            {GENDERS.map((option) => {
              const selected = gender === option;
              return (
                <label
                  key={option}
                  className={`flex h-[44px] items-center gap-2.5 border px-3.5 text-[13px] font-medium transition-colors select-none ${
                    isEditing ? "cursor-pointer" : "cursor-default"
                  } ${
                    selected
                      ? "border-[#F03333] bg-[#fafafa] text-black"
                      : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black"
                  }`}
                >
                  <input
                    type="radio"
                    name="account-gender"
                    value={option}
                    disabled={!isEditing}
                    checked={selected}
                    onChange={() => setGender(option)}
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      selected ? "border-[#F03333]" : "border-[#bbbbbb]"
                    }`}
                  >
                    {selected && (
                      <span className="h-2 w-2 rounded-full bg-[#F03333]" />
                    )}
                  </span>
                  <span>{option}</span>
                </label>
              );
            })}
          </div>
        </div>

        {isEditing && (
          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#e9e9e9] pt-5">
            <button
              type="button"
              onClick={handleCancel}
              className="h-[42px] cursor-pointer border border-[#e4e4e4] bg-white px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-[#636363] transition-colors hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="h-[42px] cursor-pointer bg-black px-8 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
