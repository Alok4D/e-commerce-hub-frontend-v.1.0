import Link from "next/link";
import { BlogPost } from "@/app/blog/_components/blogData";

interface SinglePostNavigationProps {
  prevPost: BlogPost;
  nextPost: BlogPost;
}

export default function SinglePostNavigation({
  prevPost,
  nextPost,
}: SinglePostNavigationProps) {
  return (
    <div className="relative grid grid-cols-1 gap-6 border-b border-[#e9e9e9] py-[30px] font-poppins sm:grid-cols-2">
      {/* Center 1px x 78px Vertical Divider on Desktop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[78px] w-[1px] -translate-x-1/2 -translate-y-1/2 bg-[#e9e9e9] sm:block"
      />

      {/* Previous Post */}
      <div className="sm:pr-6">
        <Link href={`/blog/${prevPost.slug}`} className="group block">
          <span className="mb-[5px] block text-[12px] uppercase tracking-[0.05em] text-[#a3a3a3] transition-colors group-hover:text-[#f03333]">
            Previous
          </span>
          <h4 className="truncate text-[18px] font-normal text-black transition-colors group-hover:text-[#f03333] sm:text-[20px]">
            {prevPost.title}
          </h4>
        </Link>
      </div>

      {/* Next Post */}
      <div className="sm:pl-6 sm:text-right">
        <Link href={`/blog/${nextPost.slug}`} className="group block">
          <span className="mb-[5px] block text-[12px] uppercase tracking-[0.05em] text-[#a3a3a3] transition-colors group-hover:text-[#f03333]">
            Next
          </span>
          <h4 className="truncate text-[18px] font-normal text-black transition-colors group-hover:text-[#f03333] sm:text-[20px]">
            {nextPost.title}
          </h4>
        </Link>
      </div>
    </div>
  );
}
