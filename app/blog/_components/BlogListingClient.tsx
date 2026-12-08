"use client";

import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutGrid, List, AlignJustify, X } from "lucide-react";
import { BLOG_POSTS } from "./blogData";
import BlogBreadcrumb from "./BlogBreadcrumb";
import BlogSidebar from "./BlogSidebar";
import BlogPostCard from "./BlogPostCard";
import BlogPagination from "./BlogPagination";

const POSTS_PER_PAGE = 4;

export default function BlogListingClient() {
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category") || "Backpack",
  );
  const [selectedTag, setSelectedTag] = useState<string | null>(
    searchParams.get("tag"),
  );
  const [selectedArchive, setSelectedArchive] = useState<string | null>(
    searchParams.get("archive"),
  );
  const [searchQuery, setSearchQuery] = useState(searchParams.get("q") || "");
  const [viewMode, setViewMode] = useState<"standard" | "grid" | "list">(
    (searchParams.get("view") as "standard" | "grid" | "list") || "standard",
  );
  const [sidebarMode, setSidebarMode] = useState<"left" | "right" | "full">(
    (searchParams.get("sidebar") as "left" | "right" | "full") || "left",
  );
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const cat = searchParams.get("category");
    const tag = searchParams.get("tag");
    const arc = searchParams.get("archive");
    const q = searchParams.get("q");
    const view = searchParams.get("view") as "standard" | "grid" | "list" | null;
    const sb = searchParams.get("sidebar") as "left" | "right" | "full" | null;

    if (cat !== null) setSelectedCategory(cat);
    if (tag !== null) setSelectedTag(tag);
    if (arc !== null) setSelectedArchive(arc);
    if (q !== null) setSearchQuery(q);
    if (view) setViewMode(view);
    if (sb) setSidebarMode(sb);
    setCurrentPage(1);
  }, [searchParams]);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      if (selectedCategory && !post.categories.includes(selectedCategory)) {
        return false;
      }
      if (selectedTag && !post.tags.includes(selectedTag)) {
        return false;
      }
      if (selectedArchive && post.archive !== selectedArchive) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = post.title.toLowerCase().includes(q);
        const matchExcerpt = post.excerpt.toLowerCase().includes(q);
        if (!matchTitle && !matchExcerpt) return false;
      }
      return true;
    });
  }, [selectedCategory, selectedTag, selectedArchive, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredPosts.length / POSTS_PER_PAGE),
  );
  const safePage = currentPage > totalPages ? 1 : currentPage;
  const paginatedPosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE,
  );

  const headingTitle = selectedCategory || "Blog";
  const hasFilters = Boolean(
    selectedTag || selectedArchive || searchQuery.trim(),
  );

  const clearFilters = () => {
    setSelectedCategory(null);
    setSelectedTag(null);
    setSelectedArchive(null);
    setSearchQuery("");
    setCurrentPage(1);
  };

  return (
    <>
      <BlogBreadcrumb
        heading={headingTitle}
        items={[{ label: "Home", href: "/" }, { label: headingTitle }]}
      />

      <main className="mx-auto max-w-[1440px] px-4 pb-20 font-poppins text-[13px] text-[#636363] sm:px-6 lg:px-8">
        {/* Toolbar: Active Filter Chips + View Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#ebebeb] pb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[13px] text-[#636363]">
              Showing{" "}
              <strong className="font-medium text-black">
                {filteredPosts.length}
              </strong>{" "}
              {filteredPosts.length === 1 ? "article" : "articles"}
            </span>

            {selectedCategory && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory(null);
                  setCurrentPage(1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#e4e4e4] bg-[#fafafa] px-3 py-1 text-[11.5px] text-black hover:border-[#F03333] hover:text-[#F03333]"
              >
                <span>Category: {selectedCategory}</span>
                <X className="h-3 w-3" />
              </button>
            )}

            {selectedTag && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTag(null);
                  setCurrentPage(1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#e4e4e4] bg-[#fafafa] px-3 py-1 text-[11.5px] text-black hover:border-[#F03333] hover:text-[#F03333]"
              >
                <span>Tag: {selectedTag}</span>
                <X className="h-3 w-3" />
              </button>
            )}

            {selectedArchive && (
              <button
                type="button"
                onClick={() => {
                  setSelectedArchive(null);
                  setCurrentPage(1);
                }}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#e4e4e4] bg-[#fafafa] px-3 py-1 text-[11.5px] text-black hover:border-[#F03333] hover:text-[#F03333]"
              >
                <span>Archive: {selectedArchive}</span>
                <X className="h-3 w-3" />
              </button>
            )}

            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="cursor-pointer text-[12px] font-medium text-[#F03333] underline"
              >
                Reset all
              </button>
            )}
          </div>

          {/* Layout View Switcher (Standard / Grid / List) */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setViewMode("standard")}
              aria-label="Standard view"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors ${
                viewMode === "standard"
                  ? "border-black bg-black text-white"
                  : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
              }`}
            >
              <AlignJustify className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="Grid view"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors ${
                viewMode === "grid"
                  ? "border-black bg-black text-white"
                  : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="List view"
              className={`flex h-9 w-9 cursor-pointer items-center justify-center border transition-colors ${
                viewMode === "list"
                  ? "border-black bg-black text-white"
                  : "border-[#e4e4e4] bg-white text-[#636363] hover:border-black hover:text-black"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12">
          {/* Left Sidebar */}
          {sidebarMode === "left" && (
            <div className="order-2 lg:order-1 lg:col-span-3">
              <BlogSidebar
                activeCategory={selectedCategory}
                activeTag={selectedTag}
                activeArchive={selectedArchive}
                searchQuery={searchQuery}
                onCategorySelect={(cat) => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                onTagSelect={(tag) => {
                  setSelectedTag(tag);
                  setCurrentPage(1);
                }}
                onArchiveSelect={(arc) => {
                  setSelectedArchive(arc);
                  setCurrentPage(1);
                }}
                onSearchSubmit={(q) => {
                  setSearchQuery(q);
                  setCurrentPage(1);
                }}
              />
            </div>
          )}

          {/* Main Posts Content */}
          <div
            className={`order-1 ${
              sidebarMode === "full"
                ? "lg:col-span-12"
                : sidebarMode === "left"
                  ? "lg:order-2 lg:col-span-9 lg:pl-2"
                  : "lg:col-span-9 lg:pr-2"
            }`}
          >
            {paginatedPosts.length === 0 ? (
              <div className="border border-[#e9e9e9] bg-[#fafafa] py-16 text-center">
                <p className="text-[16px] font-medium text-black">
                  No blog posts matched your filter.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-4 cursor-pointer bg-black px-6 py-2.5 text-[12px] font-medium uppercase tracking-wider text-white transition-colors hover:bg-[#F03333]"
                >
                  Show All Posts
                </button>
              </div>
            ) : (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 gap-6 sm:grid-cols-2"
                    : "space-y-12"
                }
              >
                {paginatedPosts.map((post) => (
                  <BlogPostCard
                    key={post.id}
                    post={post}
                    view={viewMode}
                    onCategoryClick={(cat) => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                  />
                ))}
              </div>
            )}

            <BlogPagination
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          </div>

          {/* Right Sidebar */}
          {sidebarMode === "right" && (
            <div className="order-2 lg:col-span-3">
              <BlogSidebar
                activeCategory={selectedCategory}
                activeTag={selectedTag}
                activeArchive={selectedArchive}
                searchQuery={searchQuery}
                onCategorySelect={(cat) => {
                  setSelectedCategory(cat);
                  setCurrentPage(1);
                }}
                onTagSelect={(tag) => {
                  setSelectedTag(tag);
                  setCurrentPage(1);
                }}
                onArchiveSelect={(arc) => {
                  setSelectedArchive(arc);
                  setCurrentPage(1);
                }}
                onSearchSubmit={(q) => {
                  setSearchQuery(q);
                  setCurrentPage(1);
                }}
              />
            </div>
          )}
        </div>
      </main>
    </>
  );
}
