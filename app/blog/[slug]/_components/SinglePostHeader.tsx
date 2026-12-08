import React from "react";
import Link from "next/link";
import { User, MessageSquare } from "lucide-react";
import { BlogPost } from "@/app/blog/_components/blogData";

interface SinglePostHeaderProps {
  post: BlogPost;
}

export default function SinglePostHeader({ post }: SinglePostHeaderProps) {
  return (
    <div className="mb-[50px] mt-[10px] font-poppins">
      {/* Centered Categories + Large Title + Meta */}
      <div className="mb-[30px] text-center">
        <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-[#636363]">
          {post.categories.map((cat, idx) => (
            <React.Fragment key={cat}>
              <Link
                href={`/blog?category=${encodeURIComponent(cat)}`}
                className="transition-colors hover:text-[#F03333]"
              >
                {cat}
              </Link>
              {idx < post.categories.length - 1 && <span>, </span>}
            </React.Fragment>
          ))}
        </div>

        <h1 className="mx-auto mb-[15px] mt-[6px] max-w-[980px] text-[30px] font-semibold leading-[1.2] text-black sm:text-[42px] lg:text-[50px]">
          {post.title}
        </h1>

        <div className="inline-flex flex-wrap items-center justify-center text-[13px] text-[#636363]">
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-black" />
            <span>{post.author}</span>
          </span>

          <span className="mx-[15px] inline-block h-[1px] w-[15px] bg-[#d5d5d5]" />

          <a
            href="#comments"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F03333]"
          >
            <MessageSquare className="h-4 w-4 text-black" />
            <span>
              {post.commentsCount}{" "}
              {post.commentsCount === 1 ? "Comment" : "Comments"}
            </span>
          </a>
        </div>
      </div>

      {/* Full-Width Hero Image */}
      <div className="overflow-hidden bg-[#f4f4f4]">
        <img
          src={post.image}
          alt={post.title}
          className="max-h-[680px] w-full object-cover"
        />
      </div>
    </div>
  );
}
