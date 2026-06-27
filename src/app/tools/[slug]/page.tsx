import { notFound } from "next/navigation";
import { PageLayout } from "@/components/layout/page-layout";
import { ToolPageShell } from "@/components/agency/tool-shell";
import {
  AgentDashboard,
  AIChatDemo,
  ClientPortal,
  ProposalGenerator,
  ReadinessAssessment,
  ROICalculator,
  SolutionFinder,
  WorkflowVisualizer,
} from "@/components/agency";
import { CTA } from "@/components/sections/cta";
import { createPageMetadata } from "@/lib/metadata";
import { agencyTools } from "@/lib/agency";
import type { Metadata } from "next";
import type { ComponentType } from "react";

const toolComponents: Record<string, ComponentType> = {
  "solution-finder": SolutionFinder,
  "roi-calculator": ROICalculator,
  "chat-demo": AIChatDemo,
  workflow: WorkflowVisualizer,
  proposal: ProposalGenerator,
  readiness: ReadinessAssessment,
  portal: ClientPortal,
  dashboard: AgentDashboard,
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return agencyTools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = agencyTools.find((t) => t.slug === slug);
  if (!tool) return {};

  return createPageMetadata({
    title: tool.title,
    description: tool.description,
    path: `/tools/${slug}`,
    keywords: [tool.title, tool.badge],
  });
}

export default async function ToolPage({ params }: PageProps) {
  const { slug } = await params;
  const tool = agencyTools.find((t) => t.slug === slug);
  const Component = toolComponents[slug];

  if (!tool || !Component) {
    notFound();
  }

  return (
    <PageLayout>
      <ToolPageShell
        badge={tool.badge}
        title={tool.title}
        description={tool.description}
      >
        <Component />
      </ToolPageShell>
      <CTA />
    </PageLayout>
  );
}
