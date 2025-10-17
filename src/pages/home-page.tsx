import React from "react";
import Navbar from "../components/common/header";
import Navigation from "../components/navigation";
import Hero from "../components/hero";
import About from "../components/About";
import Skills from "../components/skills";
import Projects from "../components/projects";
import Contact from "../components/Contact";

export default function Homepage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <Navigation />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}
