import { motion } from "motion/react";
import { ArrowRight, Menu, X, Landmark } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "About", href: "#about-us" },
    { name: "Services", href: "#services" },
    { name: "Our Team", href: "#our-team" },
    { name: "Industries", href: "#industries" }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "py-4 bg-white shadow-[var(--shadow-lg)]" : "py-8 bg-transparent"
        }`}
    >
      <div className="container-custom flex items-center justify-between px-6">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-12 h-12 bg-[var(--color-primary)] rounded-xl flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform">
            <Landmark className="text-white w-7 h-7" />
          </div>
          <div className="flex flex-col -space-y-1">
            <span className={`text-2xl font-bold tracking-tight ${isScrolled ? "text-[var(--color-text)]" : "text-white"}`}>
              HLB
            </span>
            <span className={`text-xs font-bold uppercase tracking-[0.2em] ${isScrolled ? "text-slate-400" : "text-white/60"}`}>
              Jim Roberts
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`text-sm font-semibold uppercase tracking-widest transition-all hover:tracking-[0.15em] ${isScrolled ? "text-slate-600 hover:text-[var(--color-primary)]" : "text-white/90 hover:text-white"
                }`}
            >
              {item.name}
            </a>
          ))}
          <button className="btn-primary flex items-center gap-2 px-6 py-3 rounded-xl">
            Start the conversation
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-[var(--color-text)]" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-[var(--color-text)]" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute top-full left-4 right-4 bg-white shadow-2xl rounded-3xl p-8 flex flex-col gap-6 md:hidden border border-slate-100"
        >
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-xl font-bold text-[var(--color-text)]"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <button className="btn-primary w-full py-4 rounded-2xl">
            Let's talk
          </button>
        </motion.div>
      )}
    </nav>
  );
}

