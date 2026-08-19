import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/src/data/projects";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-5 py-20 md:px-6 md:py-24"
    >
      <div className="max-w-2xl">
        <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Projetos
        </span>

        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
          Projetos desenvolvidos para necessidades reais
        </h2>

        <p className="mt-4 text-lg leading-8 text-slate-600">
          Mais do que código, cada projeto foi desenvolvido pensando no
          problema do negócio e na experiência de quem vai utilizar a solução.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        {projects.map((project) => (
          <article
            key={project.title}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="grid lg:grid-cols-2">
              <div className="relative min-h-[320px] overflow-hidden bg-slate-100 lg:min-h-full">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="p-7 md:p-10">
                <h3 className="text-2xl font-bold text-slate-950">
                  {project.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-8 grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      O desafio
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {project.problem}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm font-semibold text-slate-950">
                      A solução
                    </p>

                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
                  >
                    Ver projeto
                    <ExternalLink size={16} />
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  >
                    <FaGithub size={17} />
                    Código
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}