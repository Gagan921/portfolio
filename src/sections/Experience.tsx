import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    company: 'Mordor Intelligence',
    role: 'Software Engineer',
    period: 'Mar 2024 - Present',
    location: 'Remote',
    description: 'Developed image processing solutions using OpenCV and Python, achieving 200% increase in data extraction accuracy. Reduced API response time by 90% through multithreading and caching strategies.',
    highlights: [
      '200% increase in data extraction accuracy',
      '90% reduction in API response time',
      '20,000 images processed in 60 seconds',
      'Led 40+ code reviews monthly',
    ],
    technologies: ['Python', 'OpenCV', 'Node.js', 'React', 'Power BI'],
  },
  {
    company: 'Deltatech Gaming (Adda52)',
    role: 'Software Engineer',
    period: 'Nov 2022 - Mar 2024',
    location: 'Remote',
    description: 'Built Ludo and Rummy gaming applications serving 3M+ users. Implemented RabbitMQ queue system and achieved 40% boost in response time through server-side caching.',
    highlights: [
      '40% boost in API response time',
      '30% increased throughput',
      '3M+ user base served',
      'Led 5-member team',
    ],
    technologies: ['Node.js', 'RabbitMQ', 'Redis', 'Socket.io', 'MySQL'],
  },
  {
    company: 'Deloitte India',
    role: 'Full Stack Developer',
    period: 'Jul 2021 - Oct 2022',
    location: 'Remote',
    description: 'Developed supply chain application with 40% faster server response time. Achieved 99% unit test coverage and implemented JWT-based authentication.',
    highlights: [
      '40% faster server response',
      '99% unit test coverage',
      '30% reduction in database size',
      '99% reduction in fraudulent logins',
    ],
    technologies: ['Node.js', 'React', 'MongoDB', 'Express', 'Jest'],
  },
  {
    company: 'MyOperator',
    role: 'Technical Executive',
    period: 'Jun 2019 - Apr 2020',
    location: 'Remote',
    description: 'Created custom cron jobs extending Node.js capabilities. Achieved 50% reduction in system downtime and ensured 100% data consistency.',
    highlights: [
      '50% reduction in downtime',
      '99.9% uptime achieved',
      '100% data consistency',
      '15% increase in user retention',
    ],
    technologies: ['Node.js', 'Redis', 'Python', 'Google Analytics'],
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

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

      // Timeline line animation
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Experience cards animation
      if (timelineRef.current) {
        const cards = timelineRef.current.querySelectorAll('.experience-item');
        cards.forEach((card, index) => {
          const isLeft = index % 2 === 0;
          gsap.fromTo(
            card,
            {
              opacity: 0,
              x: isLeft ? -50 : 50,
            },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none none',
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative py-24 lg:py-32 section-padding"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c5fb67]/30 to-transparent" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className="text-section font-['Archivo'] font-bold text-white mb-16 text-center"
        >
          MY <span className="text-[#c5fb67]">JOURNEY</span>
        </h2>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Center Line */}
          <div
            ref={lineRef}
            className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px timeline-line origin-top hidden md:block"
          />

          {/* Experience Items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              
              return (
                <div
                  key={exp.company}
                  className={`experience-item relative grid md:grid-cols-2 gap-8 items-center ${
                    isLeft ? '' : 'md:text-right'
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 bg-[#c5fb67] rounded-full glow-lime z-10 hidden md:block" />

                  {/* Content */}
                  <div
                    className={`${isLeft ? 'md:pr-12' : 'md:col-start-2 md:pl-12'}`}
                  >
                    <div className="experience-card glass p-6 rounded-2xl border border-white/10 hover:border-[#c5fb67]/30 transition-all duration-500">
                      {/* Header */}
                      <div className={`flex items-start gap-4 mb-4 ${isLeft ? '' : 'md:flex-row-reverse'}`}>
                        <div className="w-12 h-12 rounded-xl bg-[#c5fb67]/10 flex items-center justify-center flex-shrink-0">
                          <Briefcase size={22} className="text-[#c5fb67]" />
                        </div>
                        <div className={isLeft ? '' : 'md:text-right'}>
                          <h3 className="text-xl font-semibold text-white mb-1">{exp.company}</h3>
                          <p className="text-[#c5fb67] font-medium">{exp.role}</p>
                        </div>
                      </div>

                      {/* Meta Info */}
                      <div className={`flex flex-wrap gap-4 mb-4 text-sm text-white/50 ${isLeft ? '' : 'md:justify-end'}`}>
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} />
                          <span>{exp.location}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-white/60 text-sm leading-relaxed mb-4">{exp.description}</p>

                      {/* Highlights */}
                      <div className={`flex flex-wrap gap-2 mb-4 ${isLeft ? '' : 'md:justify-end'}`}>
                        {exp.highlights.slice(0, 2).map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 text-xs rounded-full bg-[#c5fb67]/10 text-[#c5fb67] border border-[#c5fb67]/20"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>

                      {/* Technologies */}
                      <div className={`flex flex-wrap gap-2 ${isLeft ? '' : 'md:justify-end'}`}>
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 text-xs rounded bg-white/5 text-white/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className={`hidden md:block ${isLeft ? 'md:col-start-2' : 'md:col-start-1 md:row-start-1'}`} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
