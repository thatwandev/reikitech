import type { Components } from "react-markdown";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { SiteLayout } from "@/components/SiteLayout";
import { usePageMeta } from "@/hooks/use-page-meta";
import { formatPostDate, formatReadTime, getPostBySlug } from "@/lib/blog";

const markdownComponents: Components = {
  a: ({ href, children }) => {
    if (href && href.startsWith("/")) {
      return <Link to={href}>{children}</Link>;
    }
    const external = typeof href === "string" && /^https?:\/\//.test(href);
    return (
      <a href={href} {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}>
        {children}
      </a>
    );
  },
};

const BlogPost = () => {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : undefined;

  usePageMeta(
    post ? `${post.title} | Reiki Consulting` : "Post not found | Reiki Consulting",
    post ? post.excerpt : "That post is not available.",
  );

  return (
    <SiteLayout>
      <article className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-3xl mx-auto">
            <Link
              to="/blog"
              className="inline-block mb-10 text-xs tracking-[0.2em] uppercase text-foreground/70 hover:text-primary transition-colors"
            >
              Back to blog
            </Link>

            {post ? (
              <>
                <h1 className="font-display text-5xl md:text-7xl leading-[0.95] mb-6">{post.title}</h1>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[11px] tracking-[0.18em] uppercase text-muted-foreground">
                  <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                  <span className="border border-primary/50 text-primary px-2.5 py-1">{post.category}</span>
                  <span>{formatReadTime(post.readTimeMinutes)}</span>
                </div>
                <div className="blog-prose prose prose-neutral max-w-none mt-10 dark:prose-invert prose-headings:font-normal prose-headings:tracking-normal prose-a:text-primary prose-headings:text-foreground prose-p:text-foreground/80 prose-code:before:content-none prose-code:after:content-none">
                  <ReactMarkdown skipHtml components={markdownComponents}>
                    {post.body}
                  </ReactMarkdown>
                </div>
              </>
            ) : (
              <>
                <h1 className="font-display text-5xl md:text-7xl mb-6">Post not found</h1>
                <p className="font-serif-display italic text-xl text-muted-foreground">That post is not available.</p>
              </>
            )}
          </div>
        </div>
      </article>
    </SiteLayout>
  );
};

export default BlogPost;
