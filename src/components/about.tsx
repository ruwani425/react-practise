import { Briefcase, GraduationCap, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 text-center mb-16">
          About Me
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-6">
              <Briefcase className="w-7 h-7 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Experience</h3>
            <p className="text-slate-600 leading-relaxed">
              5+ years building scalable web applications and leading development teams.
              Expertise in modern frameworks and cloud architectures.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center mb-6">
              <GraduationCap className="w-7 h-7 text-cyan-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Education</h3>
            <p className="text-slate-600 leading-relaxed">
              Computer Science degree with focus on software engineering and algorithms.
              Continuous learner staying current with industry trends.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mb-6">
              <Heart className="w-7 h-7 text-slate-600" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Passion</h3>
            <p className="text-slate-600 leading-relaxed">
              Driven by solving challenging problems and creating impactful solutions.
              Love mentoring and contributing to open-source projects.
            </p>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
          <p className="text-lg md:text-xl leading-relaxed">
            I'm a software engineer who believes in writing clean, maintainable code and
            building products that make a difference. With a strong foundation in computer science
            and hands-on experience across the full stack, I thrive in collaborative environments
            where innovation meets pragmatism. When I'm not coding, you'll find me exploring new
            technologies, contributing to open source, or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  );
}
