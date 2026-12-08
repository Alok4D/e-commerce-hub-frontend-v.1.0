"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function BlogPagination({
  currentPage,
  totalPages,
  onPageChange,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Posts navigation"
      className="mt-10 flex items-center gap-2 font-poppins"
    >
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center border text-[13px] font-medium transition-colors ${
              isActive
                ? "border-black bg-black text-white"
                : "border-[#e4e4e4] bg-white text-black hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
            }`}
          >
            {page}
          </button>
        );
      })}

      {currentPage < totalPages && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex h-10 cursor-pointer items-center gap-1 border border-[#e4e4e4] bg-white px-4 text-[13px] font-medium text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
        >
          <span>Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      )}
    </nav>
  );
}
