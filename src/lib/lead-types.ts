export type LeadFile = {
  name: string;
  type: string;
  size: number;
};

export type LeadFormData = {
  name: string;
  email: string;
  company: string;
  phone: string;
  jobTitle: string;
  projectType: string;
  industry: string;
  requirements: string;
  challenge: string;
  budget: string;
  timeline: string;
  notes: string;
  files: LeadFile[];
};

export type LeadDocument = LeadFormData & {
  createdAt: Date;
  status: "new" | "contacted" | "qualified" | "closed";
};

export const projectTypeOptions = [
  "AI Chatbot / Customer Support",
  "Document Intelligence / Knowledge Base",
  "Sales & Lead Automation",
  "Email Automation",
  "Workflow Automation",
  "Custom AI Agent",
  "AI Consulting / Strategy",
  "Other",
];

export const industryOptions = [
  "Healthcare",
  "Legal",
  "Education",
  "Manufacturing",
  "Finance",
  "Real Estate",
  "E-commerce",
  "Logistics",
  "Construction",
  "Technology / SaaS",
  "Government",
  "Other",
];

export const budgetOptions = [
  { value: "under-5k", label: "Under $5,000", description: "Starter projects & pilots" },
  { value: "5k-15k", label: "$5,000 – $15,000", description: "Single AI workflow" },
  { value: "15k-50k", label: "$15,000 – $50,000", description: "Multi-agent systems" },
  { value: "50k-plus", label: "$50,000+", description: "Enterprise deployment" },
  { value: "not-sure", label: "Not sure yet", description: "We'll help you scope it" },
];

export const timelineOptions = [
  { value: "asap", label: "ASAP", description: "Within 2 weeks" },
  { value: "1-2-months", label: "1–2 months", description: "Standard timeline" },
  { value: "3-6-months", label: "3–6 months", description: "Phased rollout" },
  { value: "exploring", label: "Just exploring", description: "No rush — gathering info" },
];

export const FORM_STEPS = [
  { id: 1, title: "Contact", description: "Your details" },
  { id: 2, title: "Project", description: "Requirements" },
  { id: 3, title: "Budget", description: "Scope & timeline" },
  { id: 4, title: "Finalize", description: "Files & schedule" },
] as const;

export const initialLeadFormData: LeadFormData = {
  name: "",
  email: "",
  company: "",
  phone: "",
  jobTitle: "",
  projectType: "",
  industry: "",
  requirements: "",
  challenge: "",
  budget: "",
  timeline: "",
  notes: "",
  files: [],
};
