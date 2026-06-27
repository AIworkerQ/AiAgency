import type { LucideIcon } from "lucide-react";

export type SolutionCategory =
  | "support"
  | "sales"
  | "knowledge"
  | "hr"
  | "email"
  | "workflow"
  | "custom";

export interface SolutionOption {
  value: string;
  label: string;
  description?: string;
  scores: Partial<Record<SolutionCategory, number>>;
}

export interface SolutionQuestion {
  id: string;
  question: string;
  options: SolutionOption[];
}

export interface SolutionRecommendation {
  category: SolutionCategory;
  title: string;
  description: string;
  matchPercent: number;
  features: string[];
  timeline: string;
  estimatedInvestment: string;
}

export interface ROICalculatorInputs {
  teamSize: number;
  hoursPerWeek: number;
  hourlyRate: number;
  automationPercent: number;
  implementationCost: number;
}

export interface ROICalculatorResults {
  weeklyHoursSaved: number;
  weeklyCostSaved: number;
  monthlyCostSaved: number;
  annualCostSaved: number;
  paybackMonths: number;
  threeYearROI: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface WorkflowNode {
  id: string;
  label: string;
  description: string;
  icon: LucideIcon;
  x: number;
  y: number;
}

export interface WorkflowEdge {
  from: string;
  to: string;
}

export interface ProposalFormData {
  companyName: string;
  contactName: string;
  industry: string;
  projectType: string;
  challenge: string;
  timeline: string;
  budget: string;
}

export interface ReadinessQuestion {
  id: string;
  category: string;
  question: string;
  options: { value: number; label: string }[];
}

export interface ReadinessResult {
  score: number;
  level: "early" | "developing" | "ready" | "advanced";
  title: string;
  description: string;
  recommendations: string[];
}

export interface PortalMilestone {
  id: string;
  title: string;
  status: "completed" | "in-progress" | "upcoming";
  date: string;
  description: string;
}

export interface PortalProject {
  id: string;
  name: string;
  client: string;
  status: "discovery" | "development" | "testing" | "live";
  progress: number;
  milestones: PortalMilestone[];
  nextAction: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  metric: string;
  metricLabel: string;
}

export interface SuccessMetric {
  value: string;
  label: string;
  description: string;
}

export interface AgentExample {
  id: string;
  name: string;
  type: string;
  status: "active" | "idle" | "processing";
  tasksToday: number;
  avgResponseTime: string;
  accuracy: number;
  recentActivity: string[];
}

export interface AgencyTool {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  badge: string;
}
