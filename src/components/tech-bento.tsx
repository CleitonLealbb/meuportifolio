const techs = [
  {
    title: "Frontend",
    description: "Interfaces modernas, responsivas e focadas em usabilidade.",
    stack: ["React", "Next.js", "Tailwind", "TypeScript"],
    large: true,
  },
  {
    title: "Cloud & Deploy",
    description: "Deploy e versionamento com fluxo profissional.",
    stack: ["Vercel", "GitHub"],
    blue: true,
  },
  {
    title: "Backend",
    description: "APIs, autenticação, regras de negócio e integração.",
    stack: ["Node.js", "Prisma", "REST APIs"],
  },
  {
    title: "Banco de Dados",
    description: "Modelagem, relacionamentos e persistência de dados.",
    stack: ["PostgreSQL", "Neon", "Prisma ORM"],
    large: true,
  },
];

export function TechBento() {
  return (
    <section id="stack" className="mx-auto max-w-6xl px-6 py-20">
      <p className="text-sm font-bold uppercase tracking-[0.25em] text-blue-600">
        Ferramentas que utilizo
      </p>

      <h2 className="mt-4 text-4xl font-bold tracking-tight">Stack Atual</h2>

      <div className="mt-10 grid gap-6 md:grid-cols-12">
        {techs.map((item) => (
          <div
            key={item.title}
            className={`rounded-xl border p-8 ${
              item.blue
                ? "border-blue-600 bg-blue-600 text-white md:col-span-4"
                : `border-slate-200 bg-white ${item.large ? "md:col-span-8" : "md:col-span-4"}`
            }`}
          >
            <h3 className="text-2xl font-bold">{item.title}</h3>
            <p className={`mt-3 ${item.blue ? "text-blue-50" : "text-slate-600"}`}>
              {item.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {item.stack.map((tech) => (
                <span
                  key={tech}
                  className={`rounded-full px-3 py-1 text-sm ${
                    item.blue ? "bg-white/15 text-white" : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}