import { ObjectId } from "mongodb";

export type RequestStatus = "new" | "contacted" | "qualified" | "closed";

export interface Admin {
  _id?: ObjectId;
  email: string;
  passwordHash: string;
  name: string;
  createdAt: Date;
}

export interface Lead {
  _id?: ObjectId;
  name: string;
  email: string;
  company: string;
  phone?: string;
  jobTitle?: string;
  projectType: string;
  industry?: string;
  requirements?: string;
  challenge: string;
  budget: string;
  timeline: string;
  notes?: string;
  fileIds: string[];
  source: string;
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ContactRequest {
  _id?: ObjectId;
  name: string;
  email: string;
  subject?: string;
  message: string;
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectRequest {
  _id?: ObjectId;
  name: string;
  company: string;
  email: string;
  phone?: string;
  jobTitle?: string;
  projectType?: string;
  industry?: string;
  employees?: string;
  challenge: string;
  requirements?: string;
  timeline?: string;
  budget?: string;
  notes?: string;
  fileIds: string[];
  status: RequestStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface UploadedFile {
  _id?: ObjectId;
  filename: string;
  originalName: string;
  mimeType: string;
  size: number;
  path: string;
  leadId?: string;
  projectRequestId?: string;
  uploadedAt: Date;
}

export interface BlogPost {
  _id?: ObjectId;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  content: string[];
  readTime: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CaseStudy {
  _id?: ObjectId;
  company: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  metric: string;
  metricLabel: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Testimonial {
  _id?: ObjectId;
  name: string;
  role?: string;
  company?: string;
  quote: string;
  rating: number;
  metric?: string;
  metricLabel?: string;
  published: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface AnalyticsSummary {
  leads: number;
  contactRequests: number;
  projectRequests: number;
  uploadedFiles: number;
  blogPosts: number;
  caseStudies: number;
  testimonials: number;
  newLeads: number;
  newContacts: number;
  newProjects: number;
  publishedBlogPosts: number;
  publishedCaseStudies: number;
  publishedTestimonials: number;
  statusBreakdown: {
    leads: Record<RequestStatus, number>;
    contactRequests: Record<RequestStatus, number>;
    projectRequests: Record<RequestStatus, number>;
  };
  weeklySubmissions: { date: string; label: string; count: number }[];
  recentActivity: ActivityItem[];
}

export interface ActivityItem {
  id: string;
  type: "lead" | "contact" | "project" | "blog" | "case-study" | "testimonial" | "file";
  title: string;
  subtitle?: string;
  status?: RequestStatus | string;
  href: string;
  createdAt: string;
}

export const REQUEST_STATUS_OPTIONS: { value: RequestStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "qualified", label: "Qualified" },
  { value: "closed", label: "Closed" },
];

export interface SessionPayload {
  adminId: string;
  email: string;
  name: string;
}
