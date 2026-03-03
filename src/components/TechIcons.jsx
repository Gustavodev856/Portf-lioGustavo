import React, { useEffect, useRef, useState } from "react";
import { FaHtml5, FaCss3Alt, FaJsSquare, FaPython, FaReact, FaDatabase, FaServer } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiMysql, SiDjango } from "react-icons/si";

export default function TechIcons() {
  const techIcons = [
    { icon: FaHtml5, name: "HTML5" },
    { icon: FaCss3Alt, name: "CSS3" },
    { icon: FaJsSquare, name: "JavaScript" },
    { icon: SiTypescript, name: "TypeScript" },
    { icon: SiTailwindcss, name: "TailwindCSS" },
    { icon: FaDatabase, name: "SQL" },
    { icon: SiMysql, name: "MySQL" },
    { icon: FaServer, name: "API RESTful" },
    { icon: FaReact, name: "React.js" },
    { icon: FaPython, name: "Python" },
    { icon: SiDjango, name: "Django" },
  ];

  const containerRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`flex flex-wrap justify-center gap-5 mt-6 transition-all duration-[1000ms] ease-out ${
        visible ? "opacity-100 translate-y-0 blur-0" : "opacity-0 translate-y-10 blur-sm"
      }`}
    >
      {techIcons.map((tech) => (
        <div
          key={tech.name}
          className="relative flex flex-col items-center justify-center p-4 bg-gray-800 rounded-xl border border-gray-700 shadow-md cursor-pointer transform transition-transform hover:scale-105"
        >
          <div className="absolute inset-0 bg-purple-500 rounded-xl blur-xl opacity-0 transition-opacity hover:opacity-60 -z-10"></div>
          {React.createElement(tech.icon, { size: 40, className: "text-purple-400" })}
          <span className="mt-2 text-sm font-semibold text-gray-200 uppercase tracking-wide">{tech.name}</span>
        </div>
      ))}
    </div>
  );
}