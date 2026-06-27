import { getPublishedTestimonials } from "@/lib/content";
import { TestimonialsMetrics } from "@/components/agency/testimonials-metrics";

export async function TestimonialsSection({
  showHeader = true,
}: {
  showHeader?: boolean;
}) {
  const testimonials = await getPublishedTestimonials();
  return (
    <TestimonialsMetrics showHeader={showHeader} testimonials={testimonials} />
  );
}
