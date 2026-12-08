"use client";

import React, { useState } from "react";
import { BlogComment } from "@/app/blog/_components/blogData";

interface SinglePostCommentsProps {
  initialComments: BlogComment[];
}

export default function SinglePostComments({
  initialComments,
}: SinglePostCommentsProps) {
  const [comments, setComments] = useState<BlogComment[]>(initialComments);
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [author, setAuthor] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [text, setText] = useState("");
  const [saveInfo, setSaveInfo] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !email.trim() || !text.trim()) {
      setError("Please fill in your Comment, Name, and Email.");
      return;
    }
    setError(null);
    const newComment: BlogComment = {
      id: Date.now(),
      author: author.trim(),
      date: "Just now",
      avatar: "/images/blog/avatar.jpg",
      content: text.trim(),
      replyTo: replyingTo || undefined,
    };
    setComments((prev) => [...prev, newComment]);
    setText("");
    setReplyingTo(null);
    if (!saveInfo) {
      setAuthor("");
      setEmail("");
      setWebsite("");
    }
  };

  return (
    <section id="comments" className="mt-10 font-poppins text-[13px] text-[#636363]">
      {/* Comments List */}
      <h3 className="mb-7 text-[22px] font-semibold text-black">
        {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
      </h3>

      {comments.length > 0 && (
        <div className="mb-12 space-y-7">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="flex items-start gap-5 border-b border-[#e9e9e9] pb-7"
            >
              <img
                src={comment.avatar}
                alt={comment.author}
                className="h-[70px] w-[70px] shrink-0 rounded-full object-cover"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-black">
                      {comment.author}
                      {comment.replyTo && (
                        <span className="ml-2 text-[12px] font-normal text-[#888888]">
                          replied to {comment.replyTo}
                        </span>
                      )}
                    </h4>
                    <time className="mt-0.5 block text-[12px] text-[#999999]">
                      {comment.date}
                    </time>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setReplyingTo(comment.author);
                      document
                        .getElementById("respond")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="cursor-pointer border border-[#e4e4e4] px-3.5 py-1 text-[11.5px] font-medium text-black transition-colors hover:border-[#F03333] hover:bg-[#F03333] hover:text-white"
                  >
                    Reply
                  </button>
                </div>

                <p className="mt-3 text-[13.5px] leading-[1.75] text-[#636363]">
                  {comment.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Leave a Reply Form */}
      <div id="respond">
        <div className="mb-2 flex flex-wrap items-center gap-3">
          <h3 className="text-[22px] font-semibold text-black">
            {replyingTo ? `Reply to ${replyingTo}` : "Leave a Reply"}
          </h3>
          {replyingTo && (
            <button
              type="button"
              onClick={() => setReplyingTo(null)}
              className="cursor-pointer text-[12px] font-medium text-[#F03333] underline"
            >
              Cancel reply
            </button>
          )}
        </div>
        <p className="mb-6 text-[13px] text-[#888888]">
          Your email address will not be published. Required fields are marked{" "}
          <span className="text-[#F03333]">*</span>
        </p>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <textarea
              rows={7}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Your Comment *"
              className="w-full rounded-[4px] border border-[#e4e4e4] bg-white px-5 py-3.5 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Name *"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email *"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
            <input
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="Website"
              className="h-[48px] w-full rounded-[4px] border border-[#e4e4e4] bg-white px-4 text-[13.5px] text-black outline-none transition-colors placeholder:text-[#999999] focus:border-black"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2.5 text-[13px] text-[#636363]">
            <input
              type="checkbox"
              checked={saveInfo}
              onChange={(e) => setSaveInfo(e.target.checked)}
              className="h-4 w-4 accent-black"
            />
            <span>
              Save my name, email, and website in this browser for the next time
              I comment.
            </span>
          </label>

          {error && (
            <p className="text-[12.5px] font-medium text-[#F03333]">{error}</p>
          )}

          <div>
            <button
              type="submit"
              className="h-[50px] cursor-pointer rounded-[4px] bg-black px-9 text-[13px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#f03333]"
            >
              Post Comment
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
