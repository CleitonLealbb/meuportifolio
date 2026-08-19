import printCardapioWhats from "@/src/assets/printCardapioWhats.png";
import saasBarbearia from "@/src/assets/printBarbearia.png";
import printBelluarah from "@/src/assets/printBelluarah.png";
import printSolutionsIntregrations from "@/src/assets/solucoes-integradas.png";

export const projects = [
  {
    title: "Cardápio WhatsApp",
    description:
      "Cardápio digital desenvolvido para facilitar pedidos e direcionar o cliente diretamente para o WhatsApp.",
    problem:
      "O negócio precisava apresentar os produtos de forma organizada e simplificar o processo de pedido sem depender de um sistema complexo.",
    solution:
      "Foi criada uma experiência simples e responsiva onde o cliente escolhe os produtos e segue diretamente para o WhatsApp para concluir o pedido.",
    image: printCardapioWhats,
    demo: "https://cardapiowhats-mu.vercel.app/",
    github: "https://github.com/CleitonLealbb",
    stack: ["HTML", "JavaScript", "CSS", "WhatsApp"],
  },

  {
    title: "SaaS para Barbearia",
    description:
      "Solução digital desenvolvida para modernizar a gestão e o atendimento de uma barbearia.",
    problem:
      "A operação precisava organizar melhor atendimentos, clientes e profissionais, além de oferecer uma experiência digital para os clientes.",
    solution:
      "Foi desenvolvida uma estrutura com agendamento, gestão de clientes e profissionais, autenticação e base preparada para evolução do sistema.",
    image: saasBarbearia,
    demo: "https://land-page-mr-dyllan-barbearia.vercel.app/",
    github:
      "https://github.com/CleitonLealbb/landPageMrDyllanBarbearia",
    stack: ["Next.js", "Prisma", "PostgreSQL", "JWT"],
  },

  {
    title: "Landing Page Belluarah",
    description:
      "Landing page criada para apresentar a marca de forma profissional e transformar visitantes em potenciais clientes.",
    problem:
      "A empresa precisava fortalecer sua presença digital e apresentar seus serviços de maneira clara e confiável.",
    solution:
      "Foi desenvolvida uma landing page moderna, responsiva e focada em destacar a marca, serviços e chamadas para ação.",
    image: printBelluarah,
    demo: "https://belluarah.vercel.app/",
    github: "https://github.com/CleitonLealbb/Belluarah",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },

  {
    title: "Landing Page Soluções Integradas",
    description:
      "Página comercial desenvolvida para apresentar diferentes serviços e gerar novos contatos através do WhatsApp.",
    problem:
      "O negócio oferecia diferentes soluções, mas precisava reunir tudo em uma apresentação profissional e facilitar a captação de novos clientes.",
    solution:
      "Foi criada uma landing page organizada por serviços, com chamadas estratégicas e contato direto pelo WhatsApp para geração de leads.",
    image: printSolutionsIntregrations,
    demo: "https://adriel-soluctions.vercel.app/",
    github:
      "https://github.com/CleitonLealbb/adriel-soluctions",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];