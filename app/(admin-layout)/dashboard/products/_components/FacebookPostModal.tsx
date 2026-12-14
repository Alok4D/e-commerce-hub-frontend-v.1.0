"use client";

import React, { useState } from "react";
import { X, Share2, ExternalLink, CheckCircle2 } from "lucide-react";
import type {
  AdminBrand,
  AdminCategory,
  AdminProduct,
} from "../../_lib/adminTypes";
import { usePublishProductToFacebookMutation } from "@/lib/feature/catalog/catalogApi";
import { getErrorMessage } from "@/lib/utils/getErrorMessage";
import FacebookPostComposer, {
  type FbLanguageOption,
} from "./FacebookPostComposer";

interface FacebookPostModalProps {
  product: AdminProduct;
  categories: AdminCategory[];
  brands: AdminBrand[];
  onClose: () => void;
}

export default function FacebookPostModal({
  product,
  categories,
  brands,
  onClose,
}: FacebookPostModalProps) {
  const [language, setLanguage] = useState<FbLanguageOption>("banglish");
  const [caption, setCaption] = useState(product.fbLastCaption || "");
  const [errorMsg, setErrorMsg] = useState("");
  const [publishedUrl, setPublishedUrl] = useState(product.fbPostUrl || "");
  const [publishedNow, setPublishedNow] = useState(false);

  const [publishToFb, { isLoading: publishing }] =
    usePublishProductToFacebookMutation();

  const categoryName =
    categories.find((c) => product.categoryIds.includes(c.id))?.name ||
    "Electronics";
  const brandName =
    brands.find((b) => b.id === product.brandId)?.name || "Electro";

  const handlePublish = async () => {
    setErrorMsg("");
    try {
      const res = await publishToFb({
        id: product.id,
        caption: caption.trim() || undefined,
        language,
      }).unwrap();

      if (res.data) {
        if (res.data.caption && !caption.trim()) {
          setCaption(res.data.caption);
        }
        setPublishedUrl(res.data.fbPostUrl || "");
        setPublishedNow(true);
      }
    } catch (err) {
      setErrorMsg(
        getErrorMessage(err, "Failed to publish product to Facebook Page.")
      );
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-[6px] border border-[#ebebeb] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#ebebeb] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1877F2] text-white">
              <Share2 className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-[16px] font-semibold text-black">
                Post Product to Facebook Page
              </h2>
              <p className="text-[11.5px] text-[#767676]">
                {product.title} &middot; SKU: {product.sku}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="cursor-pointer rounded p-1 text-[#767676] hover:bg-[#f5f5f5] hover:text-black"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
          {publishedNow && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[4px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-[12.5px] text-emerald-800">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="h-4 w-4" />
                Product successfully published to your Facebook Page!
              </span>
              {publishedUrl && (
                <a
                  href={publishedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold underline hover:text-black"
                >
                  <span>Open FB Post</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          )}

          {errorMsg && (
            <div className="rounded-[4px] border border-[#F03333]/30 bg-[#F03333]/10 px-4 py-2.5 text-[12.5px] font-medium text-[#F03333]">
              {errorMsg}
            </div>
          )}

          <FacebookPostComposer
            productInput={{
              title: product.title,
              regularPrice: product.regularPrice,
              salePrice: product.salePrice,
              categoryName,
              brandName,
              warranty: product.warranty,
              moq: product.moq,
              description: product.description,
              specs: product.specs,
              tags: product.tags,
              slug: product.slug,
              frontImage: product.frontImage,
              fbPostUrl: publishedUrl || product.fbPostUrl,
            }}
            language={language}
            onChangeLanguage={setLanguage}
            caption={caption}
            onChangeCaption={setCaption}
          />
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#ebebeb] bg-[#fafafa] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-[38px] cursor-pointer rounded-[4px] border border-[#dcdcdc] bg-white px-4 text-[12px] font-medium text-[#555555] hover:border-black hover:text-black"
          >
            Close
          </button>
          <button
            type="button"
            disabled={publishing}
            onClick={() => void handlePublish()}
            className="inline-flex h-[38px] cursor-pointer items-center gap-2 rounded-[4px] bg-[#1877F2] px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-black disabled:opacity-60"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>
              {publishing
                ? "Publishing..."
                : publishedUrl
                  ? "Post Again to Facebook"
                  : "Publish to Facebook Page"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
