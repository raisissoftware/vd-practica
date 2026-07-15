import { Metadata } from "next";
import { BlogHero } from "@/components/sections/blog/blog-hero";
import { FeaturedArticle } from "@/components/sections/blog/featured-article";
import { BlogGrid } from "@/components/sections/blog/blog-grid";
import { BlogSidebar } from "@/components/sections/blog/blog-sidebar";
import { SuggestTopicBanner } from "@/components/sections/blog/suggest-topic-banner";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Cele mai recente insights digitale | Blog VreauDigitalizare",
  description: "Ghiduri practice, studii de caz și strategii pentru companii care vor să crească prin digitalizare, automatizare business și implementare cloud.",
  alternates: {
    canonical: "https://vreaudigitalizare.eu/blog",
  },
  openGraph: {
    title: "Blog & Insights | VreauDigitalizare",
    description: "Ghiduri practice și strategii de digitalizare pentru IMM-urile din România.",
    url: "https://vreaudigitalizare.eu/blog",
    type: "website",
  }
};

// Data fetching helper (Server-side)
async function getBlogData(searchParams: { page?: string; category?: string; search?: string }) {
  const page = parseInt(searchParams.page || "1");
  const limit = 6;
  const skip = (page - 1) * limit;

  const whereClause: any = { published: true };
  if (searchParams.category) {
    whereClause.category = { slug: searchParams.category };
  }
  if (searchParams.search) {
    whereClause.OR = [
      { title: { contains: searchParams.search, mode: "insensitive" } },
      { excerpt: { contains: searchParams.search, mode: "insensitive" } },
    ];
  }

  // Fetch Featured Post
  const featuredPostRaw = await prisma.post.findFirst({
    where: { published: true, featured: true },
    include: { category: true, author: { select: { name: true, image: true, role: true } } },
    orderBy: { createdAt: "desc" },
  });

  // Fetch paginated posts
  const [postsRaw, totalCount, totalPublishedCount] = await Promise.all([
    prisma.post.findMany({
      where: whereClause,
      include: { category: true, author: { select: { name: true, image: true } } },
      orderBy: { createdAt: "desc" },
      skip,
      take: limit,
    }),
    prisma.post.count({ where: whereClause }),
    prisma.post.count({ where: { published: true } }),
  ]);

  // Fetch popular posts (top 3 by views)
  const popularPostsRaw = await prisma.post.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: { views: "desc" },
    take: 3,
  });

  // Fetch categories for sidebar
  const categoriesRaw = await prisma.category.findMany({
    orderBy: { articleCount: "desc" },
  });

  // Format data
  const formatPost = (p: any) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || "",
    coverImage: p.imageUrl || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    category: p.category?.name || "General",
    publishedAt: p.createdAt.toISOString(),
    readingTime: p.readingTime,
    author: {
      name: p.author?.name || "Echipa",
      image: p.author?.image || null,
    },
  });

  const formatPopularPost = (p: any) => ({
    slug: p.slug,
    title: p.title,
    coverImage: p.imageUrl || "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    publishedAt: p.createdAt.toISOString(),
  });

  return {
    featuredPost: featuredPostRaw ? formatPost(featuredPostRaw) : null,
    posts: postsRaw.map(formatPost),
    popularPosts: popularPostsRaw.map(formatPopularPost),
    categories: categoriesRaw.map(c => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      articleCount: c.articleCount
    })),
    totalPublishedCount,
    pagination: {
      total: totalCount,
      pages: Math.ceil(totalCount / limit),
      currentPage: page,
    }
  };
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: { page?: string; category?: string; search?: string };
}) {
  const data = await getBlogData(searchParams);

  // JSON-LD Generation
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Blog & Insights | VreauDigitalizare",
    "description": "Ghiduri practice pentru digitalizarea IMM-urilor.",
    "publisher": {
      "@type": "Organization",
      "name": "VreauDigitalizare"
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <main className="flex min-h-screen flex-col w-full bg-slate-50/50 dark:bg-background">
        <BlogHero />
        
        <div className="py-16 md:py-24">
          <div className="container max-w-7xl mx-auto px-4 md:px-6">
            
            {/* ── Featured Post ── */}
            {(!searchParams.page || searchParams.page === "1") && !searchParams.search && !searchParams.category && (
              <FeaturedArticle post={data.featuredPost} />
            )}

            <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
              
              {/* ── Main Content Grid ── */}
              <div className="space-y-12">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-6">
                  <div>
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                      {searchParams.search 
                        ? `Rezultate căutare: "${searchParams.search}"`
                        : searchParams.category
                        ? `Articole din categoria "${data.categories.find(c => c.slug === searchParams.category)?.name || searchParams.category}"`
                        : "Articole recomandate"
                      }
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      {searchParams.search || searchParams.category
                        ? `Am găsit ${data.pagination.total} articole`
                        : "Cele mai noi și relevante materiale pentru business-ul tău."
                      }
                    </p>
                  </div>
                </div>

                <BlogGrid 
                  key={`${searchParams.category || ""}_${searchParams.search || ""}`}
                  posts={data.posts}
                  category={searchParams.category || ""}
                  search={searchParams.search || ""}
                  initialHasMore={data.pagination.currentPage < data.pagination.pages}
                />
              </div>

              {/* ── Sidebar ── */}
              <div>
                <BlogSidebar 
                  categories={data.categories} 
                  totalPublishedCount={data.totalPublishedCount}
                  popularPosts={data.popularPosts}
                />
              </div>
              
            </div>
          </div>
        </div>

        {/* ── Bottom Suggestion Banner ── */}
        <SuggestTopicBanner />
      </main>
    </>
  );
}

