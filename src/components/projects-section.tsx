import Image from "next/image";
import { projects } from "@/src/data/projects";
import { FaGithub } from "react-icons/fa";

export function ProjectsSection() {
  return (
    <section id="projects" className="border-y border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold tracking-tight">
            Projetos em Destaque
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            Uma seleção dos meus trabalhos mais recentes, focados em resolver
            problemas reais com tecnologia.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-video overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition duration-500 "
                  priority
                />
              </div>

              <div className="p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h3 className="text-2xl font-bold">{project.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-6 flex gap-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    className="font-bold text-blue-600"
                  >
                    Ver Demo →
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="font-bold  px-4 flex items-center gap-2 text-slate-600 hover:text-blue-600"
                  >
                     <FaGithub size={18} />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}