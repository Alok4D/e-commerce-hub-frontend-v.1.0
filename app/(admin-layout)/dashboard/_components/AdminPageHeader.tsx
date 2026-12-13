"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  subtitle: string;
  onResetDemo?: () => void;
  actionButton?: React.ReactNode;
}

export default function AdminPageHeader({
  title,
  subtitle,
  onResetDemo,
  actionButton,
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-col items-start justify-between gap-4 border-b border-[#ebebeb] pb-5 md:flex-row md:items-center">
      <div>
        <h1 className="text-[24px] font-semibold tracking-tight text-black sm:text-[26px]">
          {title}
        </h1>
        <p className="mt-1 text-[13.5px] text-[#636363]">{subtitle}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {onResetDemo && (
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex h-[40px] cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[12px] font-medium text-[#636363] transition-colors hover:border-black hover:text-black"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Demo Data</span>
          </button>
        )}
        {actionButton}
      </div>
    </div>
  );
}
