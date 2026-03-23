import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { GsapReveal } from "@/components/ui/gsap-reveal";
import { ArrowRight, Target, Crosshair, Zap } from "lucide-react";

export const metadata = {
  title: "About Us | Horizon Systems",
  description: "Learn how our relentless focus on high-performance ecosystems is powering modern industry leaders.",
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-40 pb-20 bg-obsidian text-white relative overflow-hidden flecto-macro z-20">
        <div className="container mx-auto px-6 relative z-10">
          <GsapReveal>
            <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8 max-w-4xl">
              Engineering <span className="text-amber-500">Growth</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
              Learn how our relentless focus on high-performance ecosystems is powering modern industry leaders. We don't just build software. We build business engines.
            </p>
          </GsapReveal>
        </div>
      </section>

      <section className="py-32 bg-obsidian-light flecto-macro -mt-10 relative z-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <GsapReveal>
              <div className="space-y-8">
                <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter">
                  The <span className="text-white/50">Horizon</span> Philosophy
                </h2>
                <p className="text-white/70 leading-relaxed text-lg">
                  At Horizon Systems, we view software development through the lens of industrial engineering. Modern businesses cannot afford fragile applications or siloed data. They require monolithic, kinetic infrastructure that accelerates every facet of their operation.
                </p>
                <div className="flex flex-col gap-6 pt-6">
                  <div className="flex gap-4 items-start">
                    <Target className="text-amber-500 shrink-0" size={24} />
                    <div>
                      <h4 className="font-display font-bold uppercase tracking-widest text-white mb-2">Precision Logic</h4>
                      <p className="text-white/50 text-sm">Every system is mapped against operational metrics to ensure absolute alignment with your goals.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 items-start">
                    <Crosshair className="text-amber-500 shrink-0" size={24} />
                    <div>
                      <h4 className="font-display font-bold uppercase tracking-widest text-white mb-2">Targeted Execution</h4>
                      <p className="text-white/50 text-sm">We eliminate unnecessary complexities, focusing solely on the structural integrity of your business ecosystem.</p>
                    </div>
                  </div>
                </div>
              </div>
            </GsapReveal>
            <GsapReveal direction="right" delay={0.2}>
              <div className="relative aspect-[4/5] flecto-meso border-r-8 border-t-8 border-amber-500">
                <Image 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80" 
                  alt="Precision Architecture"
                  fill
                  className="object-cover grayscale mix-blend-luminosity opacity-70"
                />
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>

      <section className="py-24 bg-amber-500 text-obsidian -mt-10 flecto-macro relative z-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 divide-y md:divide-y-0 md:divide-x divide-obsidian/10">
            <GsapReveal delay={0.1} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black mb-2">10x</h3>
              <p className="text-obsidian/70 uppercase tracking-widest text-sm font-bold">Operational Efficiency</p>
            </GsapReveal>
            <GsapReveal delay={0.2} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black mb-2">24/7</h3>
              <p className="text-obsidian/70 uppercase tracking-widest text-sm font-bold">System Reliability</p>
            </GsapReveal>
            <GsapReveal delay={0.3} className="pt-8 md:pt-0 md:px-8">
              <h3 className="text-5xl font-display font-black mb-2">0</h3>
              <p className="text-obsidian/70 uppercase tracking-widest text-sm font-bold">Compromises Made</p>
            </GsapReveal>
          </div>
        </div>
      </section>

      <section className="py-32 bg-obsidian relative overflow-hidden -mt-10">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <GsapReveal>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">
              Partner with <span className="text-amber-500">Precision</span>
            </h2>
            <p className="text-white/70 text-xl font-medium leading-relaxed mb-12">
              Transform your business into a high-performance ecosystem.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Initiate Deployment <ArrowRight className="ml-2" size={18} /></Link>
            </Button>
          </GsapReveal>
        </div>
      </section>
    </>
  );
}
