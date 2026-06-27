"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingCTA() {
  const pathname = usePathname();
  if (pathname.startsWith("/contact")) return null;

  return (
    <div className="fixed right-4 bottom-4 z-40 md:right-6 md:bottom-6">
      <Link href="/contact">
        <Button
          variant="gradient"
          size="lg"
          className="shadow-2xl shadow-violet-600/30"
        >
          <Calendar className="h-4 w-4" />
          <span className="hidden sm:inline">Book Free Consultation</span>
          <span className="sm:hidden">Book Call</span>
        </Button>
      </Link>
    </div>
  );
}
