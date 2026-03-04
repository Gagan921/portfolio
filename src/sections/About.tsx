import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Cloud, Cpu } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 7, suffix: '+', label: 'Years Experience', icon: Code2 },
  { value: 50, suffix: '+', label: 'Projects Completed', icon: Database },
  { value: 99.9, suffix: '%', label: 'Uptime Achieved', icon: Cloud },
  { value: 3, suffix: 'M+', label: 'Users Served', icon: Cpu },
];

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [counters, setCounters] = useState(stats.map(() => 0));
  const hasAnimated = useRef(false);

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

      // Content animation
      if (contentRef.current) {
        gsap.fromTo(
          contentRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Stats animation
      if (statsRef.current && !hasAnimated.current) {
        ScrollTrigger.create({
          trigger: statsRef.current,
          start: 'top 80%',
          onEnter: () => {
            if (!hasAnimated.current) {
              hasAnimated.current = true;
              // Animate counters
              stats.forEach((stat, index) => {
                const duration = 2000;
                const startTime = Date.now();
                const animate = () => {
                  const elapsed = Date.now() - startTime;
                  const progress = Math.min(elapsed / duration, 1);
                  const easeProgress = 1 - Math.pow(1 - progress, 3);
                  const currentValue = stat.value * easeProgress;
                  
                  setCounters((prev) => {
                    const newCounters = [...prev];
                    newCounters[index] = currentValue;
                    return newCounters;
                  });

                  if (progress < 1) {
                    requestAnimationFrame(animate);
                  }
                };
                setTimeout(() => animate(), index * 100);
              });

              // Animate stat cards
              if (statsRef.current) {
                gsap.fromTo(
                  statsRef.current.children,
                  { opacity: 0, scale: 0.8, y: 30 },
                  {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: 'back.out(1.7)',
                  }
                );
              }
            }
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 lg:py-32 section-padding"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c5fb67]/30 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className="text-section font-['Archivo'] font-bold text-white mb-12 text-center"
        >
          ABOUT <span className="text-[#c5fb67]">ME</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content */}
          <div ref={contentRef} className="space-y-6">
            <p className="text-lg text-white/80 leading-relaxed">
              Backend-focused <span className="text-[#c5fb67] font-semibold">Full Stack Engineer</span> with 7+ years of experience 
              building intelligent systems, scalable microservices, and AI-powered applications.
            </p>
            
            <p className="text-base text-white/60 leading-relaxed">
              From trading algorithms to workflow automation, I architect solutions that matter. 
              My expertise spans across <span className="text-white/80">Node.js</span>,{' '}
              <span className="text-white/80">Python</span>, <span className="text-white/80">TypeScript</span>, 
              and modern cloud technologies like <span className="text-white/80">AWS</span>,{' '}
              <span className="text-white/80">Docker</span>, and <span className="text-white/80">Kubernetes</span>.
            </p>

            <p className="text-base text-white/60 leading-relaxed">
              I'm passionate about <span className="text-[#c5fb67]">AI integrations</span>,{' '}
              <span className="text-[#c5fb67]">distributed systems</span>, and building products that 
              solve real-world problems. Currently exploring LLM integrations, RAG systems, and 
              vector databases to build the next generation of intelligent applications.
            </p>

            {/* Key Highlights */}
            <div className="flex flex-wrap gap-3 pt-4">
              {['Microservices', 'System Design', 'AI/ML', 'Cloud Native', 'DevOps'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 glass rounded-full text-sm text-[#c5fb67] border border-[#c5fb67]/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Content - Stats */}
          <div ref={statsRef} className="grid grid-cols-2 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const displayValue = stat.value % 1 === 0 
                ? Math.round(counters[index])
                : counters[index].toFixed(1);
              
              return (
                <div
                  key={stat.label}
                  className="skill-card glass p-6 rounded-2xl border border-white/10"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-[#c5fb67]/10 flex items-center justify-center">
                      <Icon size={20} className="text-[#c5fb67]" />
                    </div>
                  </div>
                  <div className="stat-number text-4xl lg:text-5xl mb-2">
                    {displayValue}{stat.suffix}
                  </div>
                  <div className="text-sm text-white/50">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Neural Connection Lines (SVG) */}
        <svg
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none opacity-20 hidden lg:block"
          viewBox="0 0 1200 600"
          fill="none"
        >
          <path
            d="M400 200 Q600 300 800 200"
            stroke="#c5fb67"
            strokeWidth="1"
            strokeDasharray="5 5"
            className="animate-draw-line"
            style={{ animationDelay: '0.5s' }}
          />
          <path
            d="M400 400 Q600 300 800 400"
            stroke="#c5fb67"
            strokeWidth="1"
            strokeDasharray="5 5"
            className="animate-draw-line"
            style={{ animationDelay: '0.7s' }}
          />
          <circle cx="600" cy="300" r="4" fill="#c5fb67" className="animate-pulse-glow" />
        </svg>
      </div>
    </section>
  );
}
