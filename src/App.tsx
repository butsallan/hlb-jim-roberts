import { motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Footer from "./components/Footer";

const team = [
  {
    name: "CPA Dr. James Okello Onyoin",
    role: "Managing Partner",
    bio: "FCCA, CPA, PCC. PFM & Governance Expert with 25+ years experience.",
    img: "https://picsum.photos/seed/james/600/800"
  },
  {
    name: "CPA Robert Otala",
    role: "Senior Partner",
    bio: "FCCA, CPA, CIA. MBA holder with extensive audit experience.",
    img: "https://picsum.photos/seed/robert/600/800"
  },
  {
    name: "CPA Julius Kenneth Okurut",
    role: "Partner & Executive Director",
    bio: "CPA, B.Stats. Expert in E-Commerce and data analytics.",
    img: "https://picsum.photos/seed/julius/600/800"
  },
  {
    name: "CPA Ruth Mwoga Waibale",
    role: "Director Audit, Finance & Admin",
    bio: "ACCA, CPA. Strategic leader in financial administration.",
    img: "https://picsum.photos/seed/ruth/600/800"
  },
  {
    name: "CPA Samuel Okurapa",
    role: "Partner",
    bio: "FCCA, CPA. Specialist in international accounting standards.",
    img: "https://picsum.photos/seed/samuel/600/800"
  }
];

export default function App() {
  return (
    <div className="min-h-screen selection:bg-[var(--color-primary)] selection:text-white bg-[var(--color-background)]">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />

        {/* Team Section */}
        <section id="our-team" className="section-padding bg-white">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-20 items-end mb-24">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-[1px] bg-[var(--color-primary)]" />
                  <span className="text-sm font-bold uppercase tracking-widest text-[var(--color-primary)]">Meet Our Leadership</span>
                </div>
                <h2 className="text-4xl md:text-6xl text-[var(--color-text)] font-bold leading-tight">
                  Trusted experts <br />
                  <span className="text-[var(--color-primary)]">dedicated to your growth</span>
                </h2>
              </div>
              <div className="flex justify-lg-end">
                <p className="text-xl text-slate-500 font-light max-w-sm">
                  Our team comprises 45 staff including partners with over 20 years of extensive experience in audit and consulting.
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
              {team.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/5] shadow-xl">
                    <img
                      src={member.img}
                      alt={member.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                      <p className="text-white text-sm font-light leading-snug">{member.bio}</p>
                    </div>
                  </div>
                  <h4 className="text-xl font-bold text-[var(--color-text)] mb-1 group-hover:text-[var(--color-primary)] transition-colors">{member.name}</h4>
                  <p className="text-slate-400 font-medium text-sm uppercase tracking-wider">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding relative overflow-hidden bg-slate-950">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-primary)]/20 rounded-full blur-[120px] -mr-48 -mt-48" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[var(--color-cta)]/10 rounded-full blur-[120px] -ml-48 -mb-48" />

          <div className="container-custom relative z-10 text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="w-10 h-[1px] bg-white/20" />
                <span className="text-sm font-bold uppercase tracking-widest text-white/60">Get started today</span>
                <div className="w-10 h-[1px] bg-white/20" />
              </div>
              <h2 className="text-5xl md:text-7xl text-white font-bold leading-tight">
                Whatever your question, <br />
                <span className="text-[var(--color-secondary)]">we'll point you right</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/60 font-light leading-relaxed max-w-2xl mx-auto">
                Join our newsletter or start a conversation with our global team to explore how we can help you turn innovation into results.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <button className="btn-primary px-12 py-6 text-xl shadow-2xl shadow-[var(--color-cta)]/40">
                  Start the conversation
                </button>
                <button className="glass text-white px-12 py-6 text-xl rounded-xl hover:bg-white/10 transition-all border-white/10">
                  Sign up for Insights
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

