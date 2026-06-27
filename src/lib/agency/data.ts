import {
  Bot,
  Calculator,
  ClipboardList,
  FileText,
  Gauge,
  LayoutDashboard,
  MessageSquare,
  Search,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type {
  AgencyTool,
  AgentExample,
  PortalProject,
  ProposalFormData,
  ReadinessQuestion,
  ReadinessResult,
  ROICalculatorInputs,
  ROICalculatorResults,
  SolutionCategory,
  SolutionQuestion,
  SolutionRecommendation,
  SuccessMetric,
  Testimonial,
  WorkflowEdge,
  WorkflowNode,
} from "./types";
import {
  Brain,
  Database,
  Headphones,
  Mail,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

export const agencyTools: AgencyTool[] = [
  {
    slug: "solution-finder",
    title: "AI Solution Finder",
    description: "Answer a few questions and get a personalized AI recommendation.",
    icon: Search,
    badge: "Discovery",
  },
  {
    slug: "roi-calculator",
    title: "ROI Calculator",
    description: "Estimate time and cost savings from AI automation.",
    icon: Calculator,
    badge: "Finance",
  },
  {
    slug: "chat-demo",
    title: "Live AI Chat Demo",
    description: "Experience how an AI employee handles customer inquiries.",
    icon: MessageSquare,
    badge: "Demo",
  },
  {
    slug: "workflow",
    title: "Workflow Visualizer",
    description: "Explore interactive AI automation workflows step by step.",
    icon: Workflow,
    badge: "Process",
  },
  {
    slug: "proposal",
    title: "Proposal Generator",
    description: "Generate a tailored project proposal in seconds.",
    icon: FileText,
    badge: "Sales",
  },
  {
    slug: "readiness",
    title: "AI Readiness Assessment",
    description: "Evaluate your organization's readiness for AI adoption.",
    icon: Gauge,
    badge: "Strategy",
  },
  {
    slug: "portal",
    title: "Client Portal",
    description: "Track project milestones and progress in real time.",
    icon: ClipboardList,
    badge: "Delivery",
  },
  {
    slug: "dashboard",
    title: "AI Agent Dashboard",
    description: "See live examples of AI agents handling real business tasks.",
    icon: LayoutDashboard,
    badge: "Examples",
  },
];

export const solutionQuestions: SolutionQuestion[] = [
  {
    id: "challenge",
    question: "What's your biggest business challenge right now?",
    options: [
      {
        value: "support-volume",
        label: "Too many customer support requests",
        scores: { support: 3, knowledge: 1 },
      },
      {
        value: "sales-outreach",
        label: "Sales outreach is slow and manual",
        scores: { sales: 3, email: 2 },
      },
      {
        value: "document-search",
        label: "Employees can't find documents quickly",
        scores: { knowledge: 3, workflow: 1 },
      },
      {
        value: "repetitive-tasks",
        label: "Too much repetitive manual work",
        scores: { workflow: 3, custom: 1 },
      },
    ],
  },
  {
    id: "team-size",
    question: "How large is the team affected by this challenge?",
    options: [
      { value: "1-5", label: "1–5 people", scores: { custom: 1 } },
      { value: "6-20", label: "6–20 people", scores: { support: 1, knowledge: 1 } },
      { value: "21-50", label: "21–50 people", scores: { workflow: 1, hr: 1 } },
      { value: "50+", label: "50+ people", scores: { workflow: 2, custom: 1 } },
    ],
  },
  {
    id: "data-source",
    question: "Where does your business knowledge live?",
    options: [
      { value: "website-faq", label: "Website & FAQs", scores: { support: 2 } },
      { value: "documents", label: "PDFs, docs & manuals", scores: { knowledge: 3 } },
      { value: "crm-email", label: "CRM & email systems", scores: { sales: 2, email: 2 } },
      { value: "scattered", label: "Scattered across many tools", scores: { workflow: 2, custom: 1 } },
    ],
  },
  {
    id: "priority",
    question: "What outcome matters most to you?",
    options: [
      { value: "faster-response", label: "Faster customer responses", scores: { support: 3 } },
      { value: "more-sales", label: "More qualified sales leads", scores: { sales: 3 } },
      { value: "employee-productivity", label: "Better employee productivity", scores: { knowledge: 2, hr: 2 } },
      { value: "cost-reduction", label: "Reduce operational costs", scores: { workflow: 3, email: 1 } },
    ],
  },
  {
    id: "timeline",
    question: "When do you need results?",
    options: [
      { value: "asap", label: "As soon as possible", scores: { support: 1, email: 1 } },
      { value: "1-3-months", label: "Within 1–3 months", scores: { knowledge: 1, sales: 1 } },
      { value: "3-6-months", label: "3–6 months", scores: { workflow: 1, custom: 1 } },
      { value: "exploring", label: "Just exploring options", scores: { custom: 1 } },
    ],
  },
];

const solutionCatalog: Record<
  SolutionCategory,
  Omit<SolutionRecommendation, "matchPercent">
> = {
  support: {
    category: "support",
    title: "AI Customer Support Agent",
    description:
      "An AI agent trained on your FAQs, website, and knowledge base to handle customer inquiries 24/7 with accurate, on-brand responses.",
    features: [
      "Instant answers from your knowledge base",
      "24/7 availability across channels",
      "Escalation to human agents when needed",
      "Analytics on common questions",
    ],
    timeline: "4–6 weeks",
    estimatedInvestment: "$8,000 – $20,000",
  },
  sales: {
    category: "sales",
    title: "AI Sales Assistant",
    description:
      "Automate lead research, personalized outreach, follow-ups, and CRM updates so your sales team focuses on closing deals.",
    features: [
      "Automated lead research & enrichment",
      "Personalized email sequences",
      "CRM integration & activity logging",
      "Follow-up reminders & tracking",
    ],
    timeline: "6–8 weeks",
    estimatedInvestment: "$12,000 – $30,000",
  },
  knowledge: {
    category: "knowledge",
    title: "AI Knowledge Assistant",
    description:
      "Turn thousands of documents, SOPs, and manuals into a searchable knowledge base your team can query in natural language.",
    features: [
      "Semantic search across all documents",
      "Natural language Q&A",
      "Source citations for every answer",
      "Role-based access control",
    ],
    timeline: "6–10 weeks",
    estimatedInvestment: "$15,000 – $40,000",
  },
  hr: {
    category: "hr",
    title: "AI HR Assistant",
    description:
      "Help employees with onboarding, leave policies, benefits questions, and internal documentation without HR bottlenecks.",
    features: [
      "Policy & benefits Q&A",
      "Onboarding workflow automation",
      "Document request handling",
      "Employee self-service portal",
    ],
    timeline: "4–8 weeks",
    estimatedInvestment: "$10,000 – $25,000",
  },
  email: {
    category: "email",
    title: "AI Email Automation",
    description:
      "Generate, personalize, and send outreach emails at scale while maintaining quality and tracking engagement.",
    features: [
      "AI-drafted personalized emails",
      "Quality verification before send",
      "Campaign scheduling & tracking",
      "Reply detection & routing",
    ],
    timeline: "3–6 weeks",
    estimatedInvestment: "$6,000 – $18,000",
  },
  workflow: {
    category: "workflow",
    title: "AI Workflow Automation",
    description:
      "Connect your tools and automate end-to-end business processes—from data entry to report generation.",
    features: [
      "Multi-tool integration",
      "Trigger-based automation",
      "Error handling & monitoring",
      "Custom business logic",
    ],
    timeline: "8–12 weeks",
    estimatedInvestment: "$20,000 – $60,000",
  },
  custom: {
    category: "custom",
    title: "Custom AI Solution",
    description:
      "A bespoke AI system designed around your unique business processes, data, and integration requirements.",
    features: [
      "Fully custom architecture",
      "Your data, your rules",
      "Dedicated development team",
      "Ongoing optimization & support",
    ],
    timeline: "Varies by scope",
    estimatedInvestment: "Custom quote",
  },
};

export function getSolutionRecommendations(
  answers: Record<string, string>
): SolutionRecommendation[] {
  const scores: Record<SolutionCategory, number> = {
    support: 0,
    sales: 0,
    knowledge: 0,
    hr: 0,
    email: 0,
    workflow: 0,
    custom: 0,
  };

  for (const question of solutionQuestions) {
    const answer = answers[question.id];
    if (!answer) continue;
    const option = question.options.find((o) => o.value === answer);
    if (!option) continue;
    for (const [cat, pts] of Object.entries(option.scores)) {
      scores[cat as SolutionCategory] += pts ?? 0;
    }
  }

  const maxScore = Math.max(...Object.values(scores), 1);

  return (Object.entries(scores) as [SolutionCategory, number][])
    .filter(([, score]) => score > 0)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([category, score]) => ({
      ...solutionCatalog[category],
      matchPercent: Math.round((score / maxScore) * 100),
    }));
}

export const defaultROIInputs: ROICalculatorInputs = {
  teamSize: 10,
  hoursPerWeek: 15,
  hourlyRate: 35,
  automationPercent: 60,
  implementationCost: 15000,
};

export function calculateROI(inputs: ROICalculatorInputs): ROICalculatorResults {
  const totalWeeklyHours = inputs.teamSize * inputs.hoursPerWeek;
  const weeklyHoursSaved = totalWeeklyHours * (inputs.automationPercent / 100);
  const weeklyCostSaved = weeklyHoursSaved * inputs.hourlyRate;
  const monthlyCostSaved = weeklyCostSaved * 4.33;
  const annualCostSaved = weeklyCostSaved * 52;
  const paybackMonths =
    monthlyCostSaved > 0
      ? Math.ceil(inputs.implementationCost / monthlyCostSaved)
      : 0;
  const threeYearROI =
    inputs.implementationCost > 0
      ? Math.round(
          ((annualCostSaved * 3 - inputs.implementationCost) /
            inputs.implementationCost) *
            100
        )
      : 0;

  return {
    weeklyHoursSaved: Math.round(weeklyHoursSaved),
    weeklyCostSaved: Math.round(weeklyCostSaved),
    monthlyCostSaved: Math.round(monthlyCostSaved),
    annualCostSaved: Math.round(annualCostSaved),
    paybackMonths,
    threeYearROI,
  };
}

export const chatDemoSuggestions = [
  "What are your business hours?",
  "How do I reset my password?",
  "What pricing plans do you offer?",
  "Can I schedule a demo?",
];

export const chatDemoResponses: Record<string, string> = {
  "What are your business hours?":
    "We're available Monday through Friday, 9 AM to 6 PM EST. Our AI support is available 24/7 for instant answers to common questions.",
  "How do I reset my password?":
    "To reset your password, go to the login page and click 'Forgot Password'. Enter your email and you'll receive a reset link within 2 minutes. Need help? I can escalate to our support team.",
  "What pricing plans do you offer?":
    "We offer three plans: Starter ($2,500/mo) for single AI workflows, Growth ($5,000/mo) for multiple agents, and Enterprise (custom) for full-scale deployment. Would you like me to schedule a consultation?",
  "Can I schedule a demo?":
    "Absolutely! I can book a free 30-minute demo for you. We have availability this week on Tuesday at 2 PM or Thursday at 10 AM. Which works better for you?",
};

export const defaultChatResponse =
  "Great question! Based on our knowledge base, I'd be happy to help. For specific account issues, I can connect you with a team member. Is there anything else I can assist with?";

export const workflowNodes: WorkflowNode[] = [
  { id: "trigger", label: "Trigger", description: "New customer inquiry received", icon: Zap, x: 50, y: 5 },
  { id: "classify", label: "Classify", description: "AI categorizes the request type", icon: Brain, x: 50, y: 22 },
  { id: "search", label: "Search KB", description: "Search company knowledge base", icon: Database, x: 20, y: 42 },
  { id: "generate", label: "Generate", description: "AI drafts personalized response", icon: Bot, x: 50, y: 42 },
  { id: "escalate", label: "Escalate", description: "Route to human agent if needed", icon: Users, x: 80, y: 42 },
  { id: "send", label: "Send Reply", description: "Deliver response to customer", icon: Mail, x: 35, y: 62 },
  { id: "log", label: "Log & Learn", description: "Update CRM and improve model", icon: Sparkles, x: 65, y: 62 },
  { id: "complete", label: "Complete", description: "Task marked as resolved", icon: TrendingUp, x: 50, y: 82 },
];

export const workflowEdges: WorkflowEdge[] = [
  { from: "trigger", to: "classify" },
  { from: "classify", to: "search" },
  { from: "classify", to: "generate" },
  { from: "classify", to: "escalate" },
  { from: "search", to: "generate" },
  { from: "generate", to: "send" },
  { from: "escalate", to: "send" },
  { from: "send", to: "log" },
  { from: "log", to: "complete" },
];

export const workflowSteps = [
  "trigger",
  "classify",
  "search",
  "generate",
  "send",
  "log",
  "complete",
];

export const initialProposalData: ProposalFormData = {
  companyName: "",
  contactName: "",
  industry: "",
  projectType: "",
  challenge: "",
  timeline: "",
  budget: "",
};

export const proposalIndustries = [
  "Healthcare",
  "Legal",
  "Finance",
  "E-commerce",
  "Manufacturing",
  "Education",
  "Real Estate",
  "Technology",
  "Other",
];

export const proposalProjectTypes = [
  "AI Customer Support",
  "AI Sales Assistant",
  "Knowledge Assistant",
  "Email Automation",
  "Workflow Automation",
  "Custom AI Solution",
];

export const proposalTimelines = [
  "ASAP (4–6 weeks)",
  "1–3 months",
  "3–6 months",
  "Flexible / exploring",
];

export const proposalBudgets = [
  "Under $10,000",
  "$10,000 – $25,000",
  "$25,000 – $50,000",
  "$50,000+",
  "Not sure yet",
];

export function generateProposal(data: ProposalFormData): string {
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return `# AI Project Proposal

**Prepared for:** ${data.companyName || "[Company Name]"}
**Contact:** ${data.contactName || "[Contact Name]"}
**Date:** ${date}
**Industry:** ${data.industry || "[Industry]"}

---

## Executive Summary

AgentAI proposes a custom ${data.projectType || "AI solution"} tailored to address ${data.companyName || "your organization"}'s core challenge: ${data.challenge || "[describe your challenge]"}. Our approach combines proven AI architecture with deep integration into your existing workflows.

## Proposed Solution

Based on your requirements, we recommend building a production-ready AI system that:

- Automates repetitive tasks to free your team for high-value work
- Integrates seamlessly with your existing tools and data sources
- Provides accurate, source-backed responses using your company knowledge
- Scales with your business as needs evolve

## Project Scope

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| Discovery & Design | Week 1–2 | Requirements doc, architecture plan |
| Development | Week 3–6 | Core AI system, integrations |
| Testing & QA | Week 7–8 | UAT, performance tuning |
| Launch & Training | Week 9–10 | Go-live, team onboarding |

**Target Timeline:** ${data.timeline || "[Timeline]"}
**Estimated Investment:** ${data.budget || "[Budget range]"}

## Why AgentAI

- Custom-built around your business processes
- Document-grounded AI for accurate responses
- Enterprise-grade security and data privacy
- Ongoing support and continuous improvement

## Next Steps

1. Schedule a discovery call to finalize scope
2. Review and approve this proposal
3. Kick off development within 1 week of approval

---

*This proposal is valid for 30 days. Contact hello@agentai.com to proceed.*`;
}

export const readinessQuestions: ReadinessQuestion[] = [
  {
    id: "data-quality",
    category: "Data & Infrastructure",
    question: "How organized is your business data?",
    options: [
      { value: 1, label: "Mostly unstructured or scattered" },
      { value: 2, label: "Partially organized in some systems" },
      { value: 3, label: "Well-organized in central systems" },
      { value: 4, label: "Clean, documented, and accessible" },
    ],
  },
  {
    id: "process-docs",
    category: "Data & Infrastructure",
    question: "Are your business processes documented?",
    options: [
      { value: 1, label: "Mostly tribal knowledge" },
      { value: 2, label: "Some SOPs exist but outdated" },
      { value: 3, label: "Most processes are documented" },
      { value: 4, label: "Fully documented and maintained" },
    ],
  },
  {
    id: "team-adoption",
    category: "People & Culture",
    question: "How does your team feel about AI tools?",
    options: [
      { value: 1, label: "Skeptical or resistant" },
      { value: 2, label: "Curious but cautious" },
      { value: 3, label: "Generally positive" },
      { value: 4, label: "Enthusiastic and ready" },
    ],
  },
  {
    id: "leadership",
    category: "People & Culture",
    question: "Is leadership committed to AI adoption?",
    options: [
      { value: 1, label: "No clear mandate yet" },
      { value: 2, label: "Interested but no budget allocated" },
      { value: 3, label: "Budget allocated, exploring options" },
      { value: 4, label: "Active sponsor with dedicated resources" },
    ],
  },
  {
    id: "use-case",
    category: "Strategy",
    question: "Do you have a clear AI use case identified?",
    options: [
      { value: 1, label: "Still exploring possibilities" },
      { value: 2, label: "General ideas, not specific" },
      { value: 3, label: "One clear use case defined" },
      { value: 4, label: "Multiple prioritized use cases" },
    ],
  },
  {
    id: "integrations",
    category: "Strategy",
    question: "How integrated are your current tools?",
    options: [
      { value: 1, label: "Mostly manual, disconnected tools" },
      { value: 2, label: "Some integrations via Zapier/APIs" },
      { value: 3, label: "Core systems are connected" },
      { value: 4, label: "Fully integrated tech stack" },
    ],
  },
  {
    id: "security",
    category: "Governance",
    question: "Do you have data security policies in place?",
    options: [
      { value: 1, label: "Minimal or informal policies" },
      { value: 2, label: "Basic policies, not enforced" },
      { value: 3, label: "Formal policies with compliance" },
      { value: 4, label: "Enterprise-grade security program" },
    ],
  },
  {
    id: "budget",
    category: "Governance",
    question: "Is there budget allocated for AI initiatives?",
    options: [
      { value: 1, label: "No budget yet" },
      { value: 2, label: "Exploratory budget only" },
      { value: 3, label: "Project budget approved" },
      { value: 4, label: "Multi-year AI investment plan" },
    ],
  },
];

export const portalProjects: PortalProject[] = [
  {
    id: "proj-1",
    name: "AI Customer Support Agent",
    client: "NovaTech Inc.",
    status: "development",
    progress: 65,
    nextAction: "Review knowledge base training data",
    milestones: [
      {
        id: "m1",
        title: "Discovery & Requirements",
        status: "completed",
        date: "Mar 1, 2026",
        description: "Stakeholder interviews and scope finalized",
      },
      {
        id: "m2",
        title: "Knowledge Base Setup",
        status: "completed",
        date: "Mar 15, 2026",
        description: "1,200 documents indexed and searchable",
      },
      {
        id: "m3",
        title: "AI Model Training",
        status: "in-progress",
        date: "Apr 5, 2026",
        description: "Fine-tuning on company-specific data",
      },
      {
        id: "m4",
        title: "Integration & Testing",
        status: "upcoming",
        date: "Apr 20, 2026",
        description: "Website widget and Slack integration",
      },
      {
        id: "m5",
        title: "Launch & Training",
        status: "upcoming",
        date: "May 1, 2026",
        description: "Go-live with team onboarding session",
      },
    ],
  },
  {
    id: "proj-2",
    name: "Sales Email Automation",
    client: "ScaleFlow",
    status: "testing",
    progress: 85,
    nextAction: "Final UAT sign-off scheduled for Apr 10",
    milestones: [
      {
        id: "m1",
        title: "Discovery & Requirements",
        status: "completed",
        date: "Feb 10, 2026",
        description: "Sales workflow mapped and approved",
      },
      {
        id: "m2",
        title: "CRM Integration",
        status: "completed",
        date: "Feb 28, 2026",
        description: "HubSpot bi-directional sync live",
      },
      {
        id: "m3",
        title: "Email Template Engine",
        status: "completed",
        date: "Mar 15, 2026",
        description: "12 personalized templates deployed",
      },
      {
        id: "m4",
        title: "User Acceptance Testing",
        status: "in-progress",
        date: "Apr 10, 2026",
        description: "Sales team testing with real leads",
      },
      {
        id: "m5",
        title: "Production Launch",
        status: "upcoming",
        date: "Apr 20, 2026",
        description: "Full rollout to sales team",
      },
    ],
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Our support team was drowning in tickets. The AI agent now handles 70% of inquiries instantly, and our CSAT score went up 23 points.",
    author: "Sarah Chen",
    role: "VP of Customer Success",
    company: "NovaTech",
    metric: "70%",
    metricLabel: "Tickets automated",
  },
  {
    id: "t2",
    quote:
      "We went from spending 3 hours per lead on research to 15 minutes. The AI sales assistant pays for itself every single month.",
    author: "Marcus Rivera",
    role: "Head of Sales",
    company: "ScaleFlow",
    metric: "12x",
    metricLabel: "Faster lead research",
  },
  {
    id: "t3",
    quote:
      "Finding the right SOP used to take 20 minutes. Now our team gets answers in seconds. Productivity across the board has improved dramatically.",
    author: "Emily Watson",
    role: "Operations Director",
    company: "Vertex Labs",
    metric: "85%",
    metricLabel: "Time saved on search",
  },
];

export const successMetrics: SuccessMetric[] = [
  {
    value: "70%",
    label: "Manual Work Reduced",
    description: "Average reduction in repetitive tasks across clients",
  },
  {
    value: "24/7",
    label: "Always Available",
    description: "AI agents work around the clock without downtime",
  },
  {
    value: "<3s",
    label: "Response Time",
    description: "Average time to first AI response",
  },
  {
    value: "94%",
    label: "Accuracy Rate",
    description: "Document-grounded answer accuracy",
  },
  {
    value: "6 weeks",
    label: "Avg. Time to Launch",
    description: "From kickoff to production deployment",
  },
  {
    value: "3.2x",
    label: "Average ROI",
    description: "Return on investment within first year",
  },
];

export const agentExamples: AgentExample[] = [
  {
    id: "agent-support",
    name: "Support Bot",
    type: "Customer Support",
    status: "active",
    tasksToday: 847,
    avgResponseTime: "1.2s",
    accuracy: 96,
    recentActivity: [
      "Resolved billing inquiry for customer #4821",
      "Escalated technical issue to Tier 2",
      "Updated FAQ with new shipping policy",
    ],
  },
  {
    id: "agent-sales",
    name: "Sales AI",
    type: "Sales Assistant",
    status: "processing",
    tasksToday: 234,
    avgResponseTime: "2.8s",
    accuracy: 91,
    recentActivity: [
      "Drafted personalized outreach for 15 leads",
      "Updated CRM with meeting notes",
      "Scheduled follow-up for Acme Corp",
    ],
  },
  {
    id: "agent-knowledge",
    name: "Knowledge AI",
    type: "Knowledge Assistant",
    status: "active",
    tasksToday: 512,
    avgResponseTime: "0.9s",
    accuracy: 98,
    recentActivity: [
      "Answered SOP query for onboarding team",
      "Indexed 45 new policy documents",
      "Resolved compliance question with citation",
    ],
  },
  {
    id: "agent-email",
    name: "Email AI",
    type: "Email Automation",
    status: "idle",
    tasksToday: 156,
    avgResponseTime: "3.1s",
    accuracy: 89,
    recentActivity: [
      "Sent campaign to 200 qualified leads",
      "Detected 12 positive replies",
      "Paused sequence for unsubscribed contacts",
    ],
  },
];

export const toolsPageContent = {
  hero: {
    badge: "AI Agency Tools",
    title: "Explore Our AI Toolkit",
    description:
      "Interactive tools to discover the right AI solution, calculate ROI, preview workflows, and track your project—all in one place.",
  },
};

export const agentTypeIcons: Record<string, LucideIcon> = {
  "Customer Support": Headphones,
  "Sales Assistant": TrendingUp,
  "Knowledge Assistant": Brain,
  "Email Automation": Mail,
};

export function calculateReadinessScore(
  answers: Record<string, number>
): ReadinessResult {
  const values = Object.values(answers);
  if (values.length === 0) {
    return {
      score: 0,
      level: "early",
      title: "Not Yet Assessed",
      description: "Complete the assessment to see your readiness score.",
      recommendations: [],
    };
  }

  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  const score = Math.round((avg / 4) * 100);

  if (score < 40) {
    return {
      score,
      level: "early",
      title: "Early Stage",
      description:
        "You're at the beginning of your AI journey. Focus on organizing data and identifying a clear first use case.",
      recommendations: [
        "Document your top 3 repetitive workflows",
        "Centralize business knowledge in one system",
        "Get leadership buy-in with a small pilot project",
        "Book a free consultation to explore quick wins",
      ],
    };
  }
  if (score < 65) {
    return {
      score,
      level: "developing",
      title: "Developing",
      description:
        "You have a solid foundation. The next step is prioritizing use cases and securing project budget.",
      recommendations: [
        "Define one high-impact AI use case with measurable KPIs",
        "Audit data quality for your target workflow",
        "Allocate budget for a proof-of-concept project",
        "Identify an internal champion to drive adoption",
      ],
    };
  }
  if (score < 85) {
    return {
      score,
      level: "ready",
      title: "Ready to Deploy",
      description:
        "Your organization is well-positioned for AI adoption. You're ready to move from planning to implementation.",
      recommendations: [
        "Start with a focused 6-week pilot project",
        "Ensure security review is complete before launch",
        "Plan change management and team training",
        "Set up success metrics before go-live",
      ],
    };
  }
  return {
    score,
    level: "advanced",
    title: "AI-Forward",
    description:
      "You're ahead of the curve. Consider scaling AI across departments and building a long-term AI roadmap.",
    recommendations: [
      "Expand successful pilots to adjacent workflows",
      "Build an internal AI governance framework",
      "Invest in continuous model improvement",
      "Explore custom AI agents for competitive advantage",
    ],
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
