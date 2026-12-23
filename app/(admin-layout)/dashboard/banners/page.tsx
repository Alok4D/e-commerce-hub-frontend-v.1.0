"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  Pencil,
  Plus,
  Trash2,
} from "lucide-react";
import {
  useCreateBannerMutation,
  useDeleteBannerMutation,
  useGetStorefrontAdminQuery,
  useUpdateBannerMutation,
  useUpdateStorefrontSettingsMutation,
  type BackendBanner,
  type HeroVariantOption,
  type ProductCardVariantOption,
} from "@/lib/feature/catalog/catalogApi";
import { useAppSelector } from "@/lib/hooks/redux";
import AdminPageHeader from "../_components/AdminPageHeader";
import BannerFormModal from "./_components/BannerFormModal";

const VARIANT_CARDS: Array<{
  id: HeroVariantOption;
  title: string;
  badge: string;
  description: string;
  previewImage: string;
}> = [
  {
    id: "home10",
    title: "Variant 1 — Classic Mosaic Slider (Home 10)",
    badge: "Top Hero Only",
    description:
      "Full-width multi-tile Revolution Slider featuring bold Sale / Hot / Best animated overlays.",
    previewImage: "/images/hero/slider10-1.jpg",
  },
  {
    id: "home6",
    title: "Variant 2 — VR & Wireless Showcase (Home 6)",
    badge: "Top Hero Only",
    description:
      "Modern bright geometric hero slider featuring backward character animations for VR Glasses & Earphones.",
    previewImage: "/images/home6-showcase/slider6-2.jpg",
  },
  {
    id: "home2",
    title: "Variant 3 — PlayStation VR & Apple Showcase (Home 2)",
    badge: "Top Hero Only",
    description:
      "Full-width Digic Home 2 Revolution Slider with masked horizontal text wipes, skewed CTA entrance & pill bullets.",
    previewImage: "/images/home2-hero/slider2-1.jpg",
  },
  {
    id: "both",
    title: "Both Variants (Home 10 Top + Home 6 Showcase)",
    badge: "Dual Showcase",
    description:
      "Keep Variant 1 at the top hero position while showcasing Variant 2 cleanly above the footer.",
    previewImage: "/images/home6-showcase/slider6-1.jpg",
  },
];

const PRODUCT_CARD_VARIANTS: Array<{
  id: ProductCardVariantOption;
  title: string;
  badge: string;
  description: string;
}> = [
  {
    id: "digic",
    title: "Variant 1 — Digic Classic Card",
    badge: "Original Style",
    description:
      "White card with hover image swap, bottom slide-up action bar with tooltips, Verified Seller & MOQ badges.",
  },
  {
    id: "elehaus",
    title: "Variant 2 — Elehaus Modern Card",
    badge: "Elehaus Style",
    description:
      "Light #f0f2f5 card, top-left NEW/Sale pill, top-right staggered vertical circular icons, image zoom & centered Work Sans typography.",
  },
];

type FilterTab = "all" | "variant1" | "variant2" | "variant3" | "promo";

const FILTER_TABS: Array<{ key: FilterTab; label: string }> = [
  { key: "all", label: "All Banners" },
  { key: "variant1", label: "Variant 1 (Home 10)" },
  { key: "variant2", label: "Variant 2 (Home 6)" },
  { key: "variant3", label: "Variant 3 (Home 2)" },
  { key: "promo", label: "Promo & Category Banners" },
];

const SLOT_BADGE_MAP: Record<string, string> = {
  hero: "Variant 1 Hero",
  "home6-hero": "Variant 2 Hero",
  "home2-hero": "Variant 3 Hero",
  dual: "Dual Banner",
  "super-value": "Super Value",
  showcase: "Side Showcase",
  qled: "TV QLED Banner",
  "home6-spotlight": "Home 6 Spotlight",
  "home6-bento": "Home 6 Bento",
};

export default function BannersAdminPage() {
  const { isAuthenticated, user } = useAppSelector((s) => s.auth);
  const isAdminAuth = isAuthenticated && user?.role === "admin";

  const { data: adminRes, isLoading } = useGetStorefrontAdminQuery(undefined, {
    skip: !isAdminAuth,
  });
  const [updateSettings, { isLoading: updatingVariant }] =
    useUpdateStorefrontSettingsMutation();
  const [createBanner] = useCreateBannerMutation();
  const [updateBanner] = useUpdateBannerMutation();
  const [deleteBanner] = useDeleteBannerMutation();

  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [editingBanner, setEditingBanner] = useState<BackendBanner | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const activeVariant: HeroVariantOption =
    adminRes?.data?.settings?.heroVariant ?? "home2";
  const activeCardVariant: ProductCardVariantOption =
    adminRes?.data?.settings?.productCardVariant ?? "elehaus";
  const banners = useMemo(() => {
    const raw = adminRes?.data?.banners || [];
    // Hide unused bento slots unless specifically edited, focusing on user-facing hero & promos
    return raw.filter(
      (b) => b.slot !== "home6-spotlight" && b.slot !== "home6-bento"
    );
  }, [adminRes]);

  const filteredBanners = useMemo(() => {
    if (filterTab === "variant1") {
      return banners.filter((b) => b.slot === "hero");
    }
    if (filterTab === "variant2") {
      return banners.filter((b) => b.slot === "home6-hero");
    }
    if (filterTab === "variant3") {
      return banners.filter((b) => b.slot === "home2-hero");
    }
    if (filterTab === "promo") {
      return banners.filter(
        (b) =>
          b.slot === "dual" ||
          b.slot === "super-value" ||
          b.slot === "showcase" ||
          b.slot === "qled"
      );
    }
    return banners;
  }, [banners, filterTab]);

  const notify = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleSelectVariant = async (variant: HeroVariantOption) => {
    if (variant === activeVariant || updatingVariant) return;
    await updateSettings({ heroVariant: variant }).unwrap();
    notify(`Storefront banner variant switched to "${variant.toUpperCase()}".`);
  };

  const handleSelectCardVariant = async (cardVariant: ProductCardVariantOption) => {
    if (cardVariant === activeCardVariant || updatingVariant) return;
    await updateSettings({ productCardVariant: cardVariant }).unwrap();
    notify(
      `Product card design switched to "${
        cardVariant === "elehaus" ? "Elehaus Modern" : "Digic Classic"
      }".`
    );
  };

  const handleToggleActive = async (banner: BackendBanner) => {
    await updateBanner({
      id: banner._id,
      body: { isActive: !(banner.isActive ?? true) },
    }).unwrap();
    notify(`Banner "${banner.title}" visibility updated.`);
  };

  const handleSaveBanner = async (payload: Partial<BackendBanner>) => {
    if (editingBanner) {
      await updateBanner({ id: editingBanner._id, body: payload }).unwrap();
      notify(`Updated banner "${payload.title}".`);
    } else {
      await createBanner(payload).unwrap();
      notify(`Created banner "${payload.title}".`);
    }
  };

  const handleDeleteBanner = async (banner: BackendBanner) => {
    if (!window.confirm(`Delete banner "${banner.title}"?`)) return;
    await deleteBanner(banner._id).unwrap();
    notify(`Deleted banner "${banner.title}".`);
  };

  return (
    <div className="mx-auto max-w-full space-y-6">
      <AdminPageHeader
        title="Banners & Hero Variants"
        subtitle="Switch between Variant 1 (Home 10), Variant 2 (Home 6), and Variant 3 (Home 2) hero styles and customize banner images & text."
        actionButton={
          <button
            type="button"
            onClick={() => {
              setEditingBanner(null);
              setModalOpen(true);
            }}
            className="inline-flex h-[40px] cursor-pointer items-center gap-2 rounded-[4px] bg-black px-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Banner</span>
          </button>
        }
      />

      {feedback && (
        <div className="flex items-center gap-2 rounded-[4px] border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-[13px] text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* Hero Banner Variant Switcher */}
      <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#ebebeb] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#F03333]" />
            <h2 className="text-[15px] font-semibold text-black">
              Active Homepage Hero Variant
            </h2>
          </div>
          <span className="rounded-[4px] bg-[#fafafa] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#555555]">
            Current: {activeVariant}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {VARIANT_CARDS.map((card) => {
            const selected = activeVariant === card.id;
            return (
              <div
                key={card.id}
                onClick={() => handleSelectVariant(card.id)}
                className={`group cursor-pointer overflow-hidden rounded-[6px] border transition-all ${
                  selected
                    ? "border-[#F03333] ring-1 ring-[#F03333]"
                    : "border-[#e4e4e4] hover:border-black"
                }`}
              >
                <div className="relative h-32 w-full overflow-hidden bg-[#f5f5f5]">
                  <img
                    src={card.previewImage}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-[3px] bg-black/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {card.badge}
                  </span>
                  {selected && (
                    <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-[3px] bg-[#F03333] px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Active
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-[14px] font-semibold text-black">
                    {card.title}
                  </h3>
                  <p className="mt-1 text-[12px] leading-[1.5] text-[#636363]">
                    {card.description}
                  </p>
                  <button
                    type="button"
                    disabled={selected || updatingVariant}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectVariant(card.id);
                    }}
                    className={`mt-3 w-full cursor-pointer rounded-[4px] py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                      selected
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-black text-white hover:bg-[#F03333]"
                    }`}
                  >
                    {selected ? "Active on Homepage" : "Set as Active Variant"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Card Design Variant Switcher */}
      <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
        <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#ebebeb] pb-3">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#F03333]" />
            <h2 className="text-[15px] font-semibold text-black">
              Active Product Card Variant
            </h2>
          </div>
          <span className="rounded-[4px] bg-[#fafafa] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#555555]">
            Current: {activeCardVariant}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {PRODUCT_CARD_VARIANTS.map((card) => {
            const selected = activeCardVariant === card.id;
            return (
              <div
                key={card.id}
                onClick={() => handleSelectCardVariant(card.id)}
                className={`cursor-pointer rounded-[6px] border p-4 transition-all ${
                  selected
                    ? "border-[#F03333] bg-[#fffafa] ring-1 ring-[#F03333]"
                    : "border-[#e4e4e4] bg-white hover:border-black"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-[3px] bg-black px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                    {card.badge}
                  </span>
                  {selected && (
                    <span className="inline-flex items-center gap-1 rounded-[3px] bg-[#F03333] px-2 py-0.5 text-[10px] font-semibold uppercase text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Active
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-[14px] font-semibold text-black">
                  {card.title}
                </h3>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#636363]">
                  {card.description}
                </p>
                <button
                  type="button"
                  disabled={selected || updatingVariant}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectCardVariant(card.id);
                  }}
                  className={`mt-3 w-full cursor-pointer rounded-[4px] py-2 text-[11px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                    selected
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-black text-white hover:bg-[#F03333]"
                  }`}
                >
                  {selected ? "Active Storefront Card" : "Set as Active Card"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Filter Tabs & Banners Grid */}
      <div className="rounded-[6px] border border-[#ebebeb] bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#ebebeb] pb-4">
          <div className="flex flex-wrap gap-2">
            {FILTER_TABS.map((tab) => {
              const active = filterTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilterTab(tab.key)}
                  className={`cursor-pointer rounded-[4px] px-3.5 py-2 text-[12px] font-medium transition-colors ${
                    active
                      ? "bg-black text-white"
                      : "border border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="text-[12px] text-[#888888]">
            {filteredBanners.length} banner(s)
          </span>
        </div>

        {isLoading ? (
          <div className="grid animate-pulse grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-64 rounded-[6px] border border-[#ebebeb] bg-[#f7f7f7]"
              />
            ))}
          </div>
        ) : filteredBanners.length === 0 ? (
          <div className="py-12 text-center text-[13px] text-[#888888]">
            No banners found in this filter. Click &quot;Add Banner&quot; to create one.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredBanners.map((banner) => {
              const active = banner.isActive ?? true;
              return (
                <div
                  key={banner._id}
                  className={`flex flex-col overflow-hidden rounded-[6px] border bg-white ${
                    active ? "border-[#e4e4e4]" : "border-[#ebebeb] opacity-70"
                  }`}
                >
                  <div className="relative h-40 w-full bg-[#f5f5f5]">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-2.5 top-2.5 rounded-[3px] bg-black/80 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {SLOT_BADGE_MAP[banner.slot] || banner.slot}
                    </span>
                    <span className="absolute right-2.5 top-2.5 rounded-[3px] bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-black shadow-sm">
                      Order: {banner.sortOrder}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    {banner.accentWord && (
                      <div className="mb-1 flex items-center gap-1.5">
                        {banner.accentColor && (
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full border border-black/15"
                            style={{ backgroundColor: banner.accentColor }}
                          />
                        )}
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F03333]">
                          {banner.accentWord}
                        </span>
                      </div>
                    )}

                    <h3 className="text-[15px] font-semibold text-black">
                      {banner.title}
                    </h3>
                    {banner.subtitle && (
                      <p className="mt-1 line-clamp-2 text-[12px] text-[#636363]">
                        {banner.subtitle}
                      </p>
                    )}

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#f0f0f0] pt-3 text-[12px]">
                      <button
                        type="button"
                        onClick={() => handleToggleActive(banner)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-[3px] px-2 py-1 text-[11px] font-semibold ${
                          active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-gray-100 text-[#636363]"
                        }`}
                      >
                        {active ? (
                          <>
                            <Eye className="h-3.5 w-3.5" />
                            <span>Visible</span>
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" />
                            <span>Hidden</span>
                          </>
                        )}
                      </button>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingBanner(banner);
                            setModalOpen(true);
                          }}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-black hover:border-black"
                          aria-label={`Edit ${banner.title}`}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteBanner(banner)}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#e4e4e4] text-[#F03333] hover:border-[#F03333] hover:bg-red-50"
                          aria-label={`Delete ${banner.title}`}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {modalOpen && (
        <BannerFormModal
          initialBanner={editingBanner}
          defaultSlot={
            filterTab === "variant2"
              ? "home6-hero"
              : filterTab === "variant3"
                ? "home2-hero"
                : "hero"
          }
          onClose={() => {
            setModalOpen(false);
            setEditingBanner(null);
          }}
          onSave={handleSaveBanner}
        />
      )}
    </div>
  );
}
