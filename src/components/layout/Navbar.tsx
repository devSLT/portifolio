import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navSections } from "@/constants/nav";
import { profile } from "@/constants/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const active = useActiveSection(navSections.map((s) => s.id));

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      const id = location.hash.replace("#", "");
      const timer = setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const go = (id: string) => {
    setOpen(false);
    if (location.pathname === "/") {
      if (id === "hero") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.history.replaceState(null, "", "/");
      } else {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          window.history.replaceState(null, "", `#${id}`);
        }
      }
    } else {
      if (id === "hero") {
        navigate({ to: "/" });
      } else {
        navigate({ to: "/", hash: id });
      }
    }
  };

  const isHome = location.pathname === "/";

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
          <button
            onClick={() => go("hero")}
            className="group flex items-center gap-2 text-sm font-medium tracking-tight text-foreground"
            aria-label="Voltar ao topo"
          >
            <span className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-surface font-mono text-[11px] tracking-tight text-accent transition-all group-hover:border-accent/50 group-hover:shadow-[0_0_18px_-6px_var(--accent)]">
              {profile.initials}
            </span>
            <span className="hidden sm:inline text-muted-foreground group-hover:text-foreground transition-colors">
              {profile.name}
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            {navSections.slice(1).map((s) => {
              const isActive = isHome && active === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => go(s.id)}
                  className={cn(
                    "relative rounded-full px-3.5 py-1.5 text-sm transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full bg-surface-elevated border border-border"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative">{s.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={profile.socials.resume}
              className="hidden md:inline-flex h-9 items-center rounded-full border border-border bg-surface px-4 text-sm text-foreground transition-all hover:border-accent/50 hover:bg-surface-elevated"
            >
              Currículo
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex md:hidden size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-background/90 backdrop-blur-xl md:hidden"
          >
            <div className="flex h-full flex-col items-start justify-center gap-2 px-8 pt-16">
              {navSections.map((s, i) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i }}
                  onClick={() => go(s.id)}
                  className={cn(
                    "text-3xl font-semibold tracking-tight",
                    isHome && active === s.id ? "text-accent" : "text-foreground",
                  )}
                >
                  {s.label}
                </motion.button>
              ))}
              <a
                href={profile.socials.resume}
                className="mt-6 inline-flex h-11 items-center rounded-full border border-border px-5 text-sm text-foreground"
                onClick={() => setOpen(false)}
              >
                Baixar currículo
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
