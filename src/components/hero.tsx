import Image from "next/image";
import foto from "@/src/assets/BARBEARIA DYLLAN-53.jpg";
import { FaGithub } from "react-icons/fa";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            Disponível para novos projetos
          </span>

          <h1 className="mt-8 text-5xl font-bold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl md:text-7xl">
            Desenvolvedor Full Stack
            <span className="mt-2 block text-blue-600">
              & Estudante de ADS
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Desenvolvendo aplicações modernas com Next.js,
            TypeScript, Prisma e PostgreSQL.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
            >
              Ver Projetos
            </a>

            <a
    href="https://github.com/CleitonLealbb"
    target="_blank"
    className="rounded-lg flex items-center gap-2 border border-slate-300 px-6 py-3"
  >
   <FaGithub size={18} /> 
    GitHub
  </a>
          </div>
        </div>

        <div className=" flex justify-center md:justify-end">
          <div className="relative justify-items-center   w-full max-w-[400px]">
            <Image
              src={foto}
              alt="Cleiton Leal"
              priority
              className="aspect-[3/4] w-full rounded-[2rem] border-4 border-blue-600 object-cover shadow-2xl"
            />
            
          </div>
        </div>
      </div>
    </section>
  );
}