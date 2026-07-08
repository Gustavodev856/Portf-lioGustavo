import './App.css'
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
    <main className="w-full bg-gradient-to-br from-black to-purple-700 text-gray-100 font-sans">
      
      {/* HERO */}
      <section className="flex items-center justify-center px-4 sm:px-6 md:px-12 py-12">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
          <Header />
          {/* <Emage /> */}
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <About />
      </section>

      {/* TECH ICONS */}
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <TechIcons />
      </section>

      {/* PROJECTS */}
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <Projects />
      </section>

      {/* FOOTER */}
      <section className="px-4 sm:px-6 md:px-12 py-8 sm:py-12">
        <Footer />
      </section>
    </main>
  );
}

export default App;