import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GsapReveal } from "@/components/ui/gsap-reveal";
import { ArrowRight, MessageSquare, PhoneCall, Plus, Minus } from "lucide-react";

export const metadata = {
  title: "Contact Us | Horizon Systems",
  description: "Get in touch to discover how our intelligent business systems can scale your operations.",
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-40 pb-32 bg-obsidian-light text-white relative overflow-hidden flecto-macro z-20">
        <div className="container mx-auto px-6 relative z-10">
          <GsapReveal>
            <h1 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8 max-w-4xl">
              Initiate <span className="text-amber-500">Contact</span>
            </h1>
            <p className="text-white/70 text-xl max-w-2xl font-medium leading-relaxed border-l-4 border-amber-500 pl-6">
              Get in touch to discover how our intelligent business systems can scale your operations.
            </p>
          </GsapReveal>
        </div>
      </section>

      <section className="py-32 bg-obsidian relative z-10 flecto-macro -mt-10">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <GsapReveal>
              <h2 className="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter mb-8">
                Ready to <span className="text-amber-500">Engage</span>?
              </h2>
              <p className="text-white/70 leading-relaxed text-lg mb-12">
                We design high-performance architectures. To ensure precision from day one, we begin every client relationship with a comprehensive operational analysis call.
              </p>
              
              <div className="space-y-6">
                <div className="bg-obsidian-lighter p-8 flecto-meso border border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-widest text-white mb-2">Schedule Analysis</h4>
                    <p className="text-white/50 text-sm">Book a 30-minute discovery call.</p>
                  </div>
                  <Button size="icon" className="rounded-full w-12 h-12 shrink-0">
                    <PhoneCall size={20} />
                  </Button>
                </div>
                
                <div className="bg-obsidian-lighter p-8 flecto-meso border border-white/5 flex items-center justify-between">
                  <div>
                    <h4 className="font-display font-bold uppercase tracking-widest text-white mb-2">WhatsApp Engineering</h4>
                    <p className="text-white/50 text-sm">Direct line to our systems team.</p>
                  </div>
                  <Button size="icon" className="rounded-full w-12 h-12 shrink-0">
                    <MessageSquare size={20} />
                  </Button>
                </div>
              </div>
            </GsapReveal>

            <GsapReveal delay={0.2} direction="left">
              <div className="bg-obsidian-light p-10 flecto-meso border border-white/10 relative">
                <div className="absolute top-0 right-0 bg-amber-500 text-obsidian text-xs font-bold uppercase tracking-widest px-4 py-1 flecto-micro translate-x-4 -translate-y-4">Inquiry Form</div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">System Requirements</label>
                    <textarea 
                      className="w-full bg-obsidian border border-white/10 p-4 text-white placeholder:text-white/30 focus:border-amber-500 outline-none transition-colors flecto-micro min-h-[120px]" 
                      placeholder="Describe your operational bottleneck..."
                    ></textarea>
                  </div>
                  <div>
                    <label className="block text-white/50 text-xs font-bold uppercase tracking-widest mb-2">Enterprise Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-obsidian border border-white/10 p-4 text-white placeholder:text-white/30 focus:border-amber-500 outline-none transition-colors flecto-micro" 
                      placeholder="Horizon Corp"
                    />
                  </div>
                  <Button className="w-full">Submit Specifications</Button>
                  <p className="text-amber-500/80 text-xs font-bold uppercase text-center mt-4">
                    Note: Form submissions disabled in current static deployment. Please use the direct contact methods.
                  </p>
                </div>
              </div>
            </GsapReveal>
          </div>
        </div>
      </section>

      <section className="py-32 bg-obsidian-light relative z-20 flecto-macro -mt-10">
        <div className="container mx-auto px-6 max-w-4xl">
          <GsapReveal>
            <h2 className="text-4xl md:text-5xl font-display font-black uppercase tracking-tighter mb-16 text-center">
              System <span className="text-white/50">FAQ</span>
            </h2>
          </GsapReveal>

          <div className="space-y-4">
            {[
              { q: "What is your typical project timeline?", a: "We engineer systems rapidly, focusing on a 30-day kinetic prototype modeling phase followed by a 60-90 day full monolithic deployment." },
              { q: "Do you integrate with legacy systems?", a: "Yes. We specialize in retrofitting aging infrastructure with modern architectures without causing operational downtime." },
              { q: "Who owns the final ecosystem?", a: "You do. 100% custom IP ownership is transferred upon final deployment and validation of the engine." }
            ].map((faq, i) => (
              <GsapReveal key={i} delay={i * 0.1}>
                <div className="bg-obsidian p-8 border border-white/5 flecto-micro group hover:border-amber-500 transition-colors">
                  <div className="flex justify-between items-center mb-4">
                    <h4 className="font-display font-bold uppercase tracking-widest text-white">{faq.q}</h4>
                    <Plus className="text-amber-500" size={20} />
                  </div>
                  <p className="text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-amber-500 text-obsidian relative overflow-hidden -mt-10">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <GsapReveal>
            <h2 className="text-5xl md:text-7xl font-display font-black uppercase tracking-tighter mb-8">
              Awaiting <span className="text-white">Directive</span>
            </h2>
            <p className="text-obsidian/80 text-xl font-medium leading-relaxed mb-12">
              Transform your business into a high-performance ecosystem today.
            </p>
            <Button asChild size="lg" className="bg-obsidian text-white hover:bg-obsidian-light hover:text-white border-2 border-transparent hover:border-obsidian">
              <Link href="/">Return to Core <ArrowRight className="ml-2" size={18} /></Link>
            </Button>
          </GsapReveal>
        </div>
      </section>
    </>
  );
}
