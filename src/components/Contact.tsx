"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="20"
    height="20"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorText, setErrorText] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setIsSubmitted(false);
    setErrorText("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      
      // Clear success message after 7 seconds
      setTimeout(() => setIsSubmitted(false), 7000);
    } catch (err: any) {
      console.error("Form submit error:", err);
      setErrorText(err.message || "Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      label: "Email",
      value: "akshaytare971@gmail.com",
      href: "mailto:akshaytare971@gmail.com",
      icon: Mail,
    },
    {
      label: "Phone",
      value: "7678044654",
      href: "tel:7678044654",
      icon: Phone,
    },
    {
      label: "Location",
      value: "Thane, Maharashtra, India",
      href: "https://maps.google.com/?q=Thane",
      icon: MapPin,
    },
    {
      label: "GitHub Profile",
      value: "github.com/Akshay-Tare",
      href: "https://github.com", // Placeholder URL as exact slug wasn't fully specified
      icon: GithubIcon,
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-navy-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-accent to-cyan-accent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left: Contact Info Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white mb-4 font-mono">Contact Information</h3>
            <p className="text-sm text-gray-400 mb-8 leading-relaxed">
              If you are looking for a creative developer to help build custom responsive frontends, optimize mobile game loops, 
              or produce graphic assets for campaigns, feel free to reach out!
            </p>

            <div className="space-y-4">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <a
                    key={idx}
                    href={info.href}
                    target={info.href.startsWith("http") ? "_blank" : undefined}
                    rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-4 p-4 rounded-xl glass-panel border border-white/5 hover:border-cyan-accent/25 transition-all duration-300 group"
                  >
                    <div className="p-2.5 rounded-lg bg-white/5 group-hover:bg-cyan-accent/15 group-hover:text-cyan-accent text-gray-300 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 font-mono font-medium">{info.label}</p>
                      <p className="text-sm font-semibold text-white group-hover:text-cyan-accent transition-colors duration-200 mt-0.5">
                        {info.value}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: Message Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 rounded-2xl border border-white/5">
              <h3 className="text-xl font-bold text-white mb-6 font-mono">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/30 transition-all font-sans"
                      placeholder="John Doe"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/30 transition-all font-sans"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/30 transition-all font-sans"
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5 font-mono">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-accent/50 focus:ring-1 focus:ring-cyan-accent/30 transition-all resize-none font-sans"
                    placeholder="Hello, I'd like to talk about..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-6 py-3.5 bg-gradient-to-r from-purple-accent to-cyan-accent text-white text-sm font-semibold rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-cyan-accent/15"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>

              {/* Success Notification */}
              {isSubmitted && (
                <div className="flex items-center gap-3.5 mt-5 p-4 rounded-xl bg-cyan-accent/10 border border-cyan-accent/20 text-cyan-accent text-sm animate-pulse">
                  <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  <span>Your message has been submitted successfully! I'll get back to you shortly.</span>
                </div>
              )}

              {/* Error Notification */}
              {errorText && (
                <div className="flex items-center gap-3.5 mt-5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span>{errorText}</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
