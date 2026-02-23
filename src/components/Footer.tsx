import { motion } from "motion/react";
import { Facebook, Instagram, Linkedin, ArrowUpRight, Landmark, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-32 pb-12 px-6 overflow-hidden relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          <div className="space-y-12">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[var(--color-primary)] rounded-xl flex items-center justify-center">
                <Landmark className="text-white w-7 h-7" />
              </div>
              <div className="flex flex-col -space-y-1">
                <span className="text-2xl font-bold tracking-tight text-white">
                  HLB
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/50">
                  Jim Roberts
                </span>
              </div>
            </div>
            <h3 className="text-3xl md:text-5xl font-bold leading-tight max-w-lg">
              Embracing Uniqueness and <span className="text-[var(--color-secondary)]">Empowering Communities</span>
            </h3>
            <div className="flex gap-4">
              {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-14 h-14 rounded-2xl border border-white/10 flex items-center justify-center hover:bg-[var(--color-primary)] hover:border-[var(--color-primary)] hover:-translate-y-1 transition-all duration-300"
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>

          <div className="glass-dark rounded-[40px] p-12 space-y-10 border-white/5">
            <div>
              <h4 className="text-2xl font-bold mb-4">HLB Insights</h4>
              <p className="text-lg text-white/50 font-light leading-relaxed">
                Sign up for our newsletter to receive the latest updates on tax amendments and financial advisory.
              </p>
            </div>
            <form className="relative">
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-6 focus:outline-none focus:border-[var(--color-primary)] transition-all text-white placeholder:text-white/20"
              />
              <button className="absolute right-3 top-3 bottom-3 btn-primary px-8 rounded-xl font-bold">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-24 pt-24 border-t border-white/10">
          <div className="space-y-8">
            <h6 className="font-bold uppercase tracking-[0.2em] text-xs text-white/30">Quick Links</h6>
            <ul className="space-y-4 text-white/50 font-light text-lg">
              <li><a href="#about-us" className="hover:text-white transition-all hover:pl-2">About Us</a></li>
              <li><a href="#our-team" className="hover:text-white transition-all hover:pl-2">Our Leadership</a></li>
              <li><a href="#services" className="hover:text-white transition-all hover:pl-2">Audit & Tax</a></li>
              <li><a href="#industries" className="hover:text-white transition-all hover:pl-2">Industries</a></li>
            </ul>
          </div>
          <div className="space-y-8 md:col-span-2">
            <h6 className="font-bold uppercase tracking-[0.2em] text-xs text-white/30">Visit Our Office</h6>
            <div className="flex gap-4 items-start text-white/60 text-lg font-light leading-relaxed">
              <MapPin className="w-6 h-6 text-[var(--color-cta)] shrink-0 mt-1" />
              <p>
                3rd Floor Buganda Road Offices, Plot 7, 9, and 11 Block B5, <br />
                Next to Buganda Rd. Magistrate’s Court, <br />
                Opposite Uganda Institute of Banking and Financial Services.
              </p>
            </div>
          </div>
          <div className="space-y-8">
            <h6 className="font-bold uppercase tracking-[0.2em] text-xs text-white/30">Contact</h6>
            <ul className="space-y-6 text-white/60 text-lg font-light">
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[var(--color-secondary)]" />
                <span>info@hlbjimroberts.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[var(--color-secondary)]" />
                <span>+256 (0) 414 233 737</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-white/30 text-sm font-light">
          <p>© {new Date().getFullYear()} HLB Jim Roberts. A member of HLB International. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Legal Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

