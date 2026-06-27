import { getDb } from "@/lib/mongodb";
import { blogPage, caseStudiesPage } from "@/lib/page-content";
import { testimonials as staticTestimonials } from "@/lib/agency/data";
import type { BlogPost, CaseStudy, Testimonial } from "@/lib/types";

export type BlogPostDisplay = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
  fromDb: boolean;
};

export type CaseStudyDisplay = {
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  metric: string;
  metricLabel: string;
  fromDb: boolean;
};

export type TestimonialDisplay = {
  author: string;
  role: string;
  company: string;
  quote: string;
  metric?: string;
  metricLabel?: string;
};

const staticPostContent: Record<string, string[]> = {
  "what-is-an-ai-employee": [
    "An AI employee is more than a chatbot. It's a custom AI agent trained on your business data, integrated with your tools, and designed to complete real work—not just answer generic questions.",
    "Unlike off-the-shelf chatbots, AI employees search your documents before responding, connect to your CRM and email, and automate workflows end-to-end.",
    "Businesses use AI employees for customer support, sales outreach, document search, HR inquiries, and internal knowledge management—saving teams hours every day.",
  ],
  "reduce-customer-support-costs-with-ai": [
    "Most support teams spend 60–70% of their time on repetitive questions that could be answered instantly by an AI trained on your knowledge base.",
    "By deploying a Customer Support AI, companies typically see a 50–70% reduction in ticket volume within the first month.",
    "The key is training the AI on your actual docs, FAQs, and past tickets—so answers are accurate and on-brand.",
  ],
  "document-search-ai-guide": [
    "Document intelligence is often the fastest ROI AI project because every business already has the problem: information buried in PDFs, folders, and shared drives.",
    "With RAG (Retrieval-Augmented Generation), AI searches your files and cites the source—reducing hallucinations and building trust.",
    "Implementation typically takes 2–3 weeks and works across PDFs, Word docs, Notion pages, Google Drive, and more.",
  ],
  "sales-automation-with-ai": [
    "Sales teams lose hours researching leads on LinkedIn, company websites, and news—before writing a single email.",
    "Sales AI automates prospect research, drafts personalized outreach, and schedules follow-ups based on engagement.",
    "Companies using Sales AI report 2–3x more meetings booked with significantly less manual effort.",
  ],
  "ai-security-best-practices": [
    "Your business data should never be used to train public AI models. Always ask your provider about data isolation and retention policies.",
    "RAG architecture keeps your data in your control—the AI retrieves from your documents at query time rather than memorizing sensitive information.",
    "Look for providers offering encryption at rest and in transit, role-based access control, and compliance support (HIPAA, SOC 2).",
  ],
  "choosing-right-ai-solution": [
    "Start with your biggest pain point. If support is drowning in tickets, begin with Customer Support AI. If sales is slow, try Sales AI.",
    "Chatbots handle conversations. Knowledge assistants handle search. Workflow AI handles automation. Many businesses need all three—but start with one.",
    "A free consultation can help you identify which AI employee delivers the fastest ROI for your specific situation.",
  ],
};

function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function mapBlogPost(post: BlogPost): BlogPostDisplay {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: formatDate(post.createdAt),
    readTime: post.readTime,
    content: post.content,
    fromDb: true,
  };
}

function mapStaticBlogPost(
  post: (typeof blogPage.posts)[number]
): BlogPostDisplay {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    category: post.category,
    date: post.date,
    readTime: post.readTime,
    content: staticPostContent[post.slug] ?? [post.excerpt],
    fromDb: false,
  };
}

export async function getPublishedBlogPosts(): Promise<BlogPostDisplay[]> {
  try {
    const db = await getDb();
    const posts = await db
      .collection<BlogPost>("blogs")
      .find({ published: true })
      .sort({ createdAt: -1 })
      .toArray();

    if (posts.length > 0) {
      return posts.map(mapBlogPost);
    }
  } catch (error) {
    console.error("Failed to fetch blog posts from DB:", error);
  }

  return blogPage.posts.map(mapStaticBlogPost);
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostDisplay | null> {
  try {
    const db = await getDb();
    const post = await db
      .collection<BlogPost>("blogs")
      .findOne({ slug, published: true });

    if (post) return mapBlogPost(post);
  } catch (error) {
    console.error("Failed to fetch blog post from DB:", error);
  }

  const staticPost = blogPage.posts.find((p) => p.slug === slug);
  if (!staticPost) return null;
  return mapStaticBlogPost(staticPost);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const slugs = new Set<string>();

  try {
    const db = await getDb();
    const dbSlugs = await db
      .collection<BlogPost>("blogs")
      .find({ published: true })
      .project({ slug: 1 })
      .toArray();
    dbSlugs.forEach((p) => slugs.add(p.slug));
  } catch {
    // fall through to static slugs
  }

  blogPage.posts.forEach((p) => slugs.add(p.slug));
  return Array.from(slugs);
}

export async function getPublishedCaseStudies(): Promise<CaseStudyDisplay[]> {
  try {
    const db = await getDb();
    const studies = await db
      .collection<CaseStudy>("caseStudies")
      .find({ published: true })
      .sort({ createdAt: -1 })
      .toArray();

    if (studies.length > 0) {
      return studies.map((s) => ({
        company: s.company,
        industry: s.industry,
        challenge: s.challenge,
        solution: s.solution,
        results: s.results,
        metric: s.metric,
        metricLabel: s.metricLabel,
        fromDb: true,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch case studies from DB:", error);
  }

  return caseStudiesPage.studies.map((s) => ({ ...s, fromDb: false }));
}

export async function getPublishedTestimonials(): Promise<TestimonialDisplay[]> {
  try {
    const db = await getDb();
    const items = await db
      .collection<Testimonial>("testimonials")
      .find({ published: true })
      .sort({ createdAt: -1 })
      .toArray();

    if (items.length > 0) {
      return items.map((t) => ({
        author: t.name,
        role: t.role ?? "",
        company: t.company ?? "",
        quote: t.quote,
        metric: t.metric,
        metricLabel: t.metricLabel,
      }));
    }
  } catch (error) {
    console.error("Failed to fetch testimonials from DB:", error);
  }

  return staticTestimonials.map((t) => ({
    author: t.author,
    role: t.role,
    company: t.company,
    quote: t.quote,
    metric: t.metric,
    metricLabel: t.metricLabel,
  }));
}
