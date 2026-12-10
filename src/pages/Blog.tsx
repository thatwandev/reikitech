import { Link, useSearchParams } from "react-router-dom";
import { SiteLayout } from "@/components/SiteLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { usePageMeta } from "@/hooks/use-page-meta";
import {
  BLOG_CATEGORIES,
  formatPostDate,
  formatReadTime,
  getPublishedPosts,
  type BlogCategory,
} from "@/lib/blog";

const FILTERS = ["All", ...BLOG_CATEGORIES] as const;
type Filter = (typeof FILTERS)[number];

const isCategory = (value: string | null): value is BlogCategory =>
  !!value && (BLOG_CATEGORIES as readonly string[]).includes(value);

const Blog = () => {
  const [params, setParams] = useSearchParams();
  const requested = params.get("category");
  const active: Filter = isCategory(requested) ? requested : "All";
  const posts = getPublishedPosts().filter((post) => active === "All" || post.category === active);

  usePageMeta(
    "Blog | Reiki Consulting",
    "Posts on upskilling, education, business, and AI.",
  );

  const select = (filter: Filter) => {
    if (filter === "All") {
      setParams({});
      return;
    }
    setParams({ category: filter });
  };

  return (
    <SiteLayout>
      <section className="pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="container mx-auto px-6 md:px-10">
          <div className="max-w-6xl mx-auto">
            <p className="eyebrow mb-3">Reiki Consulting</p>
            <h1 className="font-display text-5xl md:text-7xl mb-6">Blog</h1>
            <p className="font-serif-display italic text-lg md:text-2xl text-muted-foreground max-w-2xl">
              Posts on upskilling, education, business, and AI.
            </p>

            <div className="flex flex-wrap gap-2 mt-10 mb-10" role="group" aria-label="Filter by category">
              {FILTERS.map((filter) => {
                const selected = filter === active;
                return (
                  <Button
                    key={filter}
                    type="button"
                    variant={selected ? "default" : "outline"}
                    aria-pressed={selected}
                    onClick={() => select(filter)}
                    className="rounded-none h-9 px-3.5 tracking-[0.18em] uppercase text-[11px]"
                  >
                    {filter}
                  </Button>
                );
              })}
            </div>

            {posts.length === 0 ? (
              <div className="border border-border px-6 py-16 text-center" role="status">
                <p className="font-serif-display italic text-xl md:text-2xl text-muted-foreground">
                  {active === "All" ? "No posts yet." : "No posts in this category yet."}
                </p>
              </div>
            ) : (
              <ul className="grid sm:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <Card className="h-full rounded-none border-border bg-card shadow-none transition-colors group-hover:border-primary">
                        <CardHeader className="space-y-4">
                          <div className="flex items-center justify-between gap-3">
                            <span className="eyebrow">{post.category}</span>
                            <span className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                              {formatReadTime(post.readTimeMinutes)}
                            </span>
                          </div>
                          <CardTitle className="font-display text-3xl md:text-4xl font-normal tracking-wide leading-none group-hover:text-primary transition-colors">
                            {post.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <p className="text-[11px] tracking-[0.16em] uppercase text-muted-foreground">
                            <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                          </p>
                          <CardDescription className="text-base text-foreground/75 font-light leading-relaxed">
                            {post.excerpt}
                          </CardDescription>
                        </CardContent>
                      </Card>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
};

export default Blog;
