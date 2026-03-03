import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-linear-to-r from-purple-900 to-purple-700 text-gray-200 py-10 px-5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo / Nome */}
        <div className="text-2xl font-bold text-white">Gustavo Vasconcelos</div>

        {/* Redes sociais */}
        <div className="flex gap-4 text-xl">
          <a
            href="https://github.com/Gustavodev856"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/gustavo-vasconcelos-2881b8272/"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:gvasconcelos2021@gmail.com"
            className="transition-colors hover:text-white"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Linha e copyright */}
      <div className="mt-8 border-t border-gray-600 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Gustavo Vasconcelos. Todos os direitos reservados.
      </div>
    </footer>
  );
}