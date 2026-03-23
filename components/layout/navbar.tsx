"use client";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-obsidian/80 backdrop-blur-md mix-blend-difference">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 z-50 relative">
          <div className="w-8 h-8 bg-amber-500 flecto-micro" />
          <span className="font-display font-black text-2xl uppercase tracking-tighter text-white">
            Horizon
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-white/70 hover:text-white transition-colors font-medium text-sm uppercase tracking-widest">
            Home
          </Link>
          <Link href="/about" className="text-white/70 hover:text-white transition-colors font-medium text-sm uppercase tracking-widest">
            About Us
          </Link>
          <Link href="/services" className="text-white/70 hover:text-white transition-colors font-medium text-sm uppercase tracking-widest">
            Engineered Systems
          </Link>
          <Link href="/contact" className="text-white/70 hover:text-white transition-colors font-medium text-sm uppercase tracking-widest">
            Contact
          </Link>
          <Link
            href="/contact"
            className="flecto-micro bg-white text-obsidian px-6 py-2.5 font-display font-bold text-sm uppercase tracking-wider hover:bg-amber-500 hover:text-obsidian transition-colors"
          >
            Start Project
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden z-50 text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Nav Menu */}
        {isOpen && (
          <div className="fixed inset-0 bg-obsidian z-40 flex flex-col items-center justify-center gap-8 md:hidden">
            <Link onClick={() => setIsOpen(false)} href="/" className="text-white text-2xl font-display font-bold uppercase tracking-widest">Home</Link>
            <Link onClick={() => setIsOpen(false)} href="/about" className="text-white text-2xl font-display font-bold uppercase tracking-widest">About Us</Link>
            <Link onClick={() => setIsOpen(false)} href="/services" className="text-white text-2xl font-display font-bold uppercase tracking-widest">Engineered Systems</Link>
            <Link onClick={() => setIsOpen(false)} href="/contact" className="text-white text-2xl font-display font-bold uppercase tracking-widest">Contact</Link>
          </div>
        )}
      </div>
    </header>
  );
}
