export default function ServicesPage() {
  const services = [
    {
      title: "SaaS Platforms",
      desc: "Multi-tenant, subscription, billing, and analytics. From MVP to scale.",
    },
    {
      title: "AI Agents",
      desc: "LLM-powered automation, RAG pipelines, tool use, and integrations.",
    },
    {
      title: "Full-Stack Apps",
      desc: "Delightful UX, robust APIs, and cloud-native infra.",
    },
  ];
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Services</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {services.map((s) => (
          <div key={s.title} className="rounded-xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="font-semibold text-lg">{s.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}