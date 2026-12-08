"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  BLOG_CATEGORIES,
  BLOG_ARCHIVES,
  BLOG_TAGS,
  RECENT_SIDEBAR_POSTS,
} from "./blogData";

interface BlogSidebarProps {
  activeCategory?: string | null;
  activeTag?: string | null;
  activeArchive?: string | null;
  searchQuery?: string;
  onCategorySelect?: (category: string | null) => void;
  onTagSelect?: (tag: string | null) => void;
  onArchiveSelect?: (archive: string | null) => void;
  onSearchSubmit?: (query: string) => void;
}

export default function BlogSidebar({
  activeCategory,
  activeTag,
  activeArchive,
  searchQuery = "",
  onCategorySelect,
  onTagSelect,
  onArchiveSelect,
  onSearchSubmit,
}: BlogSidebarProps) {
  const router = useRouter();
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchSubmit) {
      onSearchSubmit(localSearch);
    } else {
      const q = localSearch.trim();
      router.push(q ? `/blog?q=${encodeURIComponent(q)}` : "/blog");
    }
  };

  const handleCategory = (catName: string) => {
    if (onCategorySelect) {
      onCategorySelect(activeCategory === catName ? null : catName);
    } else {
      router.push(`/blog?category=${encodeURIComponent(catName)}`);
    }
  };

  const handleArchive = (archive: string) => {
    if (onArchiveSelect) {
      onArchiveSelect(activeArchive === archive ? null : archive);
    } else {
      router.push(`/blog?archive=${encodeURIComponent(archive)}`);
    }
  };

  const handleTag = (tag: string) => {
    if (onTagSelect) {
      onTagSelect(activeTag === tag ? null : tag);
    } else {
      router.push(`/blog?tag=${encodeURIComponent(tag)}`);
    }
  };

  return (
    <div className="space-y-7 font-poppins text-[13px] text-[#636363]">
      {/* Search Widget */}
      <aside className="border border-[#e9e9e9] bg-white p-6">
        <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
          Search
        </h3>
        <form onSubmit={handleSearch} className="relative flex items-center">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            placeholder="Search..."
            className="h-[44px] w-full border border-[#e4e4e4] bg-white pl-4 pr-12 text-[13px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
          />
          <button
            type="submit"
            aria-label="Search blog"
            className="absolute right-0 top-0 flex h-[44px] w-[44px] cursor-pointer items-center justify-center bg-black text-white transition-colors hover:bg-[#F03333]"
          >
            <Search className="h-4 w-4" />
          </button>
        </form>
      </aside>

      {/* Categories Widget */}
      <aside className="border border-[#e9e9e9] bg-white p-6">
        <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
          Categories
        </h3>
        <ul className="divide-y divide-[#f2f2f2]">
          {BLOG_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.name;
            return (
              <li key={cat.name} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => handleCategory(cat.name)}
                  className={`flex w-full cursor-pointer items-center justify-between text-left text-[13.5px] transition-colors hover:text-[#F03333] ${
                    isSelected ? "font-medium text-[#F03333]" : "text-[#636363]"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[12px] text-[#999999]">
                    ({cat.count})
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Recent Posts Widget */}
      <aside className="border border-[#e9e9e9] bg-white p-6">
        <h3 className="mb-5 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
          Recent Posts
        </h3>
        <div className="space-y-4">
          {RECENT_SIDEBAR_POSTS.map((post) => (
            <div key={post.id} className="group flex items-center gap-3.5">
              <Link
                href={`/blog/${post.slug}`}
                className="h-[74px] w-[74px] shrink-0 overflow-hidden bg-[#f4f4f4]"
              >
                <img
                  src={post.thumb}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <time className="block text-[11.5px] text-[#999999]">
                  {post.sidebarDate}
                </time>
                <h4 className="mt-1 line-clamp-2 text-[13.5px] font-medium leading-[1.35] text-black">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-[#F03333]"
                  >
                    {post.title}
                  </Link>
                </h4>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Archives Widget */}
      <aside className="border border-[#e9e9e9] bg-white p-6">
        <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
          Archives
        </h3>
        <ul className="divide-y divide-[#f2f2f2]">
          {BLOG_ARCHIVES.map((arc) => {
            const isSelected = activeArchive === arc;
            return (
              <li key={arc} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => handleArchive(arc)}
                  className={`w-full cursor-pointer text-left text-[13.5px] transition-colors hover:text-[#F03333] ${
                    isSelected ? "font-medium text-[#F03333]" : "text-[#636363]"
                  }`}
                >
                  {arc}
                </button>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Tags Widget */}
      <aside className="border border-[#e9e9e9] bg-white p-6">
        <h3 className="mb-4 border-b border-[#e9e9e9] pb-3 text-[16px] font-semibold text-black">
          Tags
        </h3>
        <div className="flex flex-wrap gap-2">
          {BLOG_TAGS.map((tag) => {
            const isSelected = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => handleTag(tag)}
                className={`cursor-pointer border px-3 py-1.5 text-[12px] transition-colors ${
                  isSelected
                    ? "border-[#F03333] bg-[#F03333] text-white"
                    : "border-[#e4e4e4] bg-white text-[#636363] hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
