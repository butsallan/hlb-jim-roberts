import { motion } from "motion/react";
import { TrendingUp, ShieldCheck, Award, Globe, ArrowRight, UserCheck } from "lucide-react";

const features = [
  {
    icon: <ShieldCheck className="w-6 h-6 text-[var(--color-cta)]" />,
    title: "Quality Standards",
    desc: "Our structures and procedures guarantee quality performance and innovative solutions.",
    num: "01"
  },
  {
    icon: <TrendingUp className="w-6 h-6 text-[var(--color-cta)]" />,
    title: "Performance Delivery",
    desc: "We turn innovation into results, helping clients realize planned objectives and value.",
    num: "02"
  },
  {
    icon: <Globe className="w-6 h-6 text-[var(--color-cta)]" />,
    title: "Global Reach",
    desc: "A member firm of HLB International, present in 158 countries with global expertise.",
    num: "03"
  }
];

export default function About() {
  return (
    <section id="about-us" className="section-padding bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -z-0" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-[1px] bg-[var(--color-primary)]" />
              <span className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)]">Who We Are</span>
            </div>
            <h2 className="text-4xl md:text-6xl text-[var(--color-text)] leading-tight font-bold">
              Leading the way in <br />
              <span className="text-[var(--color-primary)]">Audit and Consulting</span>
            </h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed max-w-xl">
              HLB Jim Roberts is an auditing and consulting firm constituting a partnership of qualified Chartered and Certified Public Accountants. We are one of the leading firms providing Audit and Assurance, Public Financial Management, and Management Consulting services within Uganda and across Africa.
            </p>

            <div className="p-8 glass-dark rounded-2xl text-white">
              <p className="text-lg italic font-light">
                "We think not only opportunities, but also solutions to your business problems. Experience has taught us to treat our clients as valued partners."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-[var(--color-cta)]" />
                <span className="text-sm font-semibold uppercase tracking-widest">Our Design Philosophy</span>
              </div>
            </div>

            <button className="btn-primary flex items-center gap-3 group px-8">
              HLB Firm Profile
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-6 p-10 bg-[var(--color-background)] rounded-3xl border border-blue-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg group-hover:bg-[var(--color-primary)] transition-colors">
                  <div className="group-hover:text-white transition-colors">
                    {f.icon}
                  </div>
                </div>
                <div>
                  <h4 className="text-2xl font-bold text-[var(--color-text)] mb-3">{f.title}</h4>
                  <p className="text-slate-500 font-light text-lg leading-relaxed">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Brand Connectivity Area */}
        <div className="mt-40 pt-20 border-t border-slate-100 flex flex-wrap items-center justify-between gap-12">
          <div className="max-w-md">
            <h3 className="text-2xl font-bold text-[var(--color-text)] mb-4">Member of HLB International</h3>
            <p className="text-slate-500 font-light leading-relaxed">
              Inspired for more than 40 years, HLBI is a leading global network of independent professional accounting firms and business advisers.
            </p>
          </div>
          <div className="flex gap-16 items-start">
            <div>
              <span className="block text-5xl font-bold text-[var(--color-primary)] mb-1">2.2K</span>
              <span className="text-sm text-slate-400 font-bold uppercase tracking-widest">Partners</span>
            </div>
            <div>
              <span className="block text-5xl font-bold text-[var(--color-primary)] mb-1">29K</span>
              <span className="text-sm text-slate-400 font-bold uppercase tracking-widest">Global Staff</span>
            </div>
            <div>
              <span className="block text-5xl font-bold text-[var(--color-primary)] mb-1">795</span>
              <span className="text-sm text-slate-400 font-bold uppercase tracking-widest">Offices</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

