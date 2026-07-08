import React from "react";
import LivrariaImage from "../assets/Livraria-Infinite.png";
import CareerAIImage from "../assets/career-ai-analyzer.png";
import DiagHelperImage from "../assets/diag-helper.png";
import Spotify from "../assets/Spotify.png"
import CardapioHouse from "../assets/CardapioHouse.png"

const projects = [
  {
    name: "Livraria Infinite",
    description:
      "Projeto Full Stack com React no frontend, Flask no backend e banco de dados SQL.",
    tech: ["React", "TailwindCSS", "Python", "SQL"],
    image: LivrariaImage,
    github: "https://github.com/Gustavodev856/LivrariaInfinite",
  },
  {
    name: "Career AI Analyzer",
    description:
      "Ferramenta para análise de carreira com foco em insights e lógica inteligente.",
    tech: ["React", "TypeScript", "Vite"],
    image: CareerAIImage,
    github: "https://github.com/Gustavodev856/career-ai-analyzer",
  },
  {
    name: "Diag Helper",
    description:
      "Sistema de gestão médica em React com autenticação e organização modular.",
    tech: ["React", "TailwindCSS", "Vite"],
    image: DiagHelperImage,
    github: "https://github.com/LevisgtonEustaquio/diag-helper",
  },
  {
    name: "Replica Spotify",
    description:
      "Projeto de replicação do Spotify usando HTML, Css e Bootstrap, focado em design responsivo e interativo.",
      tech: ["HTML", "CSS", "Bootstrap"],
      image: Spotify,
      github: "https://github.com/Gustavodev856/replica-spotify/tree/main",
      live: "https://phenomenal-mooncake-edfffe.netlify.app/"
  },
  {
  name: "Cardápio House",
  description:
    "Projeto de site de cardápio online/landing page, criado com React e TailwindCSS e focado em design responsivo para apresentar opções de pratos e informações de contato.",
  tech: ["React", "TailwindCSS", "JavaScript"],
  image: CardapioHouse, // importe sua imagem de preview aqui
  github: "https://github.com/Gustavodev856/Cardapio-HamburguerHouse",
  live: "https://cardapio-house.netlify.app/"
}
];

export default function Projects() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-5">
      <h2 className="text-4xl font-bold text-purple-400 text-center mb-12">
        Meus Projetos
      </h2>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.name}
            className="bg-gray-800 rounded-2xl overflow-hidden relative shadow-lg cursor-pointer transform transition-transform hover:scale-105"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-48 object-cover transition-filter duration-300 hover:brightness-90"
            />
            <div className="pointer-events-none absolute inset-0 bg-purple-500 opacity-0 rounded-2xl transition-opacity hover:opacity-20"></div>

            <div className="p-5">
              <h3 className="text-xl font-semibold text-white">{project.name}</h3>
              <p className="mt-2 text-sm text-gray-300">{project.description}</p>

              <div className="flex flex-wrap gap-2 mt-3">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="bg-purple-700 text-purple-200 text-xs px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.github && (
                <div className="mt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-700 text-gray-200 px-3 py-1 text-sm font-semibold rounded-lg transition-colors hover:bg-gray-600"
                  >
                    Ver Código
                  </a>
                </div>
              )}
              {project.live && (
                <div className="mt-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-purple-600 text-white px-3 py-1 text-sm font-semibold rounded-lg transition-colors hover:bg-purple-500"
                  >
                    Ver Live
                  </a>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}