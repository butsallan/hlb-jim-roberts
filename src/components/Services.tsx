import { motion } from "motion/react";
import { PieChart, BarChart3, Landmark, Calculator, ArrowRight, ShieldCheck, ArrowUpRight, Search, Users } from "lucide-react";

const services = [
  {
    title: "Audit and Assurance",
    icon: <ShieldCheck className="w-8 h-8" />,
    desc: "Rigorous audit methodologies providing confidence to stakeholders and regulatory compliance."
  },
  {
    title: "Tax Advisory",
    icon: <Calculator className="w-8 h-8" />,
    desc: "Strategic tax planning and compliance services tailored to the Ugandan and African regulatory environment."
  },
  {
    title: "Public Financial Management",
    icon: <Landmark className="w-8 h-8" />,
    desc: "Expert consulting for government and public sector enterprises on financial governance and systems."
  },
  {
    title: "Management Consulting",
    icon: <Users className="w-8 h-8" />,
    desc: "Baseline studies, capacity building, and strategic research to drive business growth and value."
  }
];

export default function Services() {
  return (
    <section id="services" className="section-padding bg-[var(--color-background)] relative overflow-hidden">
      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-[1px] bg-[var(--color-primary)]" />
                <span className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)]">What we offer</span>
              </div>
              <h2 className="text-4xl md:text-6xl text-[var(--color-text)] font-bold leading-tight">
                Our expertise, <br /> your <span className="text-[var(--color-primary)]">productivity</span>
              </h2>
              <p className="text-xl text-slate-500 font-light leading-relaxed max-w-md">
                Understanding the business environment our clients operate in for better productivity through innovation and value addition.
              </p>
            </div>

            <div className="relative group overflow-hidden rounded-[40px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2022&auto=format&fit=crop"
                alt="Accounting Services"
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/40 to-transparent opacity-60" />
              <div className="absolute bottom-10 left-10 right-10 p-8 glass rounded-3xl">
                <p className="text-white font-medium text-lg">
                  "This sets us apart and allows us to set new standards in service delivery our clients depend on."
                </p>
              </div>
            </div>

            <button className="btn-primary flex items-center gap-3 px-10 py-5 text-lg">
              View all services
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <div className="grid gap-4">
            {services.map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-white rounded-[32px] border border-slate-100 flex items-center justify-between hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-8">
                  <div className="w-16 h-16 bg-blue-50 text-[var(--color-primary)] rounded-2xl flex items-center justify-center group-hover:bg-[var(--color-primary)] group-hover:text-white transition-all duration-300">
                    {s.icon}
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-[var(--color-text)] mb-2">{s.title}</h4>
                    <p className="text-slate-500 font-light text-lg max-w-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-full bg-slate-50 text-slate-300 flex items-center justify-center group-hover:bg-[var(--color-cta)] group-hover:text-white transition-all">
                  <ArrowUpRight className="w-6 h-6" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

