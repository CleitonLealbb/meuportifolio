import printCardapioWhats from "@/src/assets/printCardapioWhats.png";
import saasBarbearia from "@/src/assets/printBarbearia.png";
import printBelluarah from "@/src/assets/printBelluarah.png";
import printSolutionsIntregrations from "@/src/assets/solucoes-integradas.png"


export const projects = [
  {
    title: "Cardápio WhatsApp",
    description:
      "Sistema de cardápio digital com integração para pedidos via WhatsApp.",
    image: printCardapioWhats,
    demo: "https://cardapiowhats-mu.vercel.app/",
    github: "https://github.com/CleitonLealbb",
    stack: ["HTML", "JAVA SCRIPT", "CSS", "API WHATSAPP"],
  },
  {
    title: "SaaS Barbearia",
    description:
      "Sistema de gestão para barbearias com autenticação, dashboard, clientes e profissionais.",
    image: saasBarbearia,
    demo: "https://land-page-mr-dyllan-barbearia.vercel.app/",
    github: "https://github.com/CleitonLealbb/landPageMrDyllanBarbearia",
    stack: ["Next.js", "Prisma", "PostgreSQL", "JWT"],
  },
  {
    title: "Landing Page Belluarah",
    description:
      "Landing page moderna focada em apresentação de marca, responsividade e conversão.",
    image: printBelluarah,
    demo: "https://belluarah.vercel.app/",
    github: "https://github.com/CleitonLealbb/Belluarah",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
  },
  {
    title: "Landing Page Soluções Integradas",
    description:
      "Landing page moderna focada em apresentação de soluções, aprensentação com foco em captaçãos de leads através do WhatsApp!",
    image: printSolutionsIntregrations,
    demo: "https://adriel-soluctions.vercel.app/",
    github: "https://github.com/CleitonLealbb/adriel-soluctions",
    stack: ["Next.js", "TypeScript", "TailwindCSS"],
  },
];