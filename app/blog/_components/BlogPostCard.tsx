import Link from "next/link";
import { Calendar, User, MessageSquare } from "lucide-react";
import { BlogPost } from "./blogData";

interface BlogPostCardProps {
  post: BlogPost;
  view?: "standard" | "grid" | "list";
  onCategoryClick?: (category: string) => void;
}

export default function BlogPostCard({
  post,
  view = "standard",
  onCategoryClick,
}: BlogPostCardProps) {
  const isList = view === "list";
  const isGrid = view === "grid";

  return (
    <article
      className={`group bg-white font-poppins ${
        isList
          ? "flex flex-col gap-6 border-b border-[#e9e9e9] pb-10 sm:flex-row sm:items-center"
          : isGrid
            ? "flex flex-col border border-[#e9e9e9] p-4"
            : "border-b border-[#e9e9e9] pb-12 last:border-b-0"
      }`}
    >
      {/* Thumbnail + Category Pills */}
      <div
        className={`relative overflow-hidden bg-[#f4f4f4] ${
          isList ? "w-full shrink-0 sm:w-[320px]" : "w-full"
        }`}
      >
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
              isGrid
                ? "h-[230px]"
                : isList
                  ? "h-[220px]"
                  : "max-h-[540px]"
            }`}
          />
        </Link>

        {/* Category Pills Over Bottom-Left of Image */}
        <ul className="absolute bottom-3.5 left-3.5 flex flex-wrap gap-1.5">
          {post.categories.map((cat) => (
            <li key={cat}>
              {onCategoryClick ? (
                <button
                  type="button"
                  onClick={() => onCategoryClick(cat)}
                  className="cursor-pointer bg-white px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.04em] text-black shadow-xs transition-colors hover:bg-[#F03333] hover:text-white"
                >
                  {cat}
                </button>
              ) : (
                <Link
                  href={`/blog?category=${encodeURIComponent(cat)}`}
                  className="inline-block bg-white px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.04em] text-black shadow-xs transition-colors hover:bg-[#F03333] hover:text-white"
                >
                  {cat}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Post Content */}
      <div className={isList ? "min-w-0 flex-1" : "pt-6"}>
        {/* Meta Row: Date | Author | Comments */}
        <div className="mb-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[12.5px] text-[#888888]">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-black" />
            <time>{post.date}</time>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <User className="h-3.5 w-3.5 text-black" />
            <span>{post.author}</span>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <MessageSquare className="h-3.5 w-3.5 text-black" />
            <span>
              {post.commentsCount}{" "}
              {post.commentsCount === 1 ? "Comment" : "Comments"}
            </span>
          </span>
        </div>

        {/* Title */}
        <h2
          className={`font-semibold leading-[1.3] text-black ${
            isGrid ? "text-[19px]" : isList ? "text-[22px]" : "text-[26px] sm:text-[30px]"
          }`}
        >
          <Link
            href={`/blog/${post.slug}`}
            className="transition-colors hover:text-[#F03333]"
          >
            {post.title}
          </Link>
        </h2>

        {/* Excerpt */}
        <p
          className={`mt-3 text-[14px] leading-[1.8] text-[#636363] ${
            isGrid ? "line-clamp-3" : ""
          }`}
        >
          {post.excerpt}
        </p>

        {/* Read More */}
        <div className="mt-5">
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex h-[42px] items-center justify-center rounded-[3px] bg-black px-6 text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#F03333]"
          >
            Read more
          </Link>
        </div>
      </div>
    </article>
  );
}
