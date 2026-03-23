export const metadata = {
  title: "Privacy Policy | Horizon Systems",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-40 pb-32 bg-obsidian-light text-white min-h-screen">
      <div className="container mx-auto px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-display font-black uppercase tracking-tighter mb-8 text-amber-500">
          Privacy Policy
        </h1>
        <div className="prose prose-invert prose-amber max-w-none">
          <p className="text-white/70 leading-relaxed mb-6 font-medium">Last updated: {new Date().toLocaleDateString()}</p>
          <div className="space-y-8 text-white/70">
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">1. Data Collection Protocols</h2>
              <p>Horizon Systems collects data necessary for the engineering and deployment of high-performance business ecosystems. This includes operational metrics, system architecture preferences, and contact information provided during the inquiry phase.</p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">2. Usage of Telemetry</h2>
              <p>We utilize strictly necessary telemetry to optimize our own infrastructure and to provide accurate architectural assessments for client deployments. We do not sell, trade, or expose data to unauthorized third parties.</p>
            </div>
            <div>
              <h2 className="text-2xl font-display font-bold text-white mb-4 uppercase tracking-widest">3. Monolithic Security</h2>
              <p>All data transmitted to Horizon Systems is encrypted in transit and at rest using enterprise-grade protocols. Our infrastructure is designed with relentless protection layers to ensure absolute structural integrity.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
