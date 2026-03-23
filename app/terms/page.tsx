export const metadata = {
  title: "Terms of Service | Horizon Systems",
};

export default function TermsPage() {
  return (
    <section className="pt-40 pb-32 bg-obsidian-light text-white min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8 text-amber-500">
          Terms of Service
        </h1>
        <div className="prose prose-invert prose-amber max-w-none">
          <p className="text-white/70 leading-relaxed mb-6 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
          <div className="space-y-8 text-white/70">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">1. Engagement Parameters</h2>
              <p>By engaging Horizon Systems, you agree to these operational parameters. We provide engineered business automation and custom software engines subject to specific architectural blueprints agreed upon during the discovery phase.</p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">2. Intellectual Property Transfer</h2>
              <p>100% custom IP ownership is transferred to the client upon final deployment and validation of the engine, provided all financial obligations have been met in full.</p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">3. System Warranties</h2>
              <p>Horizon Systems guarantees the structural integrity and performance metrics outlined in the architectural blueprint. We are not liable for external API failures or third-party service degradation outside of our engineered ecosystem.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
