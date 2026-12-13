"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Camera, Upload, X, Search, BadgeCheck, Loader2 } from "lucide-react";
import {
  DigicDealProduct,
  digicDealsProducts,
  laptopProducts,
  mobileProducts,
} from "../digic-deals/digicDealsData";
import { useImageSearchProductsMutation } from "@/lib/feature/catalog/catalogApi";

interface ImageSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SAMPLE_QUERIES = [
  {
    label: "Wireless Headphones",
    keyword: "headphone",
    thumb: "/images/digic-deals/p2-front.jpg",
  },
  {
    label: "Smartphone / Mobile",
    keyword: "smartphone",
    thumb: "/images/digic-deals/p4-front.jpg",
  },
  {
    label: "Notebook / Laptop",
    keyword: "notebook",
    thumb: "/images/digic-home7/l2-front.jpg",
  },
  {
    label: "Charger & Backpack",
    keyword: "charger",
    thumb: "/images/digic-deals/p1-front.jpg",
  },
];

const ALL_ITEMS = [...digicDealsProducts, ...laptopProducts, ...mobileProducts];

function inferKeywordFromFilename(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes("phone") || lower.includes("mobile")) return "smartphone";
  if (lower.includes("head") || lower.includes("ear") || lower.includes("audio"))
    return "headphone";
  if (lower.includes("lap") || lower.includes("book") || lower.includes("pc"))
    return "notebook";
  if (lower.includes("charg") || lower.includes("bag")) return "charger";
  if (lower.includes("tv") || lower.includes("roku")) return "4k";
  return "";
}

export default function ImageSearchModal({
  open,
  onClose,
}: ImageSearchModalProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [fileName, setFileName] = useState<string>("");
  const [matchKeyword, setMatchKeyword] = useState<string>("headphone");
  const [apiMatches, setApiMatches] = useState<DigicDealProduct[] | null>(null);
  const [imageSearchApi, { isLoading: isSearching }] =
    useImageSearchProductsMutation();

  const matches = useMemo(() => {
    if (apiMatches && apiMatches.length > 0) {
      return apiMatches.slice(0, 4);
    }
    const q = matchKeyword.trim().toLowerCase();
    if (!q) return ALL_ITEMS.slice(0, 4);
    const filtered = ALL_ITEMS.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
    return (filtered.length > 0 ? filtered : ALL_ITEMS).slice(0, 4);
  }, [apiMatches, matchKeyword]);

  if (!open) return null;

  const handleFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name);
    const fallbackKw = inferKeywordFromFilename(file.name);
    setMatchKeyword(fallbackKw || "smart");

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);

    try {
      const formData = new FormData();
      formData.append("image", file);
      const res = await imageSearchApi(formData).unwrap();
      if (res.success && res.data) {
        if (res.data.detectedKeyword) {
          setMatchKeyword(res.data.detectedKeyword);
        }
        if (res.data.matches?.length > 0) {
          setApiMatches(
            res.data.matches.map((p, idx) => {
              const eff = Number(p.effectivePrice ?? p.regularPrice ?? 0);
              const fallbackImg =
                p.frontImage ||
                p.images?.[0] ||
                "/images/shop/cat-accessories.jpg";
              return {
                id: idx + 1,
                title: p.title,
                category:
                  typeof p.category === "string" || !p.category
                    ? "Electronics"
                    : p.category.name || "Electronics",
                rating: p.rating ?? 5,
                reviews: p.reviewsCount ?? 0,
                price: `$${eff.toFixed(2)}`,
                originalPrice: p.salePrice
                  ? `$${Number(p.regularPrice ?? eff).toFixed(2)}`
                  : undefined,
                frontImage: fallbackImg,
                backImage: p.backImage || fallbackImg,
                href: `/product/${p.slug}`,
                verifiedSeller: Boolean(p.verifiedSeller),
                sellerName: p.sellerName || "Electro Official Store",
                moq: p.moq ?? 1,
              };
            })
          );
        }
      }
    } catch {
      // Fallback to local visual keyword matching if API offline
      setApiMatches(null);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 font-poppins">
      <div className="w-full max-w-2xl rounded-[6px] border border-[#ebebeb] bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#ebebeb] pb-4">
          <div className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-[#F03333]" />
            <div>
              <h3 className="text-[17px] font-semibold text-black">
                Visual Image Search
              </h3>
              <p className="text-[12px] text-[#636363]">
                Upload a product photo to find matching items across official
                sellers
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[4px] p-1 text-[#767676] hover:bg-[#fafafa] hover:text-black"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Upload Dropzone */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleFile(e.dataTransfer.files?.[0]);
            }}
            className="flex flex-col items-center justify-center rounded-[6px] border-2 border-dashed border-[#dcdcdc] bg-[#fafafa] p-5 text-center"
          >
            {previewUrl ? (
              <img
                src={previewUrl}
                alt={fileName || "Uploaded query"}
                className="mb-3 h-28 w-28 rounded-[4px] border border-[#ebebeb] bg-white object-contain p-1"
              />
            ) : (
              <Upload className="mb-2 h-8 w-8 text-[#F03333]" />
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={(e) => {
                handleFile(e.target.files?.[0]);
                e.target.value = "";
              }}
              className="hidden"
            />
            <button
              type="button"
              disabled={isSearching}
              onClick={() => fileRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-[4px] bg-black px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {isSearching && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              <span>
                {isSearching
                  ? "Analyzing Photo..."
                  : previewUrl
                    ? "Upload Another Image"
                    : "Choose Image from Device"}
              </span>
            </button>
            <span className="mt-2 text-[11px] text-[#767676]">
              or drag &amp; drop product photo here
            </span>
          </div>

          {/* Sample Presets */}
          <div>
            <p className="mb-2 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
              Try Quick Visual Presets
            </p>
            <div className="grid grid-cols-2 gap-2">
              {SAMPLE_QUERIES.map((sample) => (
                <button
                  key={sample.keyword}
                  type="button"
                  onClick={() => {
                    setApiMatches(null);
                    setPreviewUrl(sample.thumb);
                    setFileName(sample.label);
                    setMatchKeyword(sample.keyword);
                  }}
                  className={`flex cursor-pointer items-center gap-2 rounded-[4px] border p-2 text-left text-[11.5px] transition-colors ${
                    matchKeyword === sample.keyword
                      ? "border-[#F03333] bg-[#F03333]/5 font-medium text-black"
                      : "border-[#e4e4e4] bg-white text-[#555555] hover:border-black"
                  }`}
                >
                  <img
                    src={sample.thumb}
                    alt={sample.label}
                    className="h-9 w-9 shrink-0 rounded-[3px] object-contain"
                  />
                  <span className="line-clamp-2">{sample.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Matches */}
        <div className="mt-5 border-t border-[#f0f0f0] pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[12.5px] font-semibold text-black">
              Visual Matches ({matches.length})
            </span>
            <Link
              href={`/shop?q=${encodeURIComponent(matchKeyword)}`}
              onClick={onClose}
              className="inline-flex items-center gap-1 text-[12px] font-medium text-[#F03333] hover:underline"
            >
              <Search className="h-3.5 w-3.5" />
              <span>View all matches in Shop</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {matches.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={onClose}
                className="group rounded-[4px] border border-[#ebebeb] p-2.5 transition-colors hover:border-black"
              >
                <img
                  src={item.frontImage}
                  alt={item.title}
                  className="mx-auto h-20 w-full object-contain"
                />
                <p className="mt-2 line-clamp-2 text-[12px] font-medium text-[#0066cc] group-hover:underline">
                  {item.title}
                </p>
                <div className="mt-1 flex items-center justify-between text-[11.5px]">
                  <span className="font-semibold text-black">{item.price}</span>
                  <BadgeCheck className="h-3.5 w-3.5 text-emerald-600" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
