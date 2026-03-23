import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GsapReveal } from "@/components/ui/gsap-reveal";
import { ArrowRight, Cpu, Network, Zap, Shield, Database, LayoutGrid } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-obsidian text-white flecto-macro pb-32">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-10 mix-blend-luminosity grayscale" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-transparent" />
        
        <div className="container relative mx-auto px-6 z-10 pt-20">
          <GsapReveal delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-obsidian-lighter border border-white/10 rounded-none flecto-micro mb-8">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              <span className="text-white/70 uppercase tracking-widest text-xs font-bold">Horizon Systems</span>
            </div>
          </GsapReveal>
          
          <GsapReveal delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-black uppercase tracking-tighter max-w-5xl leading-[0.9] mb-8">
              Engineered <br/>
              <span className="text-amber-500">Business Automation</span>
            </h1>
          </GsapReveal>
          
          <GsapReveal delay={0.3}>
            <p className="text-white/70 text-lg md:text-xl max-w-2xl font-medium leading-relaxed mb-12 border-l-4 border-amber-500 pl-6">
              We engineer intelligent, high-performance business ecosystems that streamline operations and accelerate growth.
            </p>
          </GsapReveal>
          
          <GsapReveal delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-6">
              <Button asChild size="lg">
                <Link href="/contact">
                  Start Your Engine <ArrowRight className="ml-2" size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/services">Explore Systems</Link>
              </Button>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 bg-obsidian-light -mt-20 flecto-macro z-10 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <GsapReveal delay={0.1} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black text-amber-500 mb-2">10x</h3>
              <p className="text-white/70 uppercase tracking-widest text-sm font-bold">Operational Efficiency</p>
            </GsapReveal>
            <GsapReveal delay={0.2} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black text-amber-500 mb-2">24/7</h3>
              <p className="text-white/70 uppercase tracking-widest text-sm font-bold">System Reliability</p>
            </GsapReveal>
            <GsapReveal delay={0.3} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black text-amber-500 mb-2">0</h3>
              <p className="text-white/70 uppercase tracking-widest text-sm font-bold">Compromises Made</p>
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-32 bg-obsidian">
        <div className="container mx-auto px-6">
          <div className="mb-20 md:flex md:items-end md:justify-between">
            <GsapReveal>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter max-w-2xl">
                Monolithic <br/> <span className="text-white/50">Performance</span>
              </h2>
            </GsapReveal>
            <GsapReveal delay={0.2} className="mt-8 md:mt-0">
              <Button asChild variant="link">
                <Link href="/services">View All Capabilities <ArrowRight className="ml-2" size={16}/></Link>
              </Button>
            </GsapReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Workflow Automation", icon: Network, desc: "Eliminate manual bottlenecks with precision-engineered automated sequences." },
              { title: "Data Ecosystems", icon: Database, desc: "Centralize your operational data into a single, kinetic source of truth." },
              { title: "Custom Portals", icon: LayoutGrid, desc: "High-performance interfaces designed strictly for operational velocity." },
              { title: "System Integration", icon: Cpu, desc: "Monolithic connectivity between disparate legacy and modern platforms." },
              { title: "Secure Architectures", icon: Shield, desc: "Relentless protection protocols built into the foundation of every engine." },
              { title: "Performance APIs", icon: Zap, desc: "Lightning-fast data delivery designed for zero latency and high availability." },
            ].map((service, i) => (
              <GsapReveal key={i} delay={i * 0.1}>
                <div className="group bg-obsidian-light p-10 h-full flecto-meso border border-white/5 hover:border-amber-500/50 transition-colors relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-3xl group-hover:bg-amber-500/20 transition-colors" />
                  <service.icon className="text-amber-500 mb-8" size={40} />
                  <h3 className="text-xl font-display font-bold uppercase tracking-wide mb-4 text-white group-hover:text-amber-500 transition-colors">{service.title}</h3>
                  <p className="text-white/50 leading-relaxed font-medium">{service.desc}</p>
                </div>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="py-32 bg-amber-500 text-obsidian flecto-macro -mb-20 relative z-20">
        <div className="container mx-auto px-6">
          <GsapReveal>
            <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-16 max-w-3xl">
              We build systems that <br/>
              <span className="text-obsidian/50">pay for themselves.</span>
            </h2>
          </GsapReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <GsapReveal delay={0.1}>
              <div className="bg-obsidian text-white p-12 flecto-meso shadow-2xl">
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6">Relentless Focus</h3>
                <p className="text-white/70 leading-relaxed font-medium">
                  We don't build apps. We engineer business engines that enable you to scale beyond your current horizon. Every line of code is dedicated to accelerating your growth and streamlining operations.
                </p>
              </div>
            </GsapReveal>
            <GsapReveal delay={0.2}>
              <div className="bg-obsidian-light text-white p-12 flecto-meso border border-obsidian">
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-6">No Compromises</h3>
                <p className="text-white/70 leading-relaxed font-medium">
                  We discard the standard tech blues and generic templates. Our solutions are monolithic, kinetic, and precision-engineered for the exact specifications of your operational needs.
                </p>
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* CUSTOM / IMAGE GALLERY */}
      <section className="py-40 bg-obsidian-light text-white pt-52 pb-32">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <GsapReveal direction="right">
              <div className="relative aspect-square flecto-macro border-l-8 border-b-8 border-amber-500">
                <Image 
                  src="https://images.unsplash.com/photo-1618044733300-9472054094ee?auto=format&fit=crop&q=80" 
                  alt="Abstract Server Engineering"
                  fill
                  className="object-cover grayscale mix-blend-luminosity opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-light via-transparent to-transparent" />
              </div>
            </GsapReveal>
            <div>
              <GsapReveal>
                <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8">
                  Engineered for <br/> <span className="text-amber-500">Precision</span>
                </h2>
                <p className="text-white/70 text-lg leading-relaxed mb-8">
                  A high-performance business requires infrastructure that never falters. We treat software as industrial machinery: it must be robust, transparent, and built to withstand intense operational velocity.
                </p>
                <ul className="space-y-4 mb-12">
                  {['Zero-Latency Philosophy', 'Automated QA Pipelines', 'Monolithic Security'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-white/70 font-bold uppercase tracking-widest text-sm">
                      <div className="w-2 h-2 bg-amber-500" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button asChild>
                  <Link href="/about">Learn Our Methodology</Link>
                </Button>
              </GsapReveal>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 bg-obsidian relative overflow-hidden border-t border-white/10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-5 mix-blend-luminosity grayscale" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <GsapReveal>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">
              Ready to <span className="text-amber-500">Scale?</span>
            </h2>
            <p className="text-white/70 text-xl font-medium leading-relaxed mb-12">
              Discover how our intelligent business systems can act as the engine for your operational efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button asChild size="lg">
                <Link href="/contact">Deploy Your System</Link>
              </Button>
            </div>
          </GsapReveal>
        </div>
      </section>
    </>
  );
}
