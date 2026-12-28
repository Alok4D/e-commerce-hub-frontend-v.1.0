import TopHeader from "@/app/(home)/_components/TopHeader";
import MainHeader from "@/app/(home)/_components/MainHeader";
// import Footer from "@/app/(home)/_components/Footer";
import ElehausFooter from "@/app/(home)/_components/ElehausFooter";
import BlogBreadcrumb from "@/app/blog/_components/BlogBreadcrumb";
import BlogSidebar from "@/app/blog/_components/BlogSidebar";
import { getBlogPostBySlug } from "@/app/blog/_components/blogData";
import SinglePostHeader from "./_components/SinglePostHeader";
import SinglePostBody from "./_components/SinglePostBody";
import SinglePostNavigation from "./_components/SinglePostNavigation";
import SinglePostComments from "./_components/SinglePostComments";

interface BlogPostDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function BlogPostDetailPage({
  params,
}: BlogPostDetailPageProps) {
  const { slug } = await params;
  const { post, prevPost, nextPost } = getBlogPostBySlug(slug);
  const primaryCategory = post.categories[0] || "Backpack";

  return (
    <div className="min-h-screen bg-white font-poppins text-[#636363]">
      <TopHeader />
      <MainHeader />

      <BlogBreadcrumb
        items={[
          { label: "Home", href: "/" },
          {
            label: primaryCategory,
            href: `/blog?category=${encodeURIComponent(primaryCategory)}`,
          },
          { label: post.title },
        ]}
      />

      <main className="mx-auto max-w-[1440px] px-4 pb-20 sm:px-6 lg:px-8">
        {/* Centered Categories, 50px Title, Author/Comment Meta & Full-Width Hero Image */}
        <SinglePostHeader post={post} />

        {/* 2-Column Layout: Left Sidebar (3 cols) + Right Post Content (9 cols) */}
        <div className="grid grid-cols-1 gap-9 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <BlogSidebar activeCategory={primaryCategory} />
          </div>

          <div className="order-1 lg:order-2 lg:col-span-9 lg:pl-[20px]">
            <SinglePostBody post={post} />
            <SinglePostNavigation prevPost={prevPost} nextPost={nextPost} />
            <SinglePostComments initialComments={post.initialComments} />
          </div>
        </div>
      </main>

      {/* <Footer /> */}
      <ElehausFooter />
    </div>
  );
}
