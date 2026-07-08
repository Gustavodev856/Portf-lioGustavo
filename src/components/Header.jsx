import React from "react";
import minhaFoto from "../assets/minhaFoto.png";
import { Typewriter } from "react-simple-typewriter";

export default function Header() {
  return (
    <header className="flex flex-col items-center text-center px-6 sm:px-12 pt-0 mt-0">

      {/* Nome */}
      <h1 className="flex gap-2 sm:gap-3 text-2xl sm:text-3xl font-bold mt-0 pt-0">
        <span className="font-cursive">Gustavo</span>
        <span className="font-cursive">Vasconcelos</span>
      </h1>

      {/* Conteúdo central */}
     <div className="flex flex-col items-center justify-center gap-4 mt-20 sm:mt-12 px-4">
  <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-indigo-400 uppercase leading-tight sm:leading-snug text-center">
    <p>Desenvolvedor</p>
    <p>Front-End Júnior</p>
  </div>


        <p className="font-mono max-w-xl sm:max-w-2xl text-gray-300 text-base sm:text-lg leading-relaxed mt-2 px-2 sm:px-0">
          <Typewriter
            words={[
              "Desenvolvedor Front-End Júnior, com 3 anos de experiência em estudos e projetos práticos. Graduado em Análise e Desenvolvimento de Sistemas pela Uniasselvi."
            ]}
            loop={0}
            cursor
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </p>
      </div>

      {/* Imagem */}
      <div className="mt-6 sm:mt-8">
        <img
          src={minhaFoto}
          alt="Gustavo Vasconcelos"
          className="w-36 h-36 sm:w-52 sm:h-52 rounded-full object-cover border-4 border-indigo-400"
        />
      </div>

      {/* Navegação / botões */}
      <nav className="mt-6 sm:mt-8">
        <ul className="flex flex-wrap justify-center gap-3 sm:gap-6">
          <li>
            <a
              href="/curriculo.pdf"
              download="Gustavo_Vasconcelos_Curriculo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-indigo-500 hover:text-white"
            >
              Currículo
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/gustavo-vasconcelos-2881b8272/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-indigo-500 hover:text-white"
            >
              Linkedin
            </a>
          </li>
          <li>
            <a
              href="https://github.com/Gustavodev856"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-lg text-gray-300 border border-gray-700 rounded-2xl transition-all hover:bg-indigo-500 hover:text-white"
            >
              GitHub
            </a>
          </li>
        </ul>
      </nav>

    </header>
  );
}