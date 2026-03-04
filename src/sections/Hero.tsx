import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title character animation
      if (titleRef.current) {
        const chars = titleRef.current.querySelectorAll('.char');
        gsap.fromTo(
          chars,
          {
            opacity: 0,
            y: 100,
            rotateX: 90,
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.2,
            stagger: 0.03,
            ease: 'power4.out',
            delay: 0.3,
          }
        );
      }

      // Subtitle scramble effect simulation
      if (subtitleRef.current) {
        gsap.fromTo(
          subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 0.8 }
        );
      }

      // Description fade in
      if (descRef.current) {
        gsap.fromTo(
          descRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out', delay: 1 }
        );
      }

      // Image reveal with liquid effect
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.8, clipPath: 'circle(0% at 50% 50%)' },
          {
            opacity: 1,
            scale: 1,
            clipPath: 'circle(100% at 50% 50%)',
            duration: 1.5,
            ease: 'power3.out',
            delay: 0.5,
          }
        );
      }

      // CTA buttons
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            delay: 1.2,
          }
        );
      }

      // Particles animation
      if (particlesRef.current) {
        const particles = particlesRef.current.querySelectorAll('.particle');
        particles.forEach((particle, i) => {
          gsap.to(particle, {
            y: `random(-100, 100)`,
            x: `random(-100, 100)`,
            duration: `random(3, 6)`,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: i * 0.2,
          });
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToProjects = () => {
    const element = document.querySelector('#projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Split name into characters
  const name = 'GAGAN ARORA';
  const nameChars = name.split('').map((char, i) => (
    <span
      key={i}
      className="char inline-block"
      style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
    >
      {char === ' ' ? '\u00A0' : char}
    </span>
  ));

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center section-padding pt-24 pb-12"
    >
      {/* Floating Particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle absolute w-1 h-1 bg-[#c5fb67]/40 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
          />
        ))}
      </div>

      {/* Orbital Ring */}
      <div className="absolute right-[10%] top-1/2 -translate-y-1/2 w-[400px] h-[400px] pointer-events-none hidden lg:block">
        <div className="absolute inset-0 border border-[#c5fb67]/20 rounded-full animate-rotate-slow" />
        <div className="absolute inset-4 border border-[#c5fb67]/10 rounded-full animate-rotate-slow" style={{ animationDirection: 'reverse', animationDuration: '25s' }} />
        <div className="absolute inset-8 border border-dashed border-[#c5fb67]/15 rounded-full animate-rotate-slow" style={{ animationDuration: '35s' }} />
        
        {/* Orbiting Dots */}
        <div className="absolute inset-0 animate-orbit">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#c5fb67] rounded-full glow-lime" />
        </div>
        <div className="absolute inset-0 animate-orbit" style={{ animationDelay: '-7s', animationDuration: '15s' }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#c5fb67]/60 rounded-full" />
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            {/* Title */}
            <h1
              ref={titleRef}
              className="text-hero font-['Archivo'] font-bold text-white mb-4 perspective-1000 whitespace-nowrap"
            >
              {nameChars}
            </h1>

            {/* Subtitle */}
            <h2
              ref={subtitleRef}
              className="text-xl sm:text-2xl md:text-3xl font-['Archivo'] text-[#c5fb67] mb-6"
            >
              Full Stack Developer
            </h2>

            {/* Description */}
            <p
              ref={descRef}
              className="text-base sm:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              I build <span className="text-[#c5fb67]">scalable backends</span> and{' '}
              <span className="text-[#c5fb67]">AI-driven systems</span> that power the future. 
              7+ years of turning complex problems into elegant, high-performance solutions.
            </p>

            {/* CTA Buttons */}
            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <button
                onClick={scrollToProjects}
                className="btn-primary rounded-full flex items-center justify-center gap-2 group"
              >
                Explore My Work
                <ArrowDown size={18} className="transition-transform duration-300 group-hover:translate-y-1" />
              </button>
              <button
                onClick={scrollToContact}
                className="btn-outline rounded-full"
              >
                Get In Touch
              </button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <a
                href="https://github.com/Gagan921"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-[#c5fb67] hover:border-[#c5fb67]/50 transition-all duration-300 group"
              >
                <Github size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="https://www.linkedin.com/in/gaganarora2104/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-[#c5fb67] hover:border-[#c5fb67]/50 transition-all duration-300 group"
              >
                <Linkedin size={20} className="group-hover:scale-110 transition-transform" />
              </a>
              <a
                href="mailto:garora20044@gmail.com"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white/70 hover:text-[#c5fb67] hover:border-[#c5fb67]/50 transition-all duration-300 group"
              >
                <Mail size={20} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <div
              ref={imageRef}
              className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[400px] lg:h-[400px]"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-[#c5fb67]/20 rounded-full blur-[60px] animate-pulse-glow" />
              
              {/* Image Container */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-[#c5fb67]/30 animate-float">
                <img
                  src="/profile.jpg"
                  alt="Gagan Arora"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/50 to-transparent" />
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 border border-[#c5fb67]/30 rounded-full" />
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-[#c5fb67]/10 rounded-full backdrop-blur-sm" />
              
              {/* Code Badge */}
              <div className="absolute -bottom-2 right-4 glass px-4 py-2 rounded-full">
                <span className="text-sm text-[#c5fb67] font-mono">7+ Years Exp</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/40 uppercase tracking-widest">Scroll</span>
        <div className="w-6 h-10 border border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-[#c5fb67] rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
