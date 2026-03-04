import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Server,
  Database,
  Brain,
  Cloud,
  Code,
  Layers,
  GitBranch,
  Container,
  Cpu,
  Workflow,
  Shield,
  Zap,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: 'Backend & Systems',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Python', 'Java', 'Go', 'Fastify', 'NestJS', 'Socket.io'],
    color: '#c5fb67',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['MongoDB', 'MySQL', 'Redis', 'DynamoDB', 'PostgreSQL', 'Elasticsearch', 'MariaDB'],
    color: '#60a5fa',
  },
  {
    title: 'AI & Automation',
    icon: Brain,
    skills: ['OpenAI APIs', 'LLM Integration', 'RAG Systems', 'Prompt Engineering', 'Vector DBs'],
    color: '#a78bfa',
  },
  {
    title: 'DevOps & Cloud',
    icon: Cloud,
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Jenkins', 'Terraform'],
    color: '#f472b6',
  },
  {
    title: 'Frontend',
    icon: Code,
    skills: ['React', 'TypeScript', 'Redux', 'Zustand', 'Tailwind CSS', 'Vite'],
    color: '#38bdf8',
  },
  {
    title: 'Architecture',
    icon: Layers,
    skills: ['Microservices', 'Event-Driven', 'Kafka', 'RabbitMQ', 'System Design'],
    color: '#fb923c',
  },
];

const additionalSkills = [
  { name: 'Git', icon: GitBranch },
  { name: 'Docker', icon: Container },
  { name: 'Kubernetes', icon: Cpu },
  { name: 'CI/CD', icon: Workflow },
  { name: 'OAuth', icon: Shield },
  { name: 'REST APIs', icon: Zap },
];

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const additionalRef = useRef<HTMLDivElement>(null);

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

      // Cards animation with 3D flip
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { opacity: 0, rotateX: 45, y: 50 },
          {
            opacity: 1,
            rotateX: 0,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Additional skills animation
      if (additionalRef.current) {
        gsap.fromTo(
          additionalRef.current.children,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: additionalRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 3D tilt effect handler
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  };

  return (
    <section
      id="skills"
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
          TECH <span className="text-[#c5fb67]">ARSENAL</span>
        </h2>
        <p className="text-center text-white/50 mb-12 max-w-2xl mx-auto">
          A comprehensive stack of technologies I use to build scalable, intelligent, and high-performance systems.
        </p>

        {/* Skill Cards Grid */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="skill-card glass p-6 rounded-2xl border border-white/10 cursor-pointer transition-all duration-300"
                style={{ transformStyle: 'preserve-3d' }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                {/* Card Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}15` }}
                  >
                    <Icon size={24} style={{ color: category.color }} />
                  </div>
                  <h3 className="text-lg font-semibold text-white">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-sm rounded-lg bg-white/5 text-white/70 border border-white/10 hover:border-[#c5fb67]/50 hover:text-[#c5fb67] transition-colors duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Glow Effect */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at 50% 0%, ${category.color}10, transparent 70%)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <div className="text-center mb-6">
          <span className="text-sm text-white/40 uppercase tracking-widest">Also Proficient In</span>
        </div>
        <div ref={additionalRef} className="flex flex-wrap justify-center gap-4">
          {additionalSkills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div
                key={skill.name}
                className="flex items-center gap-2 px-4 py-2 glass rounded-full border border-white/10 hover:border-[#c5fb67]/50 transition-colors duration-300"
              >
                <Icon size={16} className="text-[#c5fb67]" />
                <span className="text-sm text-white/70">{skill.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
