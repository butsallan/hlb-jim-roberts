import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[800px] flex items-center pt-48 pb-24 overflow-hidden bg-[var(--color-background)]">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1590603740183-980e7f6920eb?q=80&w=2070&auto=format&fit=crop"
          alt="Kampala Skyline"
          className="w-full h-full object-cover brightness-[0.5]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/60 to-transparent" />
      </div>

      <div className="container-custom relative z-10 px-6">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--color-cta)] animate-pulse" />
            <span className="text-white text-sm font-semibold tracking-wide uppercase">Member Firm of HLB International</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-display font-bold text-white leading-[1.05] mb-8 tracking-tighter"
          >
            Embracing <span className="text-[var(--color-secondary)]">Uniqueness</span> <br />
            & Empowering <span className="text-[var(--color-cta)]">Communities</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl md:text-2xl text-white/80 mb-12 max-w-2xl font-light leading-relaxed"
          >
            A leading auditing and consulting firm in Uganda, providing Audit, Tax Advisory, and Management Consulting services across Africa with integrity and excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <button className="btn-primary flex items-center gap-3 group px-10 py-5 text-lg">
              Start the conversation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="btn-secondary glass border-white/30 text-white hover:bg-white/20 px-10 py-5 text-lg">
              Explore our services
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-20 flex items-center gap-12"
          >
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-white">25+</span>
              <span className="text-white/60 text-sm uppercase tracking-widest">Years Experience</span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-white">45+</span>
              <span className="text-white/60 text-sm uppercase tracking-widest">Expert Staff</span>
            </div>
            <div className="w-px h-12 bg-white/20" />
            <div className="flex flex-col">
              <span className="text-4xl font-bold text-white">158</span>
              <span className="text-white/60 text-sm uppercase tracking-widest">Countries Reached</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

