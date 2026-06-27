import {
  Bot,
  Brain,
  Building2,
  Database,
  FileText,
  Globe,
  Headphones,
  Mail,
  MessageSquare,
  Search,
  Shield,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const siteConfig = {
  name: "AgentAI",
  tagline: "Build AI Employees for Your Business",
  description:
    "Automate repetitive work with custom AI agents that understand your business, answer questions, search documents, send emails, and complete tasks.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://agentai.com",
  email: "hello@agentai.com",
  linkedin: "https://linkedin.com/company/agentai",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Tools", href: "/tools" },
  { label: "Industries", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const heroFlowSteps = [
  { label: "Customer asks", icon: MessageSquare },
  { label: "AI searches company knowledge", icon: Search },
  { label: "AI thinks", icon: Brain },
  { label: "AI replies", icon: Bot },
  { label: "Task completed", icon: Zap },
];

export const heroStats = [
  { value: "70%", label: "Less manual work" },
  { value: "24/7", label: "Always on" },
  { value: "2–4 wk", label: "Typical launch" },
  { value: "11+", label: "Integrations" },
];

export const metricHighlights = [
  { value: "70%", label: "Manual work reduced", sub: "on repetitive tasks" },
  { value: "24/7", label: "Availability", sub: "no breaks or downtime" },
  { value: "<3s", label: "Document search", sub: "across thousands of files" },
  { value: "3×", label: "Faster responses", sub: "vs. manual support" },
  { value: "2–4 wk", label: "Time to launch", sub: "most projects" },
];

export const trustedCompanies = [
  "NovaTech",
  "ScaleFlow",
  "Vertex Labs",
  "CloudPeak",
  "DataForge",
  "PulseAI",
];

export type AIEmployee = {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
};

export const aiEmployees: AIEmployee[] = [
  {
    title: "AI Customer Support",
    description:
      "Answer customer questions instantly using your website, documents, FAQs, and knowledge base.",
    icon: Headphones,
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  {
    title: "AI Sales Assistant",
    description:
      "Research leads, write personalized emails, follow up automatically, and update your CRM.",
    icon: TrendingUp,
    gradient: "from-violet-500/20 to-purple-500/20",
  },
  {
    title: "AI Knowledge Assistant",
    description:
      "Turn thousands of PDFs, documents, SOPs, and manuals into searchable knowledge.",
    icon: Brain,
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "AI HR Assistant",
    description:
      "Help employees with leave policies, onboarding, documents, and HR questions.",
    icon: Users,
    gradient: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "AI Email Automation",
    description:
      "Generate personalized outreach emails, verify quality, send campaigns, and track replies.",
    icon: Mail,
    gradient: "from-pink-500/20 to-rose-500/20",
  },
  {
    title: "Custom AI Agents",
    description:
      "Need something unique? We'll build an AI solution tailored to your business.",
    icon: Sparkles,
    gradient: "from-indigo-500/20 to-blue-500/20",
  },
];

export const howItWorksSteps = [
  {
    step: "01",
    title: "Tell us your problem",
    description:
      "Book a free consultation and explain your business challenges and goals.",
  },
  {
    step: "02",
    title: "We design your AI solution",
    description:
      "We'll recommend the right AI workflow tailored to your specific needs.",
  },
  {
    step: "03",
    title: "Development",
    description:
      "We build, test, and integrate your AI system with your existing tools.",
  },
  {
    step: "04",
    title: "Launch",
    description:
      "Your AI goes live and starts saving time from day one.",
  },
];

export const integrations = [
  { name: "Website", icon: Globe },
  { name: "PDF", icon: FileText },
  { name: "Excel", icon: FileText },
  { name: "Google Drive", icon: Database },
  { name: "Gmail", icon: Mail },
  { name: "Slack", icon: MessageSquare },
  { name: "Notion", icon: FileText },
  { name: "CRM", icon: Target },
  { name: "WhatsApp", icon: MessageSquare },
  { name: "Database", icon: Database },
  { name: "API", icon: Workflow },
];

export const industries = [
  "Healthcare",
  "Legal",
  "Education",
  "Manufacturing",
  "Finance",
  "Real Estate",
  "Logistics",
  "E-commerce",
  "Construction",
  "Startups",
  "Government",
  "Custom Businesses",
];

export const whyChooseUs = [
  {
    title: "Built Around Your Business",
    description:
      "Every AI solution is customized to your workflows and data.",
    icon: Building2,
  },
  {
    title: "Accurate Responses",
    description:
      "Our AI searches your documents before answering, reducing incorrect responses.",
    icon: Search,
  },
  {
    title: "Secure",
    description: "Your business data stays private and protected.",
    icon: Shield,
  },
  {
    title: "Easy to Use",
    description: "Simple interfaces designed for everyday users.",
    icon: Sparkles,
  },
  {
    title: "Fast Deployment",
    description: "Most projects are ready within a few weeks.",
    icon: Zap,
  },
  {
    title: "Ongoing Support",
    description: "We continuously improve your AI after launch.",
    icon: Headphones,
  },
];

export const problemsSolved = [
  {
    problem: "Customer support takes too much time.",
    solution: "AI answers instantly.",
  },
  {
    problem: "Employees can't find documents.",
    solution: "AI searches everything in seconds.",
  },
  {
    problem: "Sales emails are repetitive.",
    solution: "AI writes personalized emails.",
  },
  {
    problem: "Customers wait too long.",
    solution: "AI replies 24/7.",
  },
  {
    problem: "Too much manual work.",
    solution: "AI automates repetitive tasks.",
  },
];

export const successMetrics = [
  "Reduce manual work by up to 70%",
  "Available 24/7",
  "Instant document search",
  "Faster customer responses",
  "Improved employee productivity",
];

export const footerLinks = {
  company: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  solutions: [
    { label: "Customer Support AI", href: "/solutions#support" },
    { label: "Sales AI", href: "/solutions#sales" },
    { label: "Knowledge Assistant", href: "/solutions#knowledge" },
    { label: "Document Intelligence", href: "/solutions#documents" },
    { label: "Email Automation", href: "/solutions#email" },
    { label: "Workflow Automation", href: "/solutions#workflow" },
  ],
  resources: [
    { label: "AI Tools", href: "/tools" },
    { label: "Blog", href: "/blog" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "FAQ", href: "/faq" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
  ],
};
