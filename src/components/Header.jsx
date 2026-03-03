import React from "react";
import minhaFoto from "../assets/minhaFoto.png";
import { Typewriter } from "react-simple-typewriter";

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center min-h-screen p-12 sm:p-6">
      {/* Nome */}
      <h1 className="flex gap-2 sm:gap-3 text-xl sm:text-2xl font-bold mt-2">
        <span className="font-cursive">Gustavo</span>
        <span className="font-cursive">Vasconcelos</span>
      </h1>

      {/* Conteúdo central */}
      <div className="flex flex-col items-center justify-center gap-6 mt-32 sm:mt-24 px-4">
        <div className="text-3xl sm:text-5xl lg:text-8xl text-indigo-400 font-bold leading-none">
          <p>Desenvolvedor</p>
          <p>Front-End Júnior</p>
        </div>

        <p className="max-w-2xl text-gray-300 text-base sm:text-lg leading-relaxed mt-4">
          <Typewriter
  words={["Desenvolvedor Front-End Júnior, com 3 anos de experiência em estudos e projetos práticos. Graduado em Análise e Desenvolvimento de Sistemas pela Uniasselvi."]}
  loop={0}        // 0 = infinito
  cursor          // mostra cursor
  typeSpeed={80}  // velocidade de digitação
  deleteSpeed={50} // velocidade de apagar
  delaySpeed={1000} // tempo entre loops
/>
        </p>
      </div>

      {/* Imagem */}
      <div className="mt-8">
        <img
          src={minhaFoto}
          alt="Gustavo Vasconcelos"
          className="w-48 h-48 sm:w-56 sm:h-56 rounded-full object-cover"
        />
      </div>

      {/* Navegação */}
      <nav className="mt-10">
        <ul className="flex flex-wrap justify-center gap-4 sm:gap-6">
          <li>
            <a
              href="/curriculo.pdf"
              download="Gustavo_Vasconcelos_Curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-gray-800 hover:text-white"
            >
              Currículo
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/gustavo-vasconcelos-2881b8272/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-gray-800 hover:text-white"
            >
              Linkedin
            </a>
          </li>
          <li>
            <a
              href="https://github.com/Gustavodev856"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-gray-800 hover:text-white"
            >
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}