import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GsapReveal } from "@/components/ui/gsap-reveal";
import { ArrowRight, Server, ShieldCheck, Zap, Cog, Activity, Layers } from "lucide-react";

export const metadata = {
  title: "Engineered Systems | Horizon Systems",
  description: "Explore our robust software solutions designed to pay for themselves in operational efficiency.",
};

export default function ServicesPage() {
  const services = [
    { title: "Core Automation", icon: Activity, desc: "Replace fragile manual workflows with robust, programmatic automation pipelines that operate without fatigue." },
    { title: "Data Integration", icon: Layers, desc: "Synchronize disparate databases into a monolithic, real-time nervous system for your enterprise." },
    { title: "Client Portals", icon: Server, desc: "High-performance, secure gateways that accelerate client interaction and eliminate administrative overhead." },
    { title: "Legacy System Retrofit", icon: Cog, desc: "Upgrade and fortify aging infrastructure with modern, kinetic architectures without downtime." },
    { title: "Security Protocols", icon: ShieldCheck, desc: "Enterprise-grade encryption and access controls hardwired into the foundation of your ecosystem." },
    { title: "Performance APIs", icon: Zap, desc: "Zero-latency connectivity points designed for massive scale and relentless data velocity." },
  ];

  return (
    <>
      <section className="pt-40 pb-32 bg-obsidian-light text-white relative overflow-hidden flecto-macro z-20">
        <div className="absolute top-0 right-0 w-[50vw] h-full bg-obsidian transform -skew-x-12 translate-x-32 hidden lg:block" />
        <div className="container mx-auto px-6 relative z-10">
          <GsapReveal>
            <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8 max-w-4xl">
              Custom <span className="text-amber-500">Software</span> Engines
            </h1>
            <p className="text-white/70 text-xl max-w-2xl font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
              Explore our robust software solutions designed to pay for themselves in operational efficiency. We architect systems, not just applications.
            </p>
          </GsapReveal>
        </div>
      </section>

      <section className="py-32 bg-obsidian relative z-10 flecto-macro -mt-10">
        <div className="container mx-auto px-6">
          <div className="mb-20">
            <GsapReveal>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter">
                Engineering <span className="text-white/50">Capabilities</span>
              </h2>
            </GsapReveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <GsapReveal key={i} delay={i * 0.1}>
                <div className="bg-obsidian-lighter p-12 h-full flecto-meso border-l-4 border-transparent hover:border-amber-500 transition-all group">
                  <service.icon className="text-white/30 group-hover:text-amber-500 transition-colors mb-8" size={48} />
                  <h3 className="text-2xl font-display font-bold uppercase tracking-widest mb-4 text-white">{service.title}</h3>
                  <p className="text-white/50 leading-relaxed">{service.desc}</p>
                </div>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-amber-500 text-obsidian relative z-20 flecto-macro -mt-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <GsapReveal>
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8">
                Systematic <br/><span className="text-obsidian/50">Features</span>
              </h2>
              <p className="text-obsidian/80 text-lg leading-relaxed mb-8 font-medium">
                Every engine we build is strictly optimized for performance. No bloat. No fragile code. Just pure, functional power.
              </p>
              <ul className="space-y-4">
                {['Microsecond Response Times', 'Impenetrable Security Layers', 'Scalable Monolithic Architecture', '100% Custom IP Ownership'].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-obsidian font-bold uppercase tracking-widest text-sm">
                    <div className="w-8 h-[2px] bg-obsidian" />
                    {item}
                  </li>
                ))}
              </ul>
            </GsapReveal>
            <GsapReveal direction="right" delay={0.2}>
              <div className="bg-obsidian text-white p-12 flecto-meso shadow-2xl">
                <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-8">
                  <div className="w-12 h-12 bg-amber-500 flecto-micro flex items-center justify-center text-obsidian font-bold">01</div>
                  <h3 className="text-2xl font-display font-bold uppercase tracking-widest">Architecture</h3>
                </div>
                <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-8">
                  <div className="w-12 h-12 bg-obsidian-light border border-white/20 flecto-micro flex items-center justify-center text-white/50 font-bold">02</div>
                  <h3 className="text-2xl font-display font-bold uppercase tracking-widest text-white/50">Deployment</h3>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-obsidian-light border border-white/20 flecto-micro flex items-center justify-center text-white/50 font-bold">03</div>
                  <h3 className="text-2xl font-display font-bold uppercase tracking-widest text-white/50">Scale</h3>
                </div>
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>

      <section className="py-32 bg-obsidian relative z-10 flecto-macro -mt-10">
        <div className="container mx-auto px-6">
          <GsapReveal>
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-6">
                Investment <span className="text-white/50">Models</span>
              </h2>
              <p className="text-white/70 text-lg">We engineer custom solutions that provide measurable ROI through extreme operational efficiency.</p>
            </div>
          </GsapReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <GsapReveal delay={0.1}>
              <div className="bg-obsidian-light p-12 flecto-meso h-full border border-white/10">
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest text-white mb-2">Phase 1: Architecture</h3>
                <p className="text-white/50 mb-8">System mapping and blueprinting.</p>
                <div className="text-4xl font-display font-black text-amber-500 mb-8">Custom</div>
                <ul className="space-y-4 mb-8 text-white/70 font-medium">
                  <li className="flex gap-2"><ArrowRight size={20} className="text-amber-500" /> Deep operational analysis</li>
                  <li className="flex gap-2"><ArrowRight size={20} className="text-amber-500" /> Kinetic prototype modeling</li>
                </ul>
              </div>
            </GsapReveal>
            <GsapReveal delay={0.2}>
              <div className="bg-obsidian-light p-12 flecto-meso h-full border-2 border-amber-500 relative">
                <div className="absolute top-0 right-0 bg-amber-500 text-obsidian text-xs font-bold uppercase tracking-widest px-4 py-1 flecto-micro translate-x-4 -translate-y-4">Recommended</div>
                <h3 className="text-2xl font-display font-bold uppercase tracking-widest text-white mb-2">Full Deployment</h3>
                <p className="text-white/50 mb-8">End-to-end engineered ecosystem.</p>
                <div className="text-4xl font-display font-black text-amber-500 mb-8">Enterprise</div>
                <ul className="space-y-4 mb-8 text-white/70 font-medium">
                  <li className="flex gap-2"><ArrowRight size={20} className="text-amber-500" /> Monolithic backend build</li>
                  <li className="flex gap-2"><ArrowRight size={20} className="text-amber-500" /> Automated deployment pipelines</li>
                  <li className="flex gap-2"><ArrowRight size={20} className="text-amber-500" /> 24/7 dedicated support protocol</li>
                </ul>
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>

      <section className="py-32 bg-obsidian-light relative overflow-hidden -mt-10">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <GsapReveal>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">
              Construct Your <span className="text-amber-500">Engine</span>
            </h2>
            <Button asChild size="lg">
              <Link href="/contact">Contact Engineering <ArrowRight className="ml-2" size={18} /></Link>
            </Button>
          </GsapReveal>
        </div>
      </section>
    </>
  );
}
