"use client";

import React, { useRef, useState } from "react";
import { Camera, Trash2, CheckCircle2, Pencil } from "lucide-react";
import { AccountUser, GenderOption } from "./myAccountData";

interface PersonalInfoTabProps {
  user: AccountUser;
  onUpdateUser: (updated: AccountUser) => void;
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
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        setIsEditing(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    onUpdateUser({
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
          <h2 className="text-[20px] font-semibold text-black">
            Personal Information
          </h2>
          <p className="mt-0.5 text-[13px] text-[#636363]">
            Manage your profile photo, personal contact info, gender, and date of
            birth.
          </p>
        </div>

        {!isEditing && (
          <button
            type="button"
            onClick={() => {
              setSavedMsg(null);
              setIsEditing(true);
            }}
            className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-[4px] bg-black px-5 text-[12.5px] font-medium uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Pencil className="h-3.5 w-3.5" />
            <span>Edit profile</span>
          </button>
        )}
      </div>

      {savedMsg && (
        <div className="flex items-center gap-2 rounded-[4px] border border-emerald-500/30 bg-emerald-50 px-4 py-3 text-[13px] text-emerald-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{savedMsg}</span>
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-[6px] border border-[#ebebeb] bg-white p-6"
      >
        {/* Profile Photo Upload */}
        <div className="mb-7 flex flex-wrap items-center gap-5 border-b border-[#ebebeb] pb-6">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e4e4e4] bg-[#F03333]/10 text-[24px] font-semibold uppercase text-[#F03333]">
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
            <div className="text-[14px] font-medium text-black">
              Profile photo
            </div>
            <p className="text-[12px] text-[#767676]">
              JPG or PNG up to 2MB. Displayed in your account sidebar &amp;
              reviews.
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
                className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#e4e4e4] bg-white px-3.5 text-[12px] font-medium text-black transition-colors hover:border-black"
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
                  className="inline-flex h-[34px] cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[12px] font-medium text-[#F03333] transition-colors hover:border-[#F03333]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pi-fullname"
              className="mb-2 block text-[13.5px] font-medium text-black"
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
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#555555]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-email"
              className="mb-2 block text-[13.5px] font-medium text-black"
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
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#555555]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-phone"
              className="mb-2 block text-[13.5px] font-medium text-black"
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
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#555555]"
            />
          </div>

          <div>
            <label
              htmlFor="pi-dob"
              className="mb-2 block text-[13.5px] font-medium text-black"
            >
              Date of birth
            </label>
            <input
              id="pi-dob"
              type="date"
              disabled={!isEditing}
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              className="h-[46px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors focus:border-black disabled:cursor-default disabled:bg-[#fafafa] disabled:text-[#555555]"
            />
          </div>
        </div>

        {/* Custom Gender Radio Buttons (inspired by modern pill card radio buttons) */}
        <div className="mt-5">
          <span className="mb-2.5 block text-[13.5px] font-medium text-black">
            Gender
          </span>
          <div className="grid grid-cols-3 gap-3 sm:max-w-[420px]">
            {GENDERS.map((option) => {
              const selected = gender === option;
              return (
                <label
                  key={option}
                  className={`flex h-[46px] items-center gap-2.5 rounded-[4px] border px-3.5 text-[13.5px] font-medium transition-all select-none ${
                    isEditing ? "cursor-pointer" : "cursor-default"
                  } ${
                    selected
                      ? "border-black bg-[#fafafa] text-black"
                      : "border-[#e4e4e4] bg-white text-[#636363] hover:border-[#bbbbbb]"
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
          <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#ebebeb] pt-5">
            <button
              type="button"
              onClick={handleCancel}
              className="h-[44px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-6 text-[12.5px] font-medium uppercase tracking-[0.04em] text-[#636363] transition-colors hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="group/btn relative z-0 flex h-[44px] cursor-pointer items-center justify-center overflow-hidden rounded-[4px] bg-black px-8 text-[12.5px] font-semibold uppercase tracking-[0.05em] text-white transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-0 before:bg-[#F03333] before:transition-all before:duration-300 hover:before:h-full"
            >
              Save Changes
            </button>
          </div>
        )}
      </form>
    </div>
  );
}
