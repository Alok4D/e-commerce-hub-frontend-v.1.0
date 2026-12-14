"use client";

import React, { useState } from "react";
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Share2,
} from "lucide-react";
import {
  useGenerateAiFbCaptionMutation,
  useGetFacebookStatusQuery,
} from "@/lib/feature/catalog/catalogApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";

export type FbLanguageOption = "banglish" | "bn" | "en";

export interface FbComposerProductInput {
  title: string;
  regularPrice: number;
  salePrice?: number;
  categoryName?: string;
  brandName?: string;
  warranty?: string;
  moq?: number;
  description?: string;
  specs?: string[];
  tags?: string[];
  slug?: string;
  frontImage?: string;
  fbPostUrl?: string;
}

interface FacebookPostComposerProps {
  productInput: FbComposerProductInput;
  language: FbLanguageOption;
  onChangeLanguage: (lang: FbLanguageOption) => void;
  caption: string;
  onChangeCaption: (val: string) => void;
  compact?: boolean;
}

const LANGUAGE_LABELS: Array<{ id: FbLanguageOption; label: string }> = [
  { id: "banglish", label: "Banglish" },
  { id: "bn", label: "বাংলা" },
  { id: "en", label: "English" },
];

export default function FacebookPostComposer({
  productInput,
  language,
  onChangeLanguage,
  caption,
  onChangeCaption,
  compact = false,
}: FacebookPostComposerProps) {
  const { data: fbStatusRes } = useGetFacebookStatusQuery();
  const [generateCaption, { isLoading: generating }] =
    useGenerateAiFbCaptionMutation();
  const [genError, setGenError] = useState("");
  const [providerBadge, setProviderBadge] = useState<string | null>(null);

  const fbStatus = fbStatusRes?.data;
  const effectivePrice =
    productInput.salePrice &&
    productInput.salePrice > 0 &&
    productInput.salePrice < productInput.regularPrice
      ? productInput.salePrice
      : productInput.regularPrice;

  const handleGenerate = async () => {
    if (!productInput.title.trim()) {
      setGenError("Please enter a product title before generating an AI post.");
      return;
    }
    setGenError("");
    setProviderBadge(null);
    try {
      const res = await generateCaption({
        title: productInput.title.trim(),
        regularPrice: Number(productInput.regularPrice) || 0,
        salePrice: productInput.salePrice || null,
        categoryName: productInput.categoryName,
        brandName: productInput.brandName,
        warranty: productInput.warranty,
        moq: productInput.moq || 1,
        description: productInput.description,
        specs: productInput.specs,
        tags: productInput.tags,
        slug: productInput.slug,
        language,
      }).unwrap();

      if (res.data?.caption) {
        onChangeCaption(res.data.caption);
        setProviderBadge(
          res.data.provider === "gemini" ? "Gemini AI" : "Smart Template"
        );
      }
    } catch (err) {
      setGenError(
        getErrorMessage(err, "Failed to generate Facebook post content.")
      );
    }
  };

  return (
    <div className="space-y-3">
      {/* Page Connection Indicator */}
      {fbStatus && (
        <div
          className={`flex items-start gap-2 rounded-[4px] border px-3 py-2 text-[11.5px] ${
            fbStatus.connected
              ? "border-emerald-200 bg-emerald-50/70 text-emerald-800"
              : "border-amber-200 bg-amber-50/80 text-amber-800"
          }`}
        >
          {fbStatus.connected ? (
            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          )}
          <span className="leading-[1.45]">{fbStatus.message}</span>
        </div>
      )}

      {/* Existing Live Post Link */}
      {productInput.fbPostUrl && (
        <div className="flex items-center justify-between rounded-[4px] border border-blue-200 bg-blue-50/70 px-3 py-2 text-[11.5px] text-blue-800">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Share2 className="h-3.5 w-3.5" />
            Previously published on Facebook
          </span>
          <a
            href={productInput.fbPostUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold underline hover:text-black"
          >
            <span>View Post</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      )}

      {/* Language + Generate Row */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-[4px] border border-[#e4e4e4] bg-[#fafafa] p-0.5">
          {LANGUAGE_LABELS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeLanguage(opt.id)}
              className={`cursor-pointer rounded-[3px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                language === opt.id
                  ? "bg-black text-white"
                  : "text-[#636363] hover:text-black"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => void handleGenerate()}
          disabled={generating}
          className="inline-flex h-[32px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#F03333] px-3 text-[11px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-black disabled:opacity-60"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>{generating ? "Generating..." : "Generate AI Post"}</span>
        </button>
      </div>

      {/* Caption Editor */}
      <div>
        <div className="mb-1 flex items-center justify-between text-[11px] text-[#767676]">
          <span>Post Caption (Editable)</span>
          <div className="flex items-center gap-2">
            {providerBadge && (
              <span className="rounded bg-[#f3f4f6] px-1.5 py-0.5 text-[10px] font-medium text-black">
                {providerBadge}
              </span>
            )}
            <span>{caption.length} chars</span>
          </div>
        </div>
        <textarea
          rows={compact ? 5 : 6}
          value={caption}
          onChange={(e) => onChangeCaption(e.target.value)}
          placeholder="Click 'Generate AI Post' to let Gemini write your Facebook product caption, or type your own..."
          className="w-full rounded-[4px] border border-[#e4e4e4] bg-white p-2.5 text-[12.5px] leading-[1.55] text-black focus:border-black focus:outline-none"
        />
      </div>

      {genError && (
        <p className="text-[11.5px] font-medium text-[#F03333]">{genError}</p>
      )}

      {/* Compact Facebook Card Preview */}
      {caption.trim() && (
        <div className="overflow-hidden rounded-[6px] border border-[#e4e4e4] bg-[#fafafa]">
          <div className="flex items-center gap-2 border-b border-[#ebebeb] bg-white px-3 py-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1877F2] text-[11px] font-bold text-white">
              f
            </div>
            <div>
              <p className="text-[11.5px] font-semibold text-black">
                {fbStatus?.pageName || "Electro Store Page"}
              </p>
              <p className="text-[10px] text-[#888888]">
                Just now · Public Preview
              </p>
            </div>
          </div>

          <p className="whitespace-pre-line px-3 py-2.5 text-[11.5px] leading-[1.5] text-[#333333]">
            {caption.length > 260 ? `${caption.slice(0, 260)}...` : caption}
          </p>

          {productInput.frontImage && (
            <div className="flex items-center gap-3 border-t border-[#ebebeb] bg-white px-3 py-2">
              <img
                src={productInput.frontImage}
                alt={productInput.title || "Product"}
                className="h-12 w-12 shrink-0 rounded border border-[#ebebeb] object-contain p-0.5"
              />
              <div className="min-w-0">
                <p className="truncate text-[12px] font-semibold text-black">
                  {productInput.title || "New Electro Product"}
                </p>
                <p className="text-[11.5px] font-semibold text-[#F03333]">
                  ${Number(effectivePrice || 0).toFixed(2)}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
