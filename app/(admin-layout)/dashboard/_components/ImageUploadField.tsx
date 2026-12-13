"use client";

import React, { useRef, useState } from "react";
import { Upload, Link2, Trash2, Loader2 } from "lucide-react";
import { useUploadImageMutation } from "@/lib/feature/catalog/catalogApi";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  fallbackImage?: string;
  containPreview?: boolean;
  helperText?: string;
}

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const MAX_DIMENSION = 800;

function readAndOptimizeImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.onload = () => {
      const rawDataUrl = reader.result;
      if (typeof rawDataUrl !== "string") {
        reject(new Error("Invalid image data."));
        return;
      }

      // Keep small images (< 180KB) or SVGs untouched
      if (file.size <= 180 * 1024 || file.type === "image/svg+xml") {
        resolve(rawDataUrl);
        return;
      }

      const img = new Image();
      img.onerror = () => resolve(rawDataUrl);
      img.onload = () => {
        const scale = Math.min(
          1,
          MAX_DIMENSION / Math.max(img.width, img.height)
        );
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(rawDataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const outputMime =
          file.type === "image/png" || file.type === "image/webp"
            ? file.type
            : "image/jpeg";
        resolve(canvas.toDataURL(outputMime, 0.85));
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  fallbackImage = "/images/shop/cat-accessories.jpg",
  containPreview = true,
  helperText = "Upload JPG, PNG, or WebP from your device (max 5MB)",
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setUploadError("");

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (JPG, PNG, WebP).");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError("Image size must be 5MB or less.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", file);
      formData.append("folder", "electro-ecommerce");
      const res = await uploadImage(formData).unwrap();
      if (res.success && res.data?.url) {
        onChange(res.data.url);
        return;
      }
    } catch {
      // Fallback to local optimized preview if unauthenticated or offline
    }

    try {
      const dataUrl = await readAndOptimizeImage(file);
      onChange(dataUrl);
    } catch {
      setUploadError("Could not load selected image.");
    }
  };

  const previewSrc = value.trim() || fallbackImage;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-[11.5px] font-semibold uppercase tracking-[0.04em] text-black">
          {label}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput((prev) => !prev)}
          className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[#636363] hover:text-black"
        >
          <Link2 className="h-3 w-3" />
          <span>{showUrlInput ? "Hide URL" : "Or paste URL"}</span>
        </button>
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files?.[0]);
        }}
        className={`flex flex-col gap-3 rounded-[4px] border border-dashed p-3 transition-colors sm:flex-row sm:items-center ${
          dragging
            ? "border-[#F03333] bg-[#F03333]/5"
            : "border-[#d4d4d4] bg-[#fafafa]"
        }`}
      >
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[4px] border border-[#ebebeb] bg-white p-1">
          <img
            src={previewSrc}
            alt={label}
            className={`h-full w-full ${
              containPreview ? "object-contain" : "object-cover"
            }`}
          />
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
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
              disabled={isUploading}
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex h-[34px] cursor-pointer items-center gap-1.5 rounded-[4px] bg-black px-3.5 text-[11.5px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#F03333] disabled:opacity-60"
            >
              {isUploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              <span>{isUploading ? "Uploading..." : "Upload Photo"}</span>
            </button>

            {value && (
              <button
                type="button"
                onClick={() => onChange("")}
                className="inline-flex h-[34px] cursor-pointer items-center gap-1 rounded-[4px] border border-[#e4e4e4] bg-white px-2.5 text-[11px] font-medium text-[#636363] hover:border-[#F03333] hover:text-[#F03333]"
              >
                <Trash2 className="h-3 w-3" />
                <span>Remove</span>
              </button>
            )}
          </div>

          <p className="text-[11px] text-[#767676]">{helperText}</p>
        </div>
      </div>

      {uploadError && (
        <p className="text-[11.5px] font-medium text-[#F03333]">
          {uploadError}
        </p>
      )}

      {showUrlInput && (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={fallbackImage}
          className="h-[38px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-3 text-[12.5px] text-black focus:border-black focus:outline-none"
        />
      )}
    </div>
  );
}
