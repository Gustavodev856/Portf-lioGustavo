import { useEffect, useRef, useState } from "react";

export default function About() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`max-w-3xl mx-auto p-12 bg-white/5 rounded-2xl shadow-lg transition-all duration-[1200ms] ease-out
        ${visible
          ? "opacity-100 blur-0 scale-100"
          : "opacity-0 blur-xl scale-105"
        }`}
    >
      <h2 className="font-cursive text-4xl md:text-5xl mb-8 text-center text-purple-300 font-sedgwick tracking-wide drop-shadow-md">
        Quem sou
      </h2>

      <div className="text-gray-100 text-lg md:text-xl leading-relaxed tracking-wide space-y-6">
        <p>
          Sou <span className="text-purple-400 font-bold drop-shadow-sm">Gustavo Vasconcelos</span>, desenvolvedor <span className="text-purple-400 font-bold drop-shadow-sm">Front-End</span> com foco na criação de interfaces modernas, responsivas e funcionais. Estou em constante evolução na área de desenvolvimento web, sempre buscando unir boa experiência do usuário, organização de código e soluções práticas para problemas reais.
        </p>

        <p>
          Atuo principalmente com <span className="text-purple-400 font-bold drop-shadow-sm">HTML5, CSS3, JavaScript, React.js, TypeScript e Tailwind CSS</span>, além de ter experiência com Python, Django, SQL e integração com APIs RESTful, o que me permite entender todo o fluxo de uma aplicação, do front ao back-end.
        </p>

        <p>
          Sou graduando em Análise e Desenvolvimento de Sistemas, tenho facilidade para trabalhar em equipe, sou comprometido com aprendizado contínuo e gosto de desafios que me tiram da zona de conforto. Acredito que tecnologia bem aplicada deve ser simples, eficiente e acessível.
        </p>

        <p>
          Meu objetivo é crescer como desenvolvedor, participar de projetos relevantes e contribuir com soluções que gerem valor real para pessoas e negócios.
        </p>

        <div className="mt-12 bg-white/5 p-6 rounded-xl">
          <h3 className="text-purple-300 uppercase font-bold text-xl mb-4 tracking-wide drop-shadow-sm">
            Como posso te ajudar
          </h3>

          <ul className="list-disc pl-6 space-y-3 text-gray-100 text-lg md:text-base">
            <li>
              <span className="text-purple-400 font-bold drop-shadow-sm">Interfaces modernas e responsivas:</span> sites e aplicações que funcionam bem em qualquer tela, com visual limpo e profissional.
            </li>

            <li>
              <span className="text-purple-400 font-bold drop-shadow-sm">Front-End com React e TypeScript:</span> componentes organizados, reutilizáveis e fáceis de manter.
            </li>

            <li>
              <span className="text-purple-400 font-bold drop-shadow-sm">Integração com APIs e sistemas back-end:</span> consumo de APIs REST, formulários dinâmicos e comunicação eficiente com o servidor.
            </li>

            <li>
              <span className="text-purple-400 font-bold drop-shadow-sm">Projetos Full Stack:</span> aplicações completas com React no front-end e Python/Django ou Flask no back-end.
            </li>

            <li>
              <span className="text-purple-400 font-bold drop-shadow-sm">Manutenção e evolução de sistemas:</span> melhorias de layout, performance, organização do código e novas funcionalidades.
            </li>
          </ul>
        </div>

        <p className="text-purple-400 font-bold drop-shadow-sm">
          Se você precisa de alguém comprometido, focado em aprender e entregar com qualidade, estou pronto para colaborar.
        </p>
      </div>
    </div>
  );
}