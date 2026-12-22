"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Flame, Plus, X, Save, Share2 } from "lucide-react";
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
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import ImageUploadField from "../../_components/ImageUploadField";
import FacebookPostComposer, {
  type FbLanguageOption,
} from "./FacebookPostComposer";

export interface ProductFbPublishOptions {
  publishToFacebook: boolean;
  caption: string;
  language: FbLanguageOption;
}

interface ProductEditorFormProps {
  initialProduct: AdminProduct | null;
  categories: AdminCategory[];
  brands: AdminBrand[];
  mode?: "admin" | "vendor";
  backHref?: string;
  onSave: (
    product: AdminProduct,
    isEdit: boolean,
    fbOptions?: ProductFbPublishOptions
  ) => void | Promise<void>;
}

const slugify = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function ProductEditorForm({
  initialProduct,
  categories,
  brands,
  mode = "admin",
  backHref = "/dashboard/products",
  onSave,
}: ProductEditorFormProps) {
  const isEdit = Boolean(initialProduct);
  const isVendor = mode === "vendor";

  const [sku, setSku] = useState(
    initialProduct?.sku ?? `ELC-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [title, setTitle] = useState(initialProduct?.title ?? "");
  const [slug, setSlug] = useState(initialProduct?.slug ?? "");
  const [categoryId, setCategoryId] = useState<string>(
    initialProduct?.categoryIds?.[0] || categories[0]?.id || ""
  );
  const [subcategory, setSubcategory] = useState<string>(
    initialProduct?.subcategoryNames?.[0] || ""
  );
  const [brandId, setBrandId] = useState(
    initialProduct?.brandId || brands[0]?.id || ""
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
  const [status, setStatus] = useState<AdminProduct["status"]>(
    isVendor
      ? initialProduct?.status === "draft"
        ? "draft"
        : "pending_approval"
      : initialProduct?.status ?? "published"
  );
  const [frontImage, setFrontImage] = useState(
    initialProduct?.frontImage ?? "/images/digic-deals/p1-front.jpg"
  );
  const [backImage, setBackImage] = useState(
    initialProduct?.backImage ?? "/images/digic-deals/p1-back.jpg"
  );
  const [description, setDescription] = useState(
    initialProduct?.description ??
      "Engineered for crisp everyday performance, reliable connectivity, and long-lasting durability."
  );
  const [warranty, setWarranty] = useState(
    initialProduct?.warranty ?? "1 Year Official"
  );
  const [moq, setMoq] = useState(
    initialProduct?.moq ? String(initialProduct.moq) : "1"
  );
  const [sellerName, setSellerName] = useState(
    initialProduct?.sellerName ?? "Electro Official Store"
  );
  const [verifiedSeller, setVerifiedSeller] = useState(
    initialProduct?.verifiedSeller ?? true
  );
  const [tagsText, setTagsText] = useState(
    initialProduct?.tags?.join(", ") ?? "Hot, Official, Verified"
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
  const [publishToFacebook, setPublishToFacebook] = useState(false);
  const [fbLanguage, setFbLanguage] = useState<FbLanguageOption>("banglish");
  const [fbCaption, setFbCaption] = useState(
    initialProduct?.fbLastCaption ?? ""
  );
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const availableSubcategories = useMemo(() => {
    const selectedCat = categories.find((cat) => cat.id === categoryId);
    return selectedCat?.subcategories ?? [];
  }, [categories, categoryId]);

  const parsedRegular = Number(regularPrice) || 0;
  const parsedSale = salePrice ? Number(salePrice) : 0;
  const discountPct =
    parsedRegular > 0 && parsedSale > 0 && parsedSale < parsedRegular
      ? Math.round(((parsedRegular - parsedSale) / parsedRegular) * 100)
      : 0;

  const handleCategoryChange = (nextCatId: string) => {
    setCategoryId(nextCatId);
    const nextCat = categories.find((c) => c.id === nextCatId);
    if (!nextCat?.subcategories.includes(subcategory)) {
      setSubcategory("");
    }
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("Product title is required.");
      return;
    }
    if (!categoryId) {
      setError("Please select a category for this product.");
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
      categoryIds: [categoryId],
      subcategoryNames: subcategory ? [subcategory] : [],
      brandId,
      regularPrice: parsedRegular,
      salePrice: parsedSale > 0 ? parsedSale : undefined,
      stock: Math.max(0, Number(stock) || 0),
      isHot,
      frontImage: frontImage.trim() || "/images/digic-deals/p1-front.jpg",
      backImage:
        backImage.trim() ||
        frontImage.trim() ||
        "/images/digic-deals/p1-back.jpg",
      description: description.trim(),
      warranty,
      moq: Math.max(1, Number(moq) || 1),
      sellerName: sellerName.trim() || "Electro Official Store",
      verifiedSeller,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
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

    setError("");
    setSaving(true);
    try {
      await onSave(payload, isEdit, {
        publishToFacebook,
        caption: fbCaption,
        language: fbLanguage,
      });
    } catch (err) {
      setError(getErrorMessage(err, "Failed to save product."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {isVendor && (
        <div
          className={`rounded-[6px] border px-4 py-3 text-[13px] ${
            initialProduct?.status === "rejected"
              ? "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
              : "border-amber-200 bg-amber-50 text-amber-800"
          }`}
        >
          {initialProduct?.status === "rejected" ? (
            <>
              <strong>Rejected by Admin:</strong>{" "}
              {initialProduct.rejectionReason ||
                "Please update the product details and resubmit for approval."}
            </>
          ) : (
            <>
              <strong>Admin Approval Required:</strong> Submitting or updating a
              product sets its status to <strong>Pending Approval</strong> until
              an administrator approves it for the storefront.
            </>
          )}
        </div>
      )}

      {error && (
        <div className="rounded-[6px] border border-[#F03333]/30 bg-[#F03333]/10 px-4 py-3 text-[13px] font-medium text-[#F03333]">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: General Info, Category, Local Photos & Specs */}
        <div className="space-y-6 lg:col-span-2">
          {/* General Information Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
            <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
              General Information
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(slugify(e.target.value))}
                  placeholder="sony-wh-1000xm5"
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

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Product Description (Shown on Details Tab)
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Product Images Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
            <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
              Product Photos (Upload from Local Device)
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ImageUploadField
                label="Front Product Image *"
                value={frontImage}
                onChange={setFrontImage}
                fallbackImage="/images/digic-deals/p1-front.jpg"
                containPreview
              />
              <ImageUploadField
                label="Hover Back Image"
                value={backImage}
                onChange={setBackImage}
                fallbackImage="/images/digic-deals/p1-back.jpg"
                containPreview
              />
            </div>
          </div>

          {/* Colors, Variants & Technical Specs */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6 space-y-5">
            <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
              Variants &amp; Technical Specifications
            </h2>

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
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-3 py-1.5 text-[12px] ${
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
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Storage / Capacity Options
              </label>
              <div className="flex max-w-md gap-2">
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
                  className="h-[40px] flex-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                />
                <button
                  type="button"
                  onClick={addStorageOption}
                  className="inline-flex h-[40px] cursor-pointer items-center gap-1 rounded-[4px] border border-black px-4 text-[12px] font-semibold uppercase text-black hover:bg-black hover:text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add</span>
                </button>
              </div>
              {storageOptions.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {storageOptions.map((opt) => (
                    <span
                      key={opt}
                      className="inline-flex items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-1 text-[12px] text-black"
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
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Key Technical Specs (One per line)
              </label>
              <textarea
                rows={4}
                value={specsText}
                onChange={(e) => setSpecsText(e.target.value)}
                className="w-full rounded-[4px] border border-[#e4e4e4] p-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Organization, Pricing & Placements */}
        <div className="space-y-6">
          {/* Organization Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6 space-y-4">
            <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
              Organization
            </h2>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Subcategory
              </label>
              <select
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
              >
                <option value="">None / General</option>
                {availableSubcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>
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

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Publish Status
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
          </div>

          {/* Pricing & Inventory Card */}
          <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6 space-y-4">
            <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
              Pricing &amp; Inventory
            </h2>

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
                  <span className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-[3px] bg-[#F03333] px-1.5 py-0.5 text-[10px] font-semibold text-white">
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

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  B2B MOQ (pcs)
                </label>
                <input
                  type="number"
                  min="1"
                  value={moq}
                  onChange={(e) => setMoq(e.target.value)}
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Warranty
                </label>
                <select
                  value={warranty}
                  onChange={(e) => setWarranty(e.target.value)}
                  className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 text-[12.5px] text-black focus:border-black focus:outline-none"
                >
                  <option value="2 Years Official">2 Years Official</option>
                  <option value="1 Year Official">1 Year Official</option>
                  <option value="6 Months Seller">6 Months Seller</option>
                </select>
              </div>
            </div>

            {!isVendor && (
              <>
                <div>
                  <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                    Official Seller Name
                  </label>
                  <input
                    type="text"
                    value={sellerName}
                    onChange={(e) => setSellerName(e.target.value)}
                    className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-[12.5px] text-black">
                  <input
                    type="checkbox"
                    checked={verifiedSeller}
                    onChange={(e) => setVerifiedSeller(e.target.checked)}
                    className="h-4 w-4 accent-[#F03333]"
                  />
                  <span>Show Verified Official Seller Badge</span>
                </label>
              </>
            )}

            <div>
              <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tagsText}
                onChange={(e) => setTagsText(e.target.value)}
                className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
              />
            </div>

            {isVendor && (
              <div>
                <label className="mb-1.5 block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
                  Submission Mode
                </label>
                <select
                  value={status === "draft" ? "draft" : "pending_approval"}
                  onChange={(e) =>
                    setStatus(
                      e.target.value === "draft" ? "draft" : "pending_approval"
                    )
                  }
                  className="h-[40px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[13px] text-black focus:border-black focus:outline-none"
                >
                  <option value="pending_approval">
                    Submit for Admin Approval
                  </option>
                  <option value="draft">Save as Private Draft</option>
                </select>
              </div>
            )}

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
              <span>{isHot ? "Hot Badge On" : "Mark as Hot Product"}</span>
            </button>
          </div>

          {!isVendor && (
            <>
              {/* Facebook Page & Gemini AI Post Card */}
              <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
                <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-3">
                  <div className="flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-[#1877F2]" />
                    <h2 className="text-[15px] font-semibold text-black">
                      Facebook &amp; Gemini AI Post
                    </h2>
                  </div>
                  {initialProduct?.fbPostId && (
                    <span className="rounded bg-blue-50 px-2 py-0.5 text-[10.5px] font-semibold text-[#1877F2]">
                      FB Posted
                    </span>
                  )}
                </div>

                <div className="mt-4 space-y-4">
                  <label className="flex cursor-pointer items-center gap-2.5 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-3 py-2.5 text-[12.5px] font-medium text-black">
                    <input
                      type="checkbox"
                      checked={publishToFacebook}
                      onChange={(e) => setPublishToFacebook(e.target.checked)}
                      className="h-4 w-4 accent-[#1877F2]"
                    />
                    <span>
                      {isEdit
                        ? "Post / Re-post to Facebook Page after saving"
                        : "Auto-publish to Facebook Page after saving"}
                    </span>
                  </label>

                  <FacebookPostComposer
                    compact
                    productInput={{
                      title,
                      regularPrice: parsedRegular,
                      salePrice: parsedSale > 0 ? parsedSale : undefined,
                      categoryName:
                        categories.find((c) => c.id === categoryId)?.name ||
                        "Electronics",
                      brandName:
                        brands.find((b) => b.id === brandId)?.name || "Electro",
                      warranty,
                      moq: Math.max(1, Number(moq) || 1),
                      description,
                      specs: specsText
                        .split("\n")
                        .map((s) => s.trim())
                        .filter(Boolean),
                      tags: tagsText
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                      slug: slug.trim() || slugify(title),
                      frontImage,
                      fbPostUrl: initialProduct?.fbPostUrl,
                    }}
                    language={fbLanguage}
                    onChangeLanguage={setFbLanguage}
                    caption={fbCaption}
                    onChangeCaption={setFbCaption}
                  />
                </div>
              </div>

              {/* Storefront Placements Card */}
              <div className="rounded-[6px] border border-[#ebebeb] bg-white p-6">
                <h2 className="border-b border-[#f0f0f0] pb-3 text-[15px] font-semibold text-black">
                  Homepage Sections
                </h2>
                <div className="mt-4 space-y-2">
                  {HOME_PLACEMENT_OPTIONS.map((opt) => {
                    const active = homeSections.includes(opt.key);
                    return (
                      <label
                        key={opt.key}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-2 text-[12.5px] ${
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
            </>
          )}
        </div>
      </div>

      {/* Bottom Save Bar */}
      <div className="flex flex-wrap items-center justify-end gap-3 rounded-[6px] border border-[#ebebeb] bg-white px-6 py-4">
        <Link
          href={backHref}
          className="inline-flex h-[42px] items-center rounded-[4px] border border-[#e4e4e4] px-5 text-[12.5px] font-medium text-[#636363] transition-colors hover:border-black hover:text-black"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-[42px] cursor-pointer items-center gap-2 rounded-[4px] bg-black px-6 text-[12.5px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          <span>
            {saving
              ? "Saving..."
              : isVendor
                ? status === "draft"
                  ? "Save Draft"
                  : isEdit
                    ? "Update & Resubmit"
                    : "Submit for Approval"
                : isEdit
                  ? "Update Product"
                  : "Publish Product"}
          </span>
        </button>
      </div>
    </form>
  );
}
