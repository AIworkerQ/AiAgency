import {
  Bot,
  Brain,
  Building2,
  Factory,
  FileText,
  GraduationCap,
  Headphones,
  Heart,
  Landmark,
  Mail,
  MessageSquare,
  Scale,
  Search,
  ShoppingCart,
  TrendingUp,
  Truck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export const servicesPage = {
  hero: {
    badge: "Services",
    title: "Custom AI Development",
    description:
      "We build AI systems designed around your business processes—from chatbots to full workflow automation.",
  },
  services: [
    {
      title: "Custom AI Development",
      description:
        "We build AI systems designed around your business processes, trained on your data and integrated with your tools.",
      icon: Bot,
      features: ["Tailored workflows", "Your data, your rules", "Full integration"],
    },
    {
      title: "AI Chatbots",
      description:
        "Smart assistants trained on your website and company knowledge to answer questions instantly.",
      icon: MessageSquare,
      features: ["24/7 availability", "Multi-channel support", "Knowledge base sync"],
    },
    {
      title: "Document Intelligence",
      description:
        "Search thousands of files instantly using AI. Turn PDFs, SOPs, and manuals into searchable knowledge.",
      icon: Search,
      features: ["Instant search", "PDF & doc parsing", "Accurate citations"],
    },
    {
      title: "Email Automation",
      description:
        "Generate, personalize, send, and manage email campaigns automatically with quality verification.",
      icon: Mail,
      features: ["Personalized outreach", "Campaign tracking", "Reply management"],
    },
    {
      title: "Sales Automation",
      description:
        "Automate prospect research, lead qualification, follow-ups, and CRM updates.",
      icon: TrendingUp,
      features: ["Lead research", "CRM integration", "Automated follow-ups"],
    },
    {
      title: "Workflow Automation",
      description:
        "Connect your existing software and automate repetitive tasks across your organization.",
      icon: Workflow,
      features: ["Tool integrations", "Custom triggers", "Process automation"],
    },
    {
      title: "AI Consulting",
      description:
        "Not sure where to start? We'll help you identify the highest-impact AI opportunities.",
      icon: Brain,
      features: ["Strategy sessions", "ROI assessment", "Roadmap planning"],
    },
  ],
};

export const solutionsPage = {
  hero: {
    badge: "Solutions",
    title: "AI Solutions for Real Problems",
    description:
      "Every solution starts with a business problem—not technology. See how AI employees solve everyday challenges.",
  },
  solutions: [
    {
      id: "support",
      title: "Customer Support AI",
      icon: Headphones,
      problem: "Customers ask the same questions every day.",
      solution:
        "An AI assistant answers instantly using your website, documents, FAQs, and knowledge base.",
      benefits: ["Faster support", "Lower support costs", "24/7 availability"],
    },
    {
      id: "sales",
      title: "Sales AI",
      icon: TrendingUp,
      problem: "Sales teams spend hours researching leads and writing emails.",
      solution:
        "AI researches prospects, creates personalized emails, and automates follow-ups.",
      benefits: ["More meetings", "Less manual work", "Better response rates"],
    },
    {
      id: "knowledge",
      title: "Knowledge Assistant",
      icon: Brain,
      problem: "Company knowledge is scattered across dozens of tools and folders.",
      solution:
        "AI unifies your documents, wikis, and SOPs into one intelligent searchable assistant.",
      benefits: ["One source of truth", "Faster onboarding", "Reduced repeat questions"],
    },
    {
      id: "documents",
      title: "Document Intelligence",
      icon: FileText,
      problem: "Employees waste time searching for information.",
      solution: "AI searches all your documents in seconds with accurate, cited answers.",
      benefits: ["Faster decisions", "Better productivity", "One searchable knowledge base"],
    },
    {
      id: "email",
      title: "Email Automation",
      icon: Mail,
      problem: "Outreach emails are repetitive and time-consuming to personalize.",
      solution:
        "AI generates personalized emails, verifies quality, sends campaigns, and tracks replies.",
      benefits: ["Higher open rates", "Less manual writing", "Automated follow-ups"],
    },
    {
      id: "workflow",
      title: "Workflow Automation",
      icon: Workflow,
      problem: "Teams lose hours on manual data entry and repetitive tasks.",
      solution:
        "AI connects your tools and automates workflows—from CRM updates to report generation.",
      benefits: ["Fewer errors", "Hours saved daily", "Seamless integrations"],
    },
  ],
};

export type IndustryDetail = {
  name: string;
  description: string;
  useCases: string[];
  icon: LucideIcon;
};

export const industriesPage = {
  hero: {
    badge: "Industries",
    title: "Industries We Help",
    description:
      "We build AI solutions tailored to the unique workflows, compliance needs, and challenges of every sector.",
  },
  industries: [
    {
      name: "Healthcare",
      description:
        "Streamline patient inquiries, internal knowledge access, and administrative workflows while maintaining compliance.",
      useCases: ["Patient FAQ automation", "Policy lookup", "Appointment scheduling"],
      icon: Heart,
    },
    {
      name: "Legal",
      description:
        "Search case files, contracts, and legal precedents instantly. Automate client intake and document review.",
      useCases: ["Document search", "Client intake bots", "Contract summarization"],
      icon: Scale,
    },
    {
      name: "Education",
      description:
        "Help students and staff find answers from course materials, policies, and institutional knowledge.",
      useCases: ["Student support bots", "Course material search", "Admin automation"],
      icon: GraduationCap,
    },
    {
      name: "Manufacturing",
      description:
        "Give teams instant access to SOPs, safety manuals, and production documentation on the floor.",
      useCases: ["SOP lookup", "Safety compliance", "Maintenance guides"],
      icon: Factory,
    },
    {
      name: "Finance",
      description:
        "Automate client inquiries, compliance document search, and internal knowledge management.",
      useCases: ["Client support", "Compliance search", "Report generation"],
      icon: Landmark,
    },
    {
      name: "Real Estate",
      description:
        "Answer property inquiries, search listings and documents, and automate lead follow-ups.",
      useCases: ["Property FAQ bots", "Lead nurturing", "Document search"],
      icon: Building2,
    },
    {
      name: "Logistics",
      description:
        "Automate shipment inquiries, route documentation search, and internal operations support.",
      useCases: ["Tracking inquiries", "Ops documentation", "Vendor communication"],
      icon: Truck,
    },
    {
      name: "E-commerce",
      description:
        "Handle product questions, order status, and returns—24/7 without adding headcount.",
      useCases: ["Product support", "Order tracking", "Returns automation"],
      icon: ShoppingCart,
    },
    {
      name: "Construction",
      description:
        "Give field teams instant access to blueprints, specs, safety docs, and project knowledge.",
      useCases: ["Spec lookup", "Safety compliance", "Project documentation"],
      icon: Building2,
    },
    {
      name: "Startups",
      description:
        "Scale support and operations without scaling headcount. Move fast with AI from day one.",
      useCases: ["Lean support teams", "Knowledge bases", "Sales automation"],
      icon: TrendingUp,
    },
    {
      name: "Government",
      description:
        "Help citizens find information, navigate services, and access public documentation efficiently.",
      useCases: ["Citizen inquiries", "Policy search", "Form assistance"],
      icon: Landmark,
    },
    {
      name: "Custom Businesses",
      description:
        "Every business is unique. We design AI solutions around your specific workflows and data.",
      useCases: ["Custom workflows", "Bespoke integrations", "Tailored AI agents"],
      icon: Users,
    },
  ] satisfies IndustryDetail[],
};

export const caseStudiesPage = {
  hero: {
    badge: "Case Studies",
    title: "Real Results for Real Businesses",
    description:
      "See how companies across industries use AI employees to save time, reduce costs, and scale operations.",
  },
  studies: [
    {
      company: "NovaTech SaaS",
      industry: "Technology",
      challenge: "Support team overwhelmed with 500+ repetitive tickets per week.",
      solution: "AI Customer Support agent trained on docs, FAQs, and product knowledge.",
      results: ["70% reduction in ticket volume", "24/7 instant responses", "3-week deployment"],
      metric: "70%",
      metricLabel: "fewer support tickets",
    },
    {
      company: "ScaleFlow Logistics",
      industry: "Logistics",
      challenge: "Drivers and ops staff couldn't find SOPs and safety documents quickly.",
      solution: "Document Intelligence AI searching 2,000+ files across departments.",
      results: ["Search time: 15 min → 10 sec", "Improved compliance", "Unified knowledge base"],
      metric: "10 sec",
      metricLabel: "average search time",
    },
    {
      company: "Vertex Legal Group",
      industry: "Legal",
      challenge: "Associates spent hours searching contracts and case precedents.",
      solution: "Knowledge Assistant with secure document search and summarization.",
      results: ["5+ hours saved per associate weekly", "Faster client turnaround", "Secure & private"],
      metric: "5+ hrs",
      metricLabel: "saved per week",
    },
    {
      company: "CloudPeak E-commerce",
      industry: "E-commerce",
      challenge: "Sales team manually researched leads and wrote outreach emails.",
      solution: "Sales AI for prospect research, personalized emails, and CRM updates.",
      results: ["3x more meetings booked", "60% less manual research", "Higher reply rates"],
      metric: "3x",
      metricLabel: "more meetings",
    },
    {
      company: "DataForge Manufacturing",
      industry: "Manufacturing",
      challenge: "Floor workers lacked instant access to machine manuals and SOPs.",
      solution: "AI Knowledge Assistant accessible via mobile for on-floor queries.",
      results: ["Instant SOP access", "Reduced downtime", "Better safety compliance"],
      metric: "40%",
      metricLabel: "less downtime",
    },
    {
      company: "PulseAI Healthcare",
      industry: "Healthcare",
      challenge: "Staff spent too much time answering repetitive patient and policy questions.",
      solution: "AI assistant for patient FAQs and internal HR/policy lookup.",
      results: ["50% fewer internal inquiries", "Faster patient responses", "HIPAA-aware design"],
      metric: "50%",
      metricLabel: "fewer inquiries",
    },
  ],
};

export const pricingPage = {
  hero: {
    badge: "Pricing",
    title: "Simple, Transparent Pricing",
    description:
      "Every business is different. Choose a starting point—we'll tailor the final scope to your needs during a free consultation.",
  },
  plans: [
    {
      name: "Starter",
      price: "$2,500",
      period: "starting",
      description: "Perfect for small teams testing their first AI employee.",
      features: [
        "1 AI agent (chatbot or assistant)",
        "Up to 500 documents indexed",
        "Website or Slack integration",
        "2-week deployment",
        "30 days post-launch support",
      ],
      highlighted: false,
      cta: "Get Started",
    },
    {
      name: "Growth",
      price: "$7,500",
      period: "starting",
      description: "For growing businesses ready to automate multiple workflows.",
      features: [
        "Up to 3 AI agents",
        "Unlimited document indexing",
        "Multi-channel integrations",
        "CRM & email automation",
        "3-week deployment",
        "90 days post-launch support",
        "Monthly optimization",
      ],
      highlighted: true,
      cta: "Most Popular",
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "",
      description: "Full-scale AI deployment for large teams and complex workflows.",
      features: [
        "Unlimited AI agents",
        "Custom integrations & APIs",
        "Dedicated account manager",
        "SLA & priority support",
        "Security audit & compliance",
        "Ongoing training & updates",
        "White-label options",
      ],
      highlighted: false,
      cta: "Contact Sales",
    },
  ],
  note: "All plans include a free consultation. Final pricing depends on scope, integrations, and data complexity.",
  includes: [
    "Free strategy consultation",
    "Custom training on your data",
    "Secure deployment & handoff",
    "Documentation & team onboarding",
  ],
};

export const aboutPage = {
  hero: {
    badge: "About Us",
    title: "Building Practical AI for Real Businesses",
    description:
      "We believe AI should solve business problems—not create more complexity.",
  },
  mission: [
    "Our mission is to help companies automate repetitive work, improve productivity, and unlock the value of their data through custom AI solutions.",
    "From intelligent chatbots to enterprise knowledge assistants and workflow automation, we build AI systems that integrate seamlessly with your business.",
    "We focus on reliability, security, and measurable business outcomes.",
  ],
  values: [
    {
      title: "Business First",
      description: "We start with your problems, not the technology. Every solution is designed around real workflows.",
    },
    {
      title: "Reliability",
      description: "Our AI searches your documents before answering, reducing hallucinations and incorrect responses.",
    },
    {
      title: "Security",
      description: "Your data stays private. We follow best practices for encryption, access control, and compliance.",
    },
    {
      title: "Measurable Impact",
      description: "We track outcomes—time saved, tickets reduced, response times improved—not just features shipped.",
    },
  ],
};

export const contactPage = {
  hero: {
    badge: "Contact",
    title: "Let's Build Your AI Solution",
    description:
      "Tell us about your business, and we'll recommend the right AI approach.",
  },
  budgetOptions: [
    "Under $5,000",
    "$5,000 – $15,000",
    "$15,000 – $50,000",
    "$50,000+",
    "Not sure yet",
  ],
  timelineOptions: [
    "ASAP (within 2 weeks)",
    "1–2 months",
    "3–6 months",
    "Just exploring",
  ],
};

export const faqPage = {
  hero: {
    badge: "FAQ",
    title: "Frequently Asked Questions",
    description:
      "Everything you need to know about building AI employees for your business.",
  },
  faqs: [
    {
      question: "What is an AI employee?",
      answer:
        "An AI employee is a custom AI agent trained on your business data and integrated with your tools. It can answer questions, search documents, send emails, and complete tasks—working 24/7 without breaks.",
    },
    {
      question: "How long does it take to build an AI solution?",
      answer:
        "Most projects are ready within 2–4 weeks, depending on complexity, integrations, and data volume. Enterprise deployments with multiple agents may take 6–8 weeks.",
    },
    {
      question: "Do I need technical knowledge to use it?",
      answer:
        "No. We design simple interfaces for everyday users. Your team can interact with AI employees through chat, email, or your existing tools—no coding required.",
    },
    {
      question: "Is my business data secure?",
      answer:
        "Yes. Your data stays private and is never used to train public models. We implement encryption, access controls, and can work within your compliance requirements (HIPAA, SOC 2, etc.).",
    },
    {
      question: "What tools can AI connect to?",
      answer:
        "We integrate with websites, PDFs, Google Drive, Gmail, Slack, Notion, CRMs, WhatsApp, databases, and custom APIs. If your tool has an API, we can likely connect to it.",
    },
    {
      question: "How much does it cost?",
      answer:
        "Projects start at $2,500 for a single AI agent. Growth and enterprise packages scale based on the number of agents, integrations, and support level. Book a free consultation for a custom quote.",
    },
    {
      question: "What if the AI gives wrong answers?",
      answer:
        "Our AI searches your documents before answering (RAG architecture), which significantly reduces incorrect responses. We also implement confidence thresholds, human handoff, and continuous improvement after launch.",
    },
    {
      question: "Do you provide ongoing support?",
      answer:
        "Yes. All plans include post-launch support. We continuously monitor, optimize, and improve your AI based on real usage and feedback.",
    },
    {
      question: "Can I start with one use case and expand later?",
      answer:
        "Absolutely. Most clients start with one AI employee (e.g., customer support) and expand to sales, knowledge, or workflow automation as they see results.",
    },
    {
      question: "How do I get started?",
      answer:
        "Book a free consultation. We'll discuss your business challenges, recommend the right AI approach, and provide a clear proposal with timeline and pricing.",
    },
  ],
};

export const blogPage = {
  hero: {
    badge: "Blog",
    title: "AI Insights & Guides",
    description:
      "Practical articles on AI automation, business productivity, and building AI employees.",
  },
  posts: [
    {
      slug: "what-is-an-ai-employee",
      title: "What Is an AI Employee? A Complete Guide for Business Owners",
      excerpt:
        "Learn how AI employees differ from chatbots, what they can do, and how businesses are using them to automate work.",
      category: "Guide",
      date: "Jun 15, 2026",
      readTime: "8 min read",
    },
    {
      slug: "reduce-customer-support-costs-with-ai",
      title: "How to Reduce Customer Support Costs by 70% with AI",
      excerpt:
        "A step-by-step look at how companies automate repetitive support tickets while improving response times.",
      category: "Case Study",
      date: "Jun 10, 2026",
      readTime: "6 min read",
    },
    {
      slug: "document-search-ai-guide",
      title: "Turning Thousands of PDFs Into a Searchable Knowledge Base",
      excerpt:
        "Why document intelligence is the fastest ROI AI project for most businesses—and how to implement it.",
      category: "Tutorial",
      date: "Jun 5, 2026",
      readTime: "10 min read",
    },
    {
      slug: "sales-automation-with-ai",
      title: "Sales Automation: How AI Writes Better Emails Than Your Team",
      excerpt:
        "Personalized outreach at scale—how AI researches leads and crafts emails that get replies.",
      category: "Sales",
      date: "May 28, 2026",
      readTime: "7 min read",
    },
    {
      slug: "ai-security-best-practices",
      title: "AI Security: Keeping Your Business Data Private",
      excerpt:
        "What to look for in an AI provider, how RAG works, and why your data should never train public models.",
      category: "Security",
      date: "May 20, 2026",
      readTime: "9 min read",
    },
    {
      slug: "choosing-right-ai-solution",
      title: "Chatbot vs. Knowledge Assistant vs. Workflow AI: Which Do You Need?",
      excerpt:
        "Not all AI is the same. Here's how to pick the right solution for your biggest business pain point.",
      category: "Guide",
      date: "May 12, 2026",
      readTime: "5 min read",
    },
  ],
};

export const privacyPage = {
  hero: {
    badge: "Legal",
    title: "Privacy Policy",
    description: "Last updated: June 1, 2026",
  },
  sections: [
    {
      title: "Information We Collect",
      content:
        "We collect information you provide directly, such as your name, company, email address, and business details when you fill out our contact form or book a consultation. We may also collect usage data when you interact with our website.",
    },
    {
      title: "How We Use Your Information",
      content:
        "We use your information to respond to inquiries, provide our services, improve our website, and communicate with you about our AI solutions. We do not sell your personal information to third parties.",
    },
    {
      title: "Data Security",
      content:
        "We implement industry-standard security measures including encryption, access controls, and secure data storage. For client AI projects, your business data is kept private and is never used to train public AI models.",
    },
    {
      title: "Third-Party Services",
      content:
        "We may use third-party services for analytics, email delivery, and hosting. These providers are bound by their own privacy policies and data processing agreements.",
    },
    {
      title: "Your Rights",
      content:
        "You have the right to access, correct, or delete your personal information. Contact us at hello@agentai.com to exercise these rights.",
    },
    {
      title: "Contact Us",
      content:
        "If you have questions about this Privacy Policy, please contact us at hello@agentai.com.",
    },
  ],
};

export const termsPage = {
  hero: {
    badge: "Legal",
    title: "Terms of Service",
    description: "Last updated: June 1, 2026",
  },
  sections: [
    {
      title: "Acceptance of Terms",
      content:
        "By accessing or using AgentAI's website and services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.",
    },
    {
      title: "Services",
      content:
        "AgentAI provides custom AI development, consulting, and related services. Specific deliverables, timelines, and pricing are defined in individual project agreements or statements of work.",
    },
    {
      title: "Client Responsibilities",
      content:
        "Clients are responsible for providing accurate information, necessary access to systems and data, and timely feedback during project development. Delays in client deliverables may affect project timelines.",
    },
    {
      title: "Intellectual Property",
      content:
        "Upon full payment, clients receive ownership of custom AI solutions built specifically for their business. AgentAI retains rights to general methodologies, frameworks, and pre-existing tools used in development.",
    },
    {
      title: "Confidentiality",
      content:
        "Both parties agree to keep confidential any proprietary or sensitive information shared during the engagement. This includes business data, technical specifications, and project details.",
    },
    {
      title: "Limitation of Liability",
      content:
        "AgentAI's liability is limited to the amount paid for services under the applicable agreement. We are not liable for indirect, incidental, or consequential damages arising from use of our services.",
    },
    {
      title: "Contact",
      content:
        "For questions about these Terms, contact us at hello@agentai.com.",
    },
  ],
};
