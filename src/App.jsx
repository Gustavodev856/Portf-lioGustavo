import './App.css'
import React from "react";
import Header from './components/Header';
// import Emage from './components/Emage';
import About from './components/About';
import TechIcons from './components/TechIcons';
import Projects from './components/Projects';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full min-h-screen bg-linear-to-br from-black to-purple-700 text-gray-100 font-sans">
      
      {/* HERO */}
      <section className="flex items-center justify-center min-h-screen p-4">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Header />
          {/* <Emage /> */}
        </div>
      </section>

      {/* ABOUT */}
      <section className="p-8">
        <About />
      </section>

      {/* TECH ICONS */}
      <section className="p-8">
        <TechIcons />
      </section>

      {/* PROJECTS */}
      <section className="p-8">
        <Projects />
      </section>

      {/* FOOTER */}
      <section className="p-8">
        <Footer />
      </section>
    </main>
  );
}

export default App;
