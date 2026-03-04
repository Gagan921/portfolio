import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github, Star, GitBranch, Gamepad2, Zap, Brain, Workflow } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    name: 'TradeJournal AI',
    tagline: 'AI-Powered Trading Analytics Platform',
    description: 'A comprehensive trading journal that uses AI to analyze performance, detect patterns, identify mistakes, and provide actionable strategy insights for traders.',
    image: '/images/tradejournal-ai.jpg',
    github: 'https://github.com/Gagan921/tradejournal-ai',
    demo: null,
    features: [
      'AI pattern detection & mistake identification',
      'Real-time P&L calculations',
      'Portfolio analytics & equity curves',
      'Multi-leg trade support',
      'Screenshot uploads with tagging',
    ],
    technologies: ['Node.js', 'Express', 'MongoDB', 'React', 'OpenAI', 'Redis', 'BullMQ'],
    stats: { stars: 0, forks: 0 },
    icon: Brain,
    color: '#c5fb67',
  },
  {
    name: 'Workflow Engine',
    tagline: 'Zapier-like Automation Platform',
    description: 'A full-stack workflow automation platform that enables users to create, manage, and execute automated workflows with HTTP triggers, filters, transforms, and external API integrations.',
    image: '/images/workflow-engine.jpg',
    github: 'https://github.com/Gagan921/workflow-engine',
    demo: 'https://workflow-engine-1-i5f9.onrender.com/',
    features: [
      'Visual workflow builder with drag-and-drop',
      'HTTP triggers with unique webhook URLs',
      'Filter & transform step types',
      'External API integration with retry logic',
      'Execution history & detailed logs',
    ],
    technologies: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'Prisma', 'Express'],
    stats: { stars: 0, forks: 0 },
    icon: Workflow,
    color: '#60a5fa',
  },
  {
    name: 'Adda52 Gaming Platform',
    tagline: 'India\'s Leading Poker & Rummy Platform',
    description: 'Built Ludo and Rummy gaming applications at Deltatech Gaming serving 3M+ users. Implemented real-time multiplayer with Socket.io, RabbitMQ queue system, and achieved 40% boost in API response time.',
    image: '/images/adda52-gaming.jpg',
    github: null,
    demo: 'https://www.adda52.com/',
    features: [
      'Real-time multiplayer gaming with Socket.io',
      '3M+ active user base',
      '40% boost in API response time',
      'RabbitMQ queue system for scalability',
      'Wallet & payment integration',
    ],
    technologies: ['Node.js', 'Socket.io', 'RabbitMQ', 'Redis', 'MySQL', 'React'],
    stats: null,
    icon: Gamepad2,
    color: '#f472b6',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Cards animation
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative py-24 lg:py-32 section-padding"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c5fb67]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className="text-section font-['Archivo'] font-bold text-white mb-4 text-center"
        >
          FEATURED <span className="text-[#c5fb67]">WORK</span>
        </h2>
        <p className="text-center text-white/50 mb-12 max-w-2xl mx-auto">
          A selection of projects that showcase my expertise in building scalable backends, 
          AI-powered systems, and full-stack applications.
        </p>

        {/* Projects Grid */}
        <div ref={cardsRef} className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.icon;
            
            return (
              <div
                key={project.name}
                className="project-card group relative bg-[#0a0a0a] rounded-2xl overflow-hidden border border-white/10 hover:border-[#c5fb67]/30 transition-all duration-500"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="project-image w-full h-full object-cover"
                  />
                  <div className="project-overlay" />
                  
                  {/* Icon Badge */}
                  <div
                    className="absolute top-4 left-4 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${project.color}20` }}
                  >
                    <Icon size={20} style={{ color: project.color }} />
                  </div>

                  {/* Stats Badge */}
                  {project.stats && (
                    <div className="absolute top-4 right-4 flex items-center gap-3">
                      <div className="flex items-center gap-1 px-2 py-1 glass rounded-full text-xs">
                        <Star size={12} className="text-[#c5fb67]" />
                        <span>{project.stats.stars}</span>
                      </div>
                      <div className="flex items-center gap-1 px-2 py-1 glass rounded-full text-xs">
                        <GitBranch size={12} className="text-[#c5fb67]" />
                        <span>{project.stats.forks}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-white mb-1 group-hover:text-[#c5fb67] transition-colors duration-300">
                    {project.name}
                  </h3>
                  <p className="text-sm text-[#c5fb67]/80 mb-3">{project.tagline}</p>
                  <p className="text-sm text-white/50 mb-4 line-clamp-2">{project.description}</p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature}
                        className="px-2 py-1 text-xs rounded bg-white/5 text-white/60 border border-white/10"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-xs rounded-full bg-[#c5fb67]/10 text-[#c5fb67]/80"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-0.5 text-xs rounded-full bg-white/5 text-white/40">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-white/70 hover:text-[#c5fb67] hover:border-[#c5fb67]/50 transition-all duration-300"
                      >
                        <Github size={16} />
                        <span>Code</span>
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-[#c5fb67] text-[#050505] rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-[#c5fb67]/30 transition-all duration-300"
                      >
                        <Zap size={16} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {!project.github && !project.demo && (
                      <span className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-sm text-white/40">
                        <ExternalLink size={16} />
                        <span>Private Project</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Hover Glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${project.color}08, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* View All Projects */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Gagan921"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-outline rounded-full"
          >
            <Github size={18} />
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
