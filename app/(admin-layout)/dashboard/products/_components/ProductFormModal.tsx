"use client";

import React, { useMemo, useState } from "react";
import { X, Check, Flame, Plus } from "lucide-react";
import type {
  AdminBrand,
  AdminCategory,
  AdminProduct,
  HomePlacementKey,
} from "../../_lib/adminTypes";
import {
  HOME_PLACEMENT_OPTIONS,
  PRESET_COLORS,
} from "../../_lib/adminSeedData";

interface ProductFormModalProps {
  initialProduct: AdminProduct | null;
  categories: AdminCategory[];
  brands: AdminBrand[];
  onClose: () => void;
  onSave: (product: AdminProduct, isEdit: boolean) => void;
}

const slugify = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function ProductFormModal({
  initialProduct,
  categories,
  brands,
  onClose,
  onSave,
}: ProductFormModalProps) {
  const isEdit = Boolean(initialProduct);

  const [sku, setSku] = useState(
    initialProduct?.sku ?? `ELC-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [title, setTitle] = useState(initialProduct?.title ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [categoryIds, setCategoryIds] = useState<string[]>(
    initialProduct?.categoryIds ??
      (categories[0] ? [categories[0].id] : [])
  );
  const [subcategoryNames, setSubcategoryNames] = useState<string[]>(
    initialProduct?.subcategoryNames ?? []
  );
  const [brandId, setBrandId] = useState(
    initialProduct?.brandId ?? brands[0]?.id ?? ""
  );
  const [regularPrice, setRegularPrice] = useState<string>(
    initialProduct ? String(initialProduct.regularPrice) : "199"
  );
  const [salePrice, setSalePrice] = useState<string>(
    initialProduct?.salePrice ? String(initialProduct.salePrice) : ""
  );
  const [stock, setStock] = useState<string>(
    initialProduct ? String(initialProduct.stock) : "15"
  );
  const [isHot, setIsHot] = useState(initialProduct?.isHot ?? false);
  const [status, setStatus] = useState<"published" | "draft">(
    initialProduct?.status ?? "published"
  );
  const [frontImage, setFrontImage] = useState(
    initialProduct?.frontImage ?? "/images/digic-deals/watch-1.jpg"
  );
  const [backImage, setBackImage] = useState(
    initialProduct?.backImage ?? "/images/digic-deals/watch-2.jpg"
  );
  const [colors, setColors] = useState<string[]>(
    initialProduct?.colors ?? ["#111111"]
  );
  const [storageOptions, setStorageOptions] = useState<string[]>(
    initialProduct?.storageOptions ?? []
  );
  const [storageInput, setStorageInput] = useState("");
  const [specsText, setSpecsText] = useState(
    initialProduct?.specs.join("\n") ??
      "1-Year Official Warranty\nFast USB-C Charging Support"
  );
  const [homeSections, setHomeSections] = useState<HomePlacementKey[]>(
    initialProduct?.homeSections ?? ["latest"]
  );
  const [error, setError] = useState("");

  // Available subcategories derived dynamically from ALL selected categories
  const availableSubcategories = useMemo(() => {
    const set = new Set<string>();
    categories
      .filter((cat) => categoryIds.includes(cat.id))
      .forEach((cat) => {
        cat.subcategories.forEach((s) => set.add(s));
      });
    return Array.from(set);
  }, [categories, categoryIds]);

  const parsedRegular = Number(regularPrice) || 0;
  const parsedSale = salePrice ? Number(salePrice) : 0;
  const discountPct =
    parsedRegular > 0 && parsedSale > 0 && parsedSale < parsedRegular
      ? Math.round(((parsedRegular - parsedSale) / parsedRegular) * 100)
      : 0;

  const toggleCategory = (catId: string) => {
    setCategoryIds((prev) =>
      prev.includes(catId)
        ? prev.filter((id) => id !== catId)
        : [...prev, catId]
    );
  };

  const toggleSubcategory = (sub: string) => {
    setSubcategoryNames((prev) =>
      prev.includes(sub) ? prev.filter((s) => s !== sub) : [...prev, sub]
    );
  };

  const toggleColor = (hex: string) => {
    setColors((prev) =>
      prev.includes(hex) ? prev.filter((c) => c !== hex) : [...prev, hex]
    );
  };

  const togglePlacement = (key: HomePlacementKey) => {
    setHomeSections((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const addStorageOption = () => {
    const val = storageInput.trim();
    if (!val) return;
    if (!storageOptions.includes(val)) {
      setStorageOptions((prev) => [...prev, val]);
    }
    setStorageInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Product title is required.");
      return;
    }
    if (categoryIds.length === 0) {
      setError("Select at least 1 category for this product.");
      return;
    }
    if (!brandId) {
      setError("Please select a brand.");
      return;
    }
    if (parsedRegular <= 0) {
      setError("Regular price must be greater than 0.");
      return;
    }
    if (parsedSale > 0 && parsedSale >= parsedRegular) {
      setError("Sale price must be less than regular price.");
      return;
    }

    const payload: AdminProduct = {
      id: initialProduct?.id ?? `prod-${Date.now()}`,
      sku: sku.trim() || `ELC-${Date.now().toString().slice(-4)}`,
      title: title.trim(),
      slug: slug.trim() || slugify(title),
      categoryIds,
      subcategoryNames,
      brandId,
      regularPrice: parsedRegular,
      salePrice: parsedSale > 0 ? parsedSale : undefined,
      stock: Math.max(0, Number(stock) || 0),
      isHot,
      frontImage: frontImage.trim() || "/images/digic-deals/watch-1.jpg",
      backImage:
        backImage.trim() ||
        frontImage.trim() ||
        "/images/digic-deals/watch-2.jpg",
      colors,
      storageOptions,
      specs: specsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      homeSections,
      rating: initialProduct?.rating ?? 5,
      reviewsCount: initialProduct?.reviewsCount ?? 0,
      status,
      createdAt:
        initialProduct?.createdAt ?? new Date().toISOString().slice(0, 10),
    };

    onSave(payload, isEdit);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4">
      <div className="flex max-h-[92vh] w-full max-w-4xl flex-col rounded-[6px] border border-[#ebebeb] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ebebeb] px-6 py-4">
          <div>
            <h2 className="text-[18px] font-semibold text-black">
              {isEdit ? "Edit Product" : "Add Multi-Category Product"}
            </h2>
            <p className="text-[12px] text-[#636363]">
              Assign multiple categories, variants, hover imagery &amp; home
              carousel placements
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] p-1.5 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 space-y-6 overflow-y-auto px-6 py-5"
        >
          {error && (
            <div className="rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 px-4 py-2.5 text-[13px] font-medium text-[#F03333]">
              {error}
            </div>
          )}

          {/* Basic Info */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Product Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!isEdit) setSlug(slugify(e.target.value));
                }}
                placeholder="e.g. Sony WH-1000XM5 Wireless Headphones"
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                SKU
              </label>
              <input
                type="text"
                value={sku}
                onChange={(e) => setSku(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Brand *
              </label>
              <select
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Multi-Category Selector Section */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-[13px] font-semibold uppercase tracking-[0.04em] text-black">
                  Multi-Category Assignment * ({categoryIds.length} selected)
                </h3>
                <p className="text-[12px] text-[#636363]">
                  Select one or more categories where this product can be
                  discovered and sold
                </p>
              </div>
              {categoryIds.length > 1 && (
                <span className="rounded-[4px] bg-[#F03333] px-2.5 py-0.5 text-[11px] font-semibold uppercase text-white">
                  Multi-Category Active
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-5">
              {categories.map((cat) => {
                const selected = categoryIds.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => toggleCategory(cat.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-[4px] border px-3 py-2 text-left text-[12.5px] font-medium transition-colors ${
                      selected
                        ? "border-black bg-black text-white"
                        : "border-[#e4e4e4] bg-white text-[#555555] hover:border-black hover:text-black"
                    }`}
                  >
                    <span className="truncate">{cat.name}</span>
                    {selected && (
                      <Check className="ml-1.5 h-3.5 w-3.5 shrink-0 text-[#F03333]" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Dynamic Subcategory Chips from Selected Categories */}
            {availableSubcategories.length > 0 && (
              <div className="mt-4 border-t border-[#e9e9e9] pt-3">
                <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#636363]">
                  Subcategory Tags (from selected categories)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {availableSubcategories.map((sub) => {
                    const active = subcategoryNames.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleSubcategory(sub)}
                        className={`cursor-pointer rounded-[4px] border px-2.5 py-1 text-[11.5px] font-medium transition-colors ${
                          active
                            ? "border-[#F03333] bg-[#F03333]/10 text-[#F03333]"
                            : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
                        }`}
                      >
                        {active ? `✓ ${sub}` : `+ ${sub}`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Pricing, Stock & Flags */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Regular Price ($) *
              </label>
              <input
                type="number"
                step="0.01"
                min="0"
                value={regularPrice}
                onChange={(e) => setRegularPrice(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Sale Price ($)
              </label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={salePrice}
                  onChange={(e) => setSalePrice(e.target.value)}
                  placeholder="Optional"
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                />
                {discountPct > 0 && (
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 rounded-[3px] bg-[#F03333] px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    -{discountPct}%
                  </span>
                )}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Stock Qty
              </label>
              <input
                type="number"
                min="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Status
              </label>
              <select
                value={status}
                onChange={(e) =>
                  setStatus(e.target.value as "published" | "draft")
                }
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => setIsHot((prev) => !prev)}
                className={`flex h-[42px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border text-[12px] font-semibold uppercase tracking-[0.04em] transition-colors ${
                  isHot
                    ? "border-[#F03333] bg-[#F03333] text-white"
                    : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
                }`}
              >
                <Flame className="h-3.5 w-3.5" />
                <span>{isHot ? "Hot Badge On" : "Mark Hot"}</span>
              </button>
            </div>
          </div>

          {/* Dual Images + Hover Preview */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="space-y-3 md:col-span-2">
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Front Image URL / Path
                </label>
                <input
                  type="text"
                  value={frontImage}
                  onChange={(e) => setFrontImage(e.target.value)}
                  className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Hover Back Image URL / Path
                </label>
                <input
                  type="text"
                  value={backImage}
                  onChange={(e) => setBackImage(e.target.value)}
                  className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 rounded-[6px] border border-[#ebebeb] bg-[#fafafa] p-3">
              <div className="text-center">
                <img
                  src={frontImage || "/images/digic-deals/watch-1.jpg"}
                  alt="Front"
                  className="h-20 w-20 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                />
                <span className="mt-1 block text-[10.5px] text-[#767676]">
                  Front
                </span>
              </div>
              <div className="text-center">
                <img
                  src={backImage || frontImage || "/images/digic-deals/watch-2.jpg"}
                  alt="Hover"
                  className="h-20 w-20 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
                />
                <span className="mt-1 block text-[10.5px] text-[#767676]">
                  Hover
                </span>
              </div>
            </div>
          </div>

          {/* Colors, Storage & Home Placements */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Color Swatches
              </label>
              <div className="flex flex-wrap gap-2">
                {PRESET_COLORS.map((color) => {
                  const selected = colors.includes(color.hex);
                  return (
                    <button
                      key={color.hex}
                      type="button"
                      onClick={() => toggleColor(color.hex)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-[12px] ${
                        selected
                          ? "border-black bg-black text-white"
                          : "border-[#e4e4e4] bg-white text-[#636363]"
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-white/40"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>

              <label className="mb-1.5 mt-4 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Storage / Size Variants
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={storageInput}
                  onChange={(e) => setStorageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addStorageOption();
                    }
                  }}
                  placeholder="e.g. 256 GB"
                  className="h-[38px] flex-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[12.5px] text-black focus:border-black focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addStorageOption}
                  className="inline-flex h-[38px] cursor-pointer items-center gap-1 rounded-[4px] border border-black px-3 text-[11.5px] font-semibold uppercase text-black hover:bg-black hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {storageOptions.map((opt) => (
                  <span
                    key={opt}
                    className="inline-flex items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2 py-0.5 text-[11.5px] text-black"
                  >
                    {opt}
                    <button
                      type="button"
                      onClick={() =>
                        setStorageOptions((prev) =>
                          prev.filter((o) => o !== opt)
                        )
                      }
                      className="cursor-pointer text-[#888888] hover:text-[#F03333]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Homepage Section Placements
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {HOME_PLACEMENT_OPTIONS.map((opt) => {
                  const active = homeSections.includes(opt.key);
                  return (
                    <label
                      key={opt.key}
                      className={`flex cursor-pointer items-center gap-2 rounded-[4px] border px-3 py-2 text-[12px] ${
                        active
                          ? "border-[#F03333]/40 bg-[#F03333]/5 font-medium text-black"
                          : "border-[#e4e4e4] bg-white text-[#636363]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() => togglePlacement(opt.key)}
                        className="h-3.5 w-3.5 accent-[#F03333]"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Technical Specs */}
          <div>
            <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
              Key Technical Specs (One per line)
            </label>
            <textarea
              rows={3}
              value={specsText}
              onChange={(e) => setSpecsText(e.target.value)}
              className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-2.5 border-t border-[#ebebeb] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-[42px] cursor-pointer rounded-[4px] border border-[#e4e4e4] px-5 text-[12.5px] font-medium text-[#636363] hover:border-black hover:text-black"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-[42px] cursor-pointer rounded-[4px] bg-black px-6 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
            >
              {isEdit ? "Update Product" : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
