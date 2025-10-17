import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="mb-8 inline-block">
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white text-4xl font-bold shadow-2xl">
            SE
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6 leading-tight">
          Software Engineer
          <span className="block text-blue-600 mt-2">Building the Future</span>
        </h1>

        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Passionate about creating elegant solutions to complex problems.
          Specializing in full-stack development and scalable architectures.
        </p>

        <div className="flex items-center justify-center space-x-6 mb-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-slate-800 text-white flex items-center justify-center hover:bg-slate-700 transition-all hover:scale-110 shadow-lg"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-500 transition-all hover:scale-110 shadow-lg"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:contact@example.com"
            className="w-12 h-12 rounded-full bg-cyan-500 text-white flex items-center justify-center hover:bg-cyan-400 transition-all hover:scale-110 shadow-lg"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>

        <button
          onClick={() => scrollToSection('projects')}
          className="px-8 py-4 bg-slate-800 text-white rounded-full font-semibold hover:bg-slate-700 transition-all hover:shadow-xl hover:scale-105 inline-flex items-center space-x-2"
        >
          <span>View My Work</span>
        </button>

        <button
          onClick={() => scrollToSection('about')}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce"
        >
          <ArrowDown className="w-6 h-6 text-slate-400" />
        </button>
      </div>
    </section>
  );
}
