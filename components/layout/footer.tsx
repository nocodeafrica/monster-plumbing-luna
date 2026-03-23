import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-obsidian-light border-t border-white/10 pt-20 pb-10 mt-auto flecto-macro">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-20">
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-amber-500 flecto-micro" />
              <span className="font-display font-black text-2xl uppercase tracking-tighter text-white">
                Horizon Systems
              </span>
            </Link>
            <p className="text-white/70 max-w-sm mb-8 leading-relaxed">
              We engineer intelligent, high-performance business ecosystems that streamline operations and accelerate growth.
            </p>
            <div className="flex gap-4">
              <Link href="/contact" className="group flex items-center gap-2 text-white font-medium hover:text-amber-500 transition-colors uppercase tracking-widest text-sm">
                Get in touch <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={16} />
              </Link>
            </div>
          </div>
          
          <div className="md:col-span-3 md:col-start-7">
            <h4 className="font-display font-bold uppercase tracking-widest text-white mb-6">Navigation</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/" className="text-white/50 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-white/50 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-white/50 hover:text-white transition-colors">Engineered Systems</Link></li>
              <li><Link href="/contact" className="text-white/50 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-bold uppercase tracking-widest text-white mb-6">Legal</h4>
            <ul className="flex flex-col gap-4">
              <li><Link href="/privacy-policy" className="text-white/50 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-white/50 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/50 text-sm">
            &copy; {new Date().getFullYear()} Horizon Systems. All rights reserved.
          </p>
          <p className="text-white/50 text-sm flex items-center gap-2 uppercase tracking-widest">
            Engineered for scale
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          </p>
        </div>
      </div>
    </footer>
  );
}
