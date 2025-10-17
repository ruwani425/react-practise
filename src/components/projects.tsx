import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with payment integration, inventory management, and admin dashboard. Built for scalability and performance.',
      tech: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      gradient: 'from-blue-500 to-cyan-400',
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'Real-Time Analytics Dashboard',
      description: 'Interactive dashboard for visualizing large datasets in real-time. Features custom charts and data export capabilities.',
      tech: ['Next.js', 'TypeScript', 'WebSocket', 'Redis'],
      gradient: 'from-cyan-500 to-teal-400',
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'AI-Powered Chat Application',
      description: 'Modern chat platform with AI assistance, file sharing, and video calls. Supports thousands of concurrent users.',
      tech: ['React', 'Python', 'WebRTC', 'AWS'],
      gradient: 'from-teal-500 to-emerald-400',
      github: 'https://github.com',
      live: 'https://example.com'
    },
    {
      title: 'DevOps Automation Suite',
      description: 'Comprehensive toolkit for automating deployment pipelines, monitoring, and infrastructure management.',
      tech: ['Docker', 'Kubernetes', 'Terraform', 'Go'],
      gradient: 'from-slate-600 to-slate-500',
      github: 'https://github.com',
      live: 'https://example.com'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-slate-800 text-center mb-16">
          Featured Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
            >
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center space-x-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-slate-600 hover:text-slate-800 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="font-medium">Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                    <span className="font-medium">Live Demo</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
