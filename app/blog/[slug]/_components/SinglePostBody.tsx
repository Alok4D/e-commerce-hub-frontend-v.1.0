import Link from "next/link";
import { Quote, Facebook, Twitter, Linkedin, Share2 } from "lucide-react";
import { BlogPost } from "@/app/blog/_components/blogData";

interface SinglePostBodyProps {
  post: BlogPost;
}

export default function SinglePostBody({ post }: SinglePostBodyProps) {
  return (
    <article className="font-poppins text-[14px] leading-[1.85] text-[#636363]">
      {/* First Paragraph with Exact Digic 60x60 2px Black Bordered Drop-Cap */}
      <p className="mb-6">
        <span className="float-left mr-[20px] mt-[4px] flex h-[60px] w-[60px] items-center justify-center border-2 border-black text-[40px] font-medium leading-[50px] text-black">
          {post.firstLetter}
        </span>
        {post.firstParagraphRest}
      </p>

      <p className="mb-8 clear-left">{post.secondParagraph}</p>

      {/* Blockquote */}
      <blockquote className="my-9 border-l-[3px] border-[#F03333] bg-[#f8f8f8] px-7 py-7 sm:px-10">
        <Quote className="mb-3 h-7 w-7 text-[#F03333]" strokeWidth={1.6} />
        <p className="text-[16px] font-medium italic leading-[1.7] text-black sm:text-[18px]">
          {post.quoteText}
        </p>
        <h3 className="mt-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-black">
          {post.quoteAuthor}
        </h3>
      </blockquote>

      <p className="mb-6">{post.thirdParagraph}</p>

      <p className="mb-8">{post.fourthParagraph}</p>

      {/* Inline Full-Width Content Image (carter.jpg) */}
      <div className="mb-9 overflow-hidden bg-[#f4f4f4]">
        <img
          src={post.inlineImage}
          alt={post.title}
          className="w-full object-cover"
        />
      </div>

      {/* Tags & Social Share Footer */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e9e9e9] pb-[35px]">
        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-[13.5px] font-medium text-black">
            Tags :
          </span>
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={`/blog?tag=${encodeURIComponent(tag)}`}
              className="border border-[#e4e4e4] bg-white px-3 py-1 text-[12px] text-[#636363] transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
            >
              {tag}
            </Link>
          ))}
        </div>

        {/* Share */}
        <div className="flex items-center gap-2">
          <span className="mr-1 text-[13.5px] font-medium text-black">
            Share :
          </span>
          {[
            { label: "Facebook", Icon: Facebook },
            { label: "Twitter", Icon: Twitter },
            { label: "LinkedIn", Icon: Linkedin },
            { label: "Share", Icon: Share2 },
          ].map(({ label, Icon }) => (
            <a
              key={label}
              href="#share"
              aria-label={`Share on ${label}`}
              className="flex h-[40px] w-[40px] items-center justify-center rounded-full border border-[#e9e9e9] text-black transition-colors hover:border-[#f03333] hover:bg-[#f03333] hover:text-white"
            >
              <Icon className="h-3.5 w-3.5" />
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
