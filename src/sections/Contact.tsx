import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Mail, MapPin, Phone, Send, Code2, ExternalLink, Loader2, CheckCircle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Gagan921',
    icon: Github,
    color: '#c5fb67',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gaganarora2104/',
    icon: Linkedin,
    color: '#0a66c2',
  },
  {
    name: 'LeetCode',
    url: 'https://www.leetcode.com/garora2104',
    icon: Code2,
    color: '#ffa116',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: titleRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Form animation
      if (formRef.current) {
        gsap.fromTo(
          formRef.current.children,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: formRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Info animation
      if (infoRef.current) {
        gsap.fromTo(
          infoRef.current.children,
          { opacity: 0, x: 30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-24 lg:py-32 section-padding"
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#c5fb67]/30 to-transparent" />
      <div className="absolute inset-0 bg-radial opacity-50 pointer-events-none" />
      
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2
          ref={titleRef}
          className="text-section font-['Archivo'] font-bold text-white mb-4 text-center"
        >
          LET'S BUILD THE <span className="text-[#c5fb67]">FUTURE</span>
        </h2>
        <p className="text-center text-white/50 mb-12 max-w-2xl mx-auto">
          Have a project in mind? Let's discuss how we can work together to build something amazing.
        </p>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass p-8 rounded-2xl border border-white/10"
            >
              <div className="space-y-6">
                {/* Name Input */}
                <div>
                  <label htmlFor="name" className="block text-sm text-white/70 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="input-glow w-full"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="email" className="block text-sm text-white/70 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="input-glow w-full"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Message Input */}
                <div>
                  <label htmlFor="message" className="block text-sm text-white/70 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="input-glow w-full resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting || isSubmitted}
                  className={`w-full btn-primary rounded-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                    isSubmitted ? 'bg-green-500' : ''
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle size={18} />
                      Message Sent!
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="lg:col-span-2 space-y-6">
            {/* Contact Details */}
            <div className="glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Get In Touch</h3>
              
              <div className="space-y-4">
                <a
                  href="mailto:garora20044@gmail.com"
                  className="flex items-center gap-3 text-white/70 hover:text-[#c5fb67] transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#c5fb67]/10 flex items-center justify-center">
                    <Mail size={18} className="text-[#c5fb67]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Email</p>
                    <p className="text-sm">garora20044@gmail.com</p>
                  </div>
                </a>

                <a
                  href="tel:+919910443284"
                  className="flex items-center gap-3 text-white/70 hover:text-[#c5fb67] transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#c5fb67]/10 flex items-center justify-center">
                    <Phone size={18} className="text-[#c5fb67]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Phone</p>
                    <p className="text-sm">+91 99104 43284</p>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-white/70">
                  <div className="w-10 h-10 rounded-lg bg-[#c5fb67]/10 flex items-center justify-center">
                    <MapPin size={18} className="text-[#c5fb67]" />
                  </div>
                  <div>
                    <p className="text-sm text-white/50">Location</p>
                    <p className="text-sm">New Delhi, India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass p-6 rounded-2xl border border-white/10">
              <h3 className="text-lg font-semibold text-white mb-4">Connect With Me</h3>
              
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 glass rounded-lg text-white/70 hover:text-[#c5fb67] hover:border-[#c5fb67]/50 transition-all duration-300 group"
                    >
                      <Icon size={18} className="group-hover:scale-110 transition-transform" />
                      <span className="text-sm">{link.name}</span>
                      <ExternalLink size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Availability Badge */}
            <div className="glass p-4 rounded-2xl border border-[#c5fb67]/30 flex items-center gap-3">
              <div className="relative">
                <div className="w-3 h-3 bg-[#c5fb67] rounded-full" />
                <div className="absolute inset-0 w-3 h-3 bg-[#c5fb67] rounded-full animate-ping" />
              </div>
              <div>
                <p className="text-sm text-white">Available for freelance</p>
                <p className="text-xs text-white/50">Open to new opportunities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
