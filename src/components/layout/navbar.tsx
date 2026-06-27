"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Bot, Calendar, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { navLinks, siteConfig } from "@/lib/constants";
import { cn } from "@/lib/utils";

const mobileLinkVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { delay: 0.05 + i * 0.04, duration: 0.25, ease: "easeOut" as const },
  }),
};

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const closeMenu = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    function onScroll() {
      setIsScrolled(window.scrollY > 20);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") closeMenu();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeMenu]);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header className="fixed top-0 z-50 w-full">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav
          className={cn(
            "mt-4 flex items-center justify-between rounded-2xl border px-4 py-3 backdrop-blur-xl transition-all duration-300 sm:px-6",
            isScrolled
              ? "border-border-strong bg-surface-elevated shadow-lg shadow-shadow/40"
              : "border-border bg-surface",
            isOpen && "border-border-strong bg-surface-elevated"
          )}
        >
          <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.name} home`}>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-blue-600">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-foreground">{siteConfig.name}</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm transition-colors",
                  isActive(link.href)
                    ? "font-medium text-foreground"
                    : "text-muted hover:text-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <ThemeToggle />
            <Link href="/contact">
              <Button variant="gradient" size="sm">
                <Calendar className="h-3.5 w-3.5" />
                Book Free Consultation
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <ThemeToggle />
            <button
              type="button"
              className={cn(
                "flex size-10 items-center justify-center rounded-xl transition-colors",
                isOpen
                  ? "bg-primary/15 text-primary"
                  : "text-foreground hover:bg-card"
              )}
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-nav"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <>
              <motion.button
                type="button"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 top-[5.5rem] z-40 bg-background/60 backdrop-blur-sm md:hidden"
                onClick={closeMenu}
                aria-label="Close menu"
              />

              <motion.div
                id="mobile-nav"
                initial={{ opacity: 0, y: -8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.98 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="relative z-50 mt-2 overflow-hidden rounded-2xl border border-border-strong bg-surface-overlay shadow-2xl shadow-shadow/50 backdrop-blur-xl md:hidden"
                role="navigation"
                aria-label="Mobile navigation"
              >
                <div className="max-h-[calc(100dvh-7rem)] overflow-y-auto p-3">
                  <div className="flex flex-col gap-1">
                    {navLinks.map((link, i) => {
                      const active = isActive(link.href);
                      return (
                        <motion.div
                          key={link.href}
                          custom={i}
                          variants={mobileLinkVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          <Link
                            href={link.href}
                            onClick={closeMenu}
                            className={cn(
                              "flex min-h-12 items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors",
                              active
                                ? "bg-primary/10 text-primary"
                                : "text-foreground hover:bg-card"
                            )}
                            aria-current={active ? "page" : undefined}
                          >
                            {link.label}
                            <ChevronRight
                              className={cn(
                                "size-4 shrink-0 transition-colors",
                                active ? "text-primary" : "text-muted-subtle"
                              )}
                            />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="mt-3 border-t border-border px-1 pt-3">
                    <Link href="/contact" onClick={closeMenu}>
                      <Button variant="gradient" size="lg" className="w-full">
                        <Calendar className="size-4" />
                        Book Free Consultation
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
