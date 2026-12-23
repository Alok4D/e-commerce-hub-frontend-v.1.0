"use client";

import React, { useState } from "react";
import { X } from "lucide-react";
import type { BackendBanner, BannerSlot } from "@/lib/feature/catalog/catalogApi";
import ImageUploadField from "../../_components/ImageUploadField";

const SLOT_OPTIONS: Array<{ value: BannerSlot; label: string }> = [
  { value: "hero", label: "Variant 1 — Home 10 Hero Slide" },
  { value: "home6-hero", label: "Variant 2 — Home 6 Hero Slide" },
  { value: "home2-hero", label: "Variant 3 — Home 2 Hero Slide" },
  { value: "dual", label: "Dual Promo Banner (2-Col)" },
  { value: "super-value", label: "Super Value Deals Banner" },
  { value: "showcase", label: "Category Showcase Side Banner" },
  { value: "qled", label: "TV & Home Theater QLED Banner" },
];

interface BannerFormModalProps {
  initialBanner?: BackendBanner | null;
  defaultSlot?: BannerSlot;
  onClose: () => void;
  onSave: (payload: Partial<BackendBanner>) => Promise<void>;
}

export default function BannerFormModal({
  initialBanner,
  defaultSlot = "hero",
  onClose,
  onSave,
}: BannerFormModalProps) {
  const [slot, setSlot] = useState<BannerSlot>(initialBanner?.slot ?? defaultSlot);
  const [title, setTitle] = useState(initialBanner?.title ?? "");
  const [accentWord, setAccentWord] = useState(initialBanner?.accentWord ?? "");
  const [accentColor, setAccentColor] = useState(
    initialBanner?.accentColor || "#f03333"
  );
  const [subtitle, setSubtitle] = useState(initialBanner?.subtitle ?? "");
  const [ctaLabel, setCtaLabel] = useState(initialBanner?.ctaLabel ?? "Learn more");
  const [ctaHref, setCtaHref] = useState(initialBanner?.ctaHref ?? "/shop");
  const [image, setImage] = useState(
    initialBanner?.image ?? "/images/home6-showcase/slider6-2.jpg"
  );
  const [sortOrder, setSortOrder] = useState(
    String(initialBanner?.sortOrder ?? 1)
  );
  const [isActive, setIsActive] = useState(initialBanner?.isActive ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !image.trim()) return;
    setSaving(true);
    try {
      await onSave({
        slot,
        title: title.trim(),
        accentWord: accentWord.trim(),
        accentColor: accentColor.trim(),
        subtitle: subtitle.trim(),
        ctaLabel: ctaLabel.trim() || "Shop now",
        ctaHref: ctaHref.trim() || "/shop",
        image: image.trim(),
        sortOrder: Number(sortOrder) || 0,
        isActive,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 font-poppins">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between border-b border-[#ebebeb] pb-3.5">
          <div>
            <h2 className="text-[18px] font-semibold text-black">
              {initialBanner ? "Edit Storefront Banner" : "Add Storefront Banner"}
            </h2>
            <p className="text-[12px] text-[#888888]">
              Upload image via Cloudinary or paste URL and customize slide copy.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-black hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                Banner Placement / Variant *
              </label>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value as BannerSlot)}
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
              >
                {SLOT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                Display Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                min={0}
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                Headline / Title *
              </label>
              <input
                required
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. VR GLASSES or Appliances Presidents' Day"
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                  Kicker / Accent Text
                </label>
                <input
                  type="text"
                  value={accentWord}
                  onChange={(e) => setAccentWord(e.target.value)}
                  placeholder="NEW ARRIVALS / Sale."
                  className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                  Accent
                </label>
                <input
                  type="color"
                  value={accentColor}
                  onChange={(e) => setAccentColor(e.target.value)}
                  className="h-[40px] w-full cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white p-1"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
              Subtitle Description
            </label>
            <textarea
              rows={2}
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Subtitle text shown below the headline..."
              className="w-full rounded-[4px] border border-[#e4e4e4] px-3 py-2 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                Button Label
              </label>
              <input
                type="text"
                value={ctaLabel}
                onChange={(e) => setCtaLabel(e.target.value)}
                placeholder="Learn more"
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#555555]">
                Button Destination Link
              </label>
              <input
                type="text"
                value={ctaHref}
                onChange={(e) => setCtaHref(e.target.value)}
                placeholder="/shop"
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>

          <ImageUploadField
            label="Banner Background / Hero Photo *"
            value={image}
            onChange={setImage}
            helperText="Upload high-resolution wide banner photo or paste a path/URL."
          />

          <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-black">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="h-4 w-4 accent-[#F03333]"
            />
            <span>Active on storefront</span>
          </label>

          <div className="flex items-center justify-end gap-3 border-t border-[#ebebeb] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[40px] cursor-pointer rounded-[4px] border border-[#e4e4e4] bg-white px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#555555] hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="h-[40px] cursor-pointer rounded-[4px] bg-black px-6 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {saving
                ? "Saving..."
                : initialBanner
                  ? "Save Banner"
                  : "Create Banner"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
