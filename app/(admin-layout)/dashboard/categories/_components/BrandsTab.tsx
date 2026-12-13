"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, X, Award, ExternalLink } from "lucide-react";
import type { AdminBrand, AdminProduct } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface BrandsTabProps {
  brands: AdminBrand[];
  products: AdminProduct[];
  onSaveBrand: (brand: AdminBrand, isEdit: boolean) => void;
  onDeleteBrand: (id: string) => void;
  onToggleActive: (id: string) => void;
}

const slugify = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function BrandsTab({
  brands,
  products,
  onSaveBrand,
  onDeleteBrand,
  onToggleActive,
}: BrandsTabProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [logo, setLogo] = useState("/images/digic-brands/brand-1.jpg");
  const [website, setWebsite] = useState("");
  const [isActive, setIsActive] = useState(true);
  const [error, setError] = useState("");

  const openAdd = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setLogo("/images/digic-brands/brand-1.jpg");
    setWebsite("");
    setIsActive(true);
    setError("");
    setModalOpen(true);
  };

  const openEdit = (brand: AdminBrand) => {
    setEditingId(brand.id);
    setName(brand.name);
    setSlug(brand.slug);
    setLogo(brand.logo);
    setWebsite(brand.website ?? "");
    setIsActive(brand.isActive);
    setError("");
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Brand name is required.");
      return;
    }
    const finalSlug = slug.trim() || slugify(name);
    const payload: AdminBrand = {
      id: editingId ?? `brand-${finalSlug}-${Date.now()}`,
      name: name.trim(),
      slug: finalSlug,
      logo: logo.trim() || "/images/digic-brands/brand-1.jpg",
      website: website.trim() || undefined,
      isActive,
    };
    onSaveBrand(payload, Boolean(editingId));
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] text-[#636363]">
          <Award className="h-4 w-4 text-[#F03333]" />
          <span>
            <strong className="text-black">{brands.length}</strong> official
            brands shown in shop filters &amp; footer brand strip
          </span>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Brand</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => {
          const count = products.filter((p) => p.brandId === brand.id).length;

          return (
            <div
              key={brand.id}
              className="flex flex-col justify-between rounded-[6px] border border-[#ebebeb] bg-white p-5 transition-colors hover:border-[#d4d4d4]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-[4px] border border-[#ebebeb] bg-white p-1.5">
                    <img
                      src={brand.logo}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-semibold text-black">
                      {brand.name}
                    </h3>
                    <p className="text-[11.5px] text-[#767676]">
                      /{brand.slug}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleActive(brand.id)}
                  className="cursor-pointer"
                >
                  <StatusBadge
                    label={brand.isActive ? "Active" : "Draft"}
                    tone={brand.isActive ? "green" : "neutral"}
                  />
                </button>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f2f2f2] pt-3">
                <div className="flex items-center gap-2 text-[12.5px] text-[#636363]">
                  <span>
                    <strong className="text-black">{count}</strong> catalog
                    products
                  </span>
                  {brand.website && (
                    <a
                      href={brand.website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center text-[#888888] hover:text-black"
                      aria-label={`${brand.name} website`}
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(brand)}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-black hover:text-black"
                    aria-label={`Edit ${brand.name}`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (window.confirm(`Delete brand "${brand.name}"?`)) {
                        onDeleteBrand(brand.id);
                      }
                    }}
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
                    aria-label={`Delete ${brand.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Brand Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
              <h3 className="text-[17px] font-semibold text-black">
                {editingId ? "Edit Brand" : "Add New Brand"}
              </h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="cursor-pointer rounded-[4px] p-1 text-[#767676] hover:bg-[#fafafa] hover:text-black"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              {error && (
                <p className="rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 px-3 py-2 text-[12.5px] text-[#F03333]">
                  {error}
                </p>
              )}

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Brand Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    const val = e.target.value;
                    setName(val);
                    if (!editingId) setSlug(slugify(val));
                  }}
                  placeholder="e.g. Samsung"
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  placeholder="samsung"
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Logo Image Path / URL
                </label>
                <div className="flex items-center gap-3">
                  <img
                    src={logo || "/images/digic-brands/brand-1.jpg"}
                    alt="Logo"
                    className="h-11 w-14 shrink-0 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                  />
                  <input
                    type="text"
                    value={logo}
                    onChange={(e) => setLogo(e.target.value)}
                    placeholder="/images/digic-brands/brand-1.jpg"
                    className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Official Website (optional)
                </label>
                <input
                  type="url"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https://example.com"
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-[13px] text-black">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 accent-[#F03333]"
                />
                <span>Active brand on storefront</span>
              </label>

              <div className="flex justify-end gap-2.5 border-t border-[#f0f0f0] pt-4">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-[40px] cursor-pointer rounded-[4px] border border-[#e4e4e4] px-4 text-[12px] font-medium text-[#636363] hover:border-black hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[40px] cursor-pointer rounded-[4px] bg-black px-5 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
                >
                  {editingId ? "Save Brand" : "Create Brand"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
