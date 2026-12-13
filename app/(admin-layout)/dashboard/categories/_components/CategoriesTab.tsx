"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Star, X, FolderTree } from "lucide-react";
import type { AdminCategory, AdminProduct } from "../../_lib/adminTypes";
import StatusBadge from "../../_components/StatusBadge";

interface CategoriesTabProps {
  categories: AdminCategory[];
  products: AdminProduct[];
  onSaveCategory: (category: AdminCategory, isEdit: boolean) => void;
  onDeleteCategory: (id: string) => void;
  onToggleFeatured: (id: string) => void;
}

const slugify = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export default function CategoriesTab({
  categories,
  products,
  onSaveCategory,
  onDeleteCategory,
  onToggleFeatured,
}: CategoriesTabProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [image, setImage] = useState("/images/shop/cat-accessories.jpg");
  const [featured, setFeatured] = useState(false);
  const [subcategories, setSubcategories] = useState<string[]>([]);
  const [subInput, setSubInput] = useState("");
  const [error, setError] = useState("");

  const openAdd = () => {
    setEditingId(null);
    setName("");
    setSlug("");
    setImage("/images/shop/cat-accessories.jpg");
    setFeatured(false);
    setSubcategories([]);
    setSubInput("");
    setError("");
    setModalOpen(true);
  };

  const openEdit = (cat: AdminCategory) => {
    setEditingId(cat.id);
    setName(cat.name);
    setSlug(cat.slug);
    setImage(cat.image);
    setFeatured(cat.featured);
    setSubcategories([...cat.subcategories]);
    setSubInput("");
    setError("");
    setModalOpen(true);
  };

  const handleAddSub = () => {
    const trimmed = subInput.trim();
    if (!trimmed) return;
    if (!subcategories.includes(trimmed)) {
      setSubcategories((prev) => [...prev, trimmed]);
    }
    setSubInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Category name is required.");
      return;
    }
    const finalSlug = slug.trim() || slugify(name);
    const payload: AdminCategory = {
      id: editingId ?? `cat-${finalSlug}-${Date.now()}`,
      name: name.trim(),
      slug: finalSlug,
      image: image.trim() || "/images/shop/cat-accessories.jpg",
      subcategories,
      featured,
    };
    onSaveCategory(payload, Boolean(editingId));
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-[13px] text-[#636363]">
          <FolderTree className="h-4 w-4 text-[#F03333]" />
          <span>
            <strong className="text-black">{categories.length}</strong>{" "}
            parent categories &middot; products can link to multiple categories
          </span>
        </div>

        <button
          type="button"
          onClick={openAdd}
          className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="overflow-x-auto rounded-[6px] border border-[#ebebeb] bg-white">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#ebebeb] bg-[#fafafa] text-[11.5px] font-semibold uppercase tracking-[0.04em] text-[#767676]">
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Subcategories</th>
              <th className="px-4 py-3">Products</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f2f2f2] text-[13.5px]">
            {categories.map((cat) => {
              const linkedCount = products.filter((p) =>
                p.categoryIds.includes(cat.id)
              ).length;

              return (
                <tr key={cat.id} className="hover:bg-[#fafafa]">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-11 w-11 shrink-0 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-cover"
                      />
                      <div>
                        <p className="font-semibold text-black">{cat.name}</p>
                        <p className="text-[11.5px] text-[#767676]">
                          /{cat.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    {cat.subcategories.length === 0 ? (
                      <span className="text-[12px] text-[#999999]">
                        None assigned
                      </span>
                    ) : (
                      <div className="flex max-w-[300px] flex-wrap gap-1.5">
                        {cat.subcategories.map((sub) => (
                          <span
                            key={sub}
                            className="rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2 py-0.5 text-[11px] font-medium text-[#555555]"
                          >
                            {sub}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-3.5">
                    <StatusBadge
                      label={`${linkedCount} products`}
                      tone={linkedCount > 0 ? "dark" : "neutral"}
                    />
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => onToggleFeatured(cat.id)}
                      className={`inline-flex cursor-pointer items-center gap-1 rounded-[4px] border px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.04em] transition-colors ${
                        cat.featured
                          ? "border-[#F03333]/30 bg-[#F03333]/10 text-[#F03333]"
                          : "border-[#e4e4e4] bg-[#fafafa] text-[#767676] hover:text-black"
                      }`}
                    >
                      <Star className="h-3 w-3" />
                      <span>{cat.featured ? "Featured" : "Standard"}</span>
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(cat)}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] transition-colors hover:border-black hover:text-black"
                        aria-label={`Edit ${cat.name}`}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (
                            window.confirm(
                              `Delete category "${cat.name}"? Products will keep other categories.`
                            )
                          ) {
                            onDeleteCategory(cat.id);
                          }
                        }}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#636363] transition-colors hover:border-[#F03333] hover:text-[#F03333]"
                        aria-label={`Delete ${cat.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Category Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-lg rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#f0f0f0] pb-4">
              <h3 className="text-[17px] font-semibold text-black">
                {editingId ? "Edit Category" : "Add New Category"}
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

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setName(val);
                      if (!editingId) setSlug(slugify(val));
                    }}
                    placeholder="e.g. Smart Home"
                    className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                    URL Slug
                  </label>
                  <input
                    type="text"
                    value={slug}
                    onChange={(e) => setSlug(slugify(e.target.value))}
                    placeholder="smart-home"
                    className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Thumbnail Image Path / URL
                </label>
                <div className="flex items-center gap-3">
                  <img
                    src={image || "/images/shop/cat-accessories.jpg"}
                    alt="Preview"
                    className="h-11 w-11 shrink-0 rounded-[4px] border border-[#ebebeb] bg-[#fafafa] object-cover"
                  />
                  <input
                    type="text"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    placeholder="/images/shop/cat-accessories.jpg"
                    className="h-[42px] w-full rounded-[4px] border border-[#e4e4e4] px-3 text-[13.5px] text-black focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[12px] font-medium uppercase tracking-[0.04em] text-black">
                  Subcategories
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={subInput}
                    onChange={(e) => setSubInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSub();
                      }
                    }}
                    placeholder="Type subcategory and press Add"
                    className="h-[40px] flex-1 rounded-[4px] border border-[#e4e4e4] px-3 text-[13px] text-black focus:border-black focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddSub}
                    className="h-[40px] cursor-pointer rounded-[4px] border border-black bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.04em] text-black transition-colors hover:bg-black hover:text-white"
                  >
                    Add
                  </button>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {subcategories.map((sub) => (
                    <span
                      key={sub}
                      className="inline-flex items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] px-2.5 py-1 text-[12px] text-black"
                    >
                      {sub}
                      <button
                        type="button"
                        onClick={() =>
                          setSubcategories((prev) =>
                            prev.filter((item) => item !== sub)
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

              <label className="flex cursor-pointer items-center gap-2.5 pt-1 text-[13px] text-black">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  className="h-4 w-4 accent-[#F03333]"
                />
                <span>Feature this category on storefront carousels</span>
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
                  {editingId ? "Save Changes" : "Create Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
