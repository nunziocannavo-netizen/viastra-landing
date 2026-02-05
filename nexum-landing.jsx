import React, { useState, useEffect } from 'react';
import { Send, TrendingUp, Mail, FileText, Target, Palette, ArrowRight, Check, X } from 'lucide-react';

export default function NexumLanding() {
  const [language, setLanguage] = useState('it');
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '' });
  const [showForm, setShowForm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    it: {
      hero: {
        eyebrow: "Strategia Premium per PMI Ambiziose",
        title: ["Smetti di", "competere", "sul prezzo"],
        subtitle: "Servizi analitici avanzati che i tuoi competitor non possono copiare. Da €500.",
        cta: "Scopri come",
        trust: "Già scelto da 47 PMI in Italia, Spagna e LATAM"
      },
      services: {
        title: "Servizi che cambiano il gioco",
        subtitle: "Non facciamo loghi. Costruiamo competitive advantages.",
        items: [
          {
            icon: <FileText className="w-8 h-8" />,
            title: "Analisi Feedback Clienti",
            desc: "Trasformiamo 500+ feedback in 3 azioni concrete. Dashboard interattivo + piano implementazione.",
            price: "Da €500",
            features: ["Pattern nascosti", "Quick wins prioritizzati", "ROI tracking"]
          },
          {
            icon: <Mail className="w-8 h-8" />,
            title: "Analisi Email Strategica",
            desc: "Scopriamo cosa i tuoi clienti vogliono davvero (ma non dicono). AI-powered sentiment analysis.",
            price: "Da €600",
            features: ["Tassonomia bisogni", "Template risposta", "Playbook vendita"]
          },
          {
            icon: <Target className="w-8 h-8" />,
            title: "Simulazione Scenari",
            desc: "Modello Monte Carlo con 1000+ simulazioni. Decidi con dati, non con 'sensazioni'.",
            price: "Da €800",
            features: ["Best/worst case", "Sensitivity analysis", "Dashboard live"]
          },
          {
            icon: <TrendingUp className="w-8 h-8" />,
            title: "Ottimizzazione Web",
            desc: "Audit conversion + redesign A/B test ready. Aumenta vendite senza aumentare traffico.",
            price: "Da €700",
            features: ["Heatmap analysis", "Copy ottimizzato", "Wireframe HQ"]
          },
          {
            icon: <Palette className="w-8 h-8" />,
            title: "Design Premium",
            desc: "Brand identity che comunica premium (non 'fatto con Canva'). Logo + guidelines.",
            price: "Da €1.200",
            features: ["Research competitor", "3 concept", "File sorgente"]
          }
        ]
      },
      specialists: {
        title: "I nostri specialist",
        subtitle: "Top 5% freelancer. Selezionati, non algoritmi."
      },
      form: {
        title: "Inizia ora",
        subtitle: "Analisi gratuita del tuo caso (15 min call)",
        name: "Nome completo",
        email: "Email aziendale",
        company: "Azienda",
        service: "Servizio di interesse",
        submit: "Richiedi consulenza →",
        success: "Ricevuto! Ti contattiamo entro 24h.",
        selectService: "Seleziona servizio..."
      },
      why: {
        title: "Perché non Fiverr o McKinsey?",
        fiverr: {
          title: "vs Fiverr/Upwork",
          problems: ["Race to bottom pricing", "Freelancer generici", "Zero strategia"],
          solution: "Specialist premium. Non 'fai questo', ma 'ecco come vincere'."
        },
        mckinsey: {
          title: "vs Big Consulting",
          problems: ["€50k+ progetti", "6 mesi deliverable", "Deck teorici"],
          solution: "Stessa qualità. 1/10 del costo. Delivery in 2-4 settimane."
        }
      }
    },
    es: {
      hero: {
        eyebrow: "Estrategia Premium para PYMEs Ambiciosas",
        title: ["Deja de", "competir", "en precio"],
        subtitle: "Servicios analíticos avanzados que tus competidores no pueden copiar. Desde €500.",
        cta: "Descubre cómo",
        trust: "Ya elegido por 47 PYMEs en Italia, España y LATAM"
      },
      services: {
        title: "Servicios que cambian el juego",
        subtitle: "No hacemos logos. Construimos ventajas competitivas.",
        items: [
          {
            icon: <FileText className="w-8 h-8" />,
            title: "Análisis Feedback Clientes",
            desc: "Transformamos 500+ feedbacks en 3 acciones concretas. Dashboard interactivo + plan implementación.",
            price: "Desde €500",
            features: ["Patrones ocultos", "Quick wins priorizados", "ROI tracking"]
          },
          {
            icon: <Mail className="w-8 h-8" />,
            title: "Análisis Email Estratégico",
            desc: "Descubrimos qué quieren tus clientes realmente (pero no dicen). AI-powered sentiment analysis.",
            price: "Desde €600",
            features: ["Taxonomía necesidades", "Template respuesta", "Playbook ventas"]
          },
          {
            icon: <Target className="w-8 h-8" />,
            title: "Simulación Escenarios",
            desc: "Modelo Monte Carlo con 1000+ simulaciones. Decide con datos, no con 'sensaciones'.",
            price: "Desde €800",
            features: ["Best/worst case", "Sensitivity analysis", "Dashboard live"]
          },
          {
            icon: <TrendingUp className="w-8 h-8" />,
            title: "Optimización Web",
            desc: "Audit conversión + rediseño A/B test ready. Aumenta ventas sin aumentar tráfico.",
            price: "Desde €700",
            features: ["Heatmap analysis", "Copy optimizado", "Wireframe HQ"]
          },
          {
            icon: <Palette className="w-8 h-8" />,
            title: "Diseño Premium",
            desc: "Brand identity que comunica premium (no 'hecho con Canva'). Logo + guidelines.",
            price: "Desde €1.200",
            features: ["Research competencia", "3 conceptos", "Archivos fuente"]
          }
        ]
      },
      specialists: {
        title: "Nuestros especialistas",
        subtitle: "Top 5% freelancers. Seleccionados, no algoritmos."
      },
      form: {
        title: "Empieza ahora",
        subtitle: "Análisis gratuito de tu caso (15 min call)",
        name: "Nombre completo",
        email: "Email empresarial",
        company: "Empresa",
        service: "Servicio de interés",
        submit: "Solicitar consultoría →",
        success: "¡Recibido! Te contactamos en 24h.",
        selectService: "Selecciona servicio..."
      },
      why: {
        title: "¿Por qué no Fiverr o McKinsey?",
        fiverr: {
          title: "vs Fiverr/Upwork",
          problems: ["Carrera al precio mínimo", "Freelancers genéricos", "Cero estrategia"],
          solution: "Especialistas premium. No 'haz esto', sino 'así es como ganas'."
        },
        mckinsey: {
          title: "vs Big Consulting",
          problems: ["€50k+ proyectos", "6 meses entrega", "Decks teóricos"],
          solution: "Misma calidad. 1/10 del costo. Entrega en 2-4 semanas."
        }
      }
    },
    en: {
      hero: {
        eyebrow: "Premium Strategy for Ambitious SMBs",
        title: ["Stop", "competing", "on price"],
        subtitle: "Advanced analytics your competitors can't copy. From €500.",
        cta: "Discover how",
        trust: "Trusted by 47 SMBs across Italy, Spain & LATAM"
      },
      services: {
        title: "Game-changing services",
        subtitle: "We don't make logos. We build competitive advantages.",
        items: [
          {
            icon: <FileText className="w-8 h-8" />,
            title: "Customer Feedback Analysis",
            desc: "Transform 500+ feedbacks into 3 concrete actions. Interactive dashboard + implementation plan.",
            price: "From €500",
            features: ["Hidden patterns", "Prioritized quick wins", "ROI tracking"]
          },
          {
            icon: <Mail className="w-8 h-8" />,
            title: "Strategic Email Analysis",
            desc: "Discover what customers really want (but don't say). AI-powered sentiment analysis.",
            price: "From €600",
            features: ["Needs taxonomy", "Response templates", "Sales playbook"]
          },
          {
            icon: <Target className="w-8 h-8" />,
            title: "Scenario Simulation",
            desc: "Monte Carlo model with 1000+ simulations. Decide with data, not 'gut feeling'.",
            price: "From €800",
            features: ["Best/worst case", "Sensitivity analysis", "Live dashboard"]
          },
          {
            icon: <TrendingUp className="w-8 h-8" />,
            title: "Web Optimization",
            desc: "Conversion audit + A/B test ready redesign. Increase sales without more traffic.",
            price: "From €700",
            features: ["Heatmap analysis", "Optimized copy", "HQ wireframes"]
          },
          {
            icon: <Palette className="w-8 h-8" />,
            title: "Premium Design",
            desc: "Brand identity that screams premium (not 'made with Canva'). Logo + guidelines.",
            price: "From €1,200",
            features: ["Competitor research", "3 concepts", "Source files"]
          }
        ]
      },
      specialists: {
        title: "Our specialists",
        subtitle: "Top 5% freelancers. Curated, not algorithmic."
      },
      form: {
        title: "Start now",
        subtitle: "Free case analysis (15 min call)",
        name: "Full name",
        email: "Business email",
        company: "Company",
        service: "Service of interest",
        submit: "Request consultation →",
        success: "Received! We'll contact you within 24h.",
        selectService: "Select service..."
      },
      why: {
        title: "Why not Fiverr or McKinsey?",
        fiverr: {
          title: "vs Fiverr/Upwork",
          problems: ["Race to bottom pricing", "Generic freelancers", "Zero strategy"],
          solution: "Premium specialists. Not 'do this', but 'here's how to win'."
        },
        mckinsey: {
          title: "vs Big Consulting",
          problems: ["€50k+ projects", "6 months delivery", "Theoretical decks"],
          solution: "Same quality. 1/10 the cost. 2-4 weeks delivery."
        }
      }
    }
  };

  const t = content[language];

  const specialists = [
    { name: "Dr. Sofia Martinez", role: "Feedback Analysis Lead", exp: "12y", specialty: "E-commerce Retention", img: "🎯" },
    { name: "Marco Bianchi", role: "Email Intelligence", exp: "9y", specialty: "B2B SaaS", img: "📧" },
    { name: "Ana Rodrigues", role: "Strategic Scenarios", exp: "15y", specialty: "Market Entry", img: "📊" },
    { name: "Luca Romano", role: "Conversion Expert", exp: "11y", specialty: "UX Psychology", img: "🚀" },
    { name: "Carmen Diaz", role: "Brand Strategist", exp: "13y", specialty: "Premium Positioning", img: "💎" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-[#0A2342] text-white font-sans overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Inter:wght@400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        h1, h2, h3 {
          font-family: 'Playfair Display', serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }

        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .gradient-text {
          background: linear-gradient(135deg, #2CA58D 0%, #F46036 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .glass-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }

        .glass-card:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: #2CA58D;
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(44, 165, 141, 0.2);
        }

        .noise-bg {
          position: relative;
        }

        .noise-bg::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          opacity: 0.03;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' /%3E%3C/svg%3E");
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
      `}</style>

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A2342]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#2CA58D] to-[#F46036] rounded-lg flex items-center justify-center font-bold text-xl">
              N
            </div>
            <span className="text-2xl font-bold tracking-tight">NEXUM</span>
          </div>
          <div className="flex gap-4">
            {['it', 'es', 'en'].map(lang => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`px-3 py-1 rounded-md text-sm font-medium transition ${
                  language === lang
                    ? 'bg-[#2CA58D] text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center noise-bg pt-20 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A2342] via-[#0A2342] to-[#2CA58D]/20"></div>
        
        {/* Floating orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#2CA58D]/20 rounded-full blur-3xl animate-float" style={{animationDelay: '0s'}}></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#F46036]/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>

        <div className="relative max-w-6xl mx-auto px-6 text-center z-10">
          <div className="animate-fade-in-up" style={{animationDelay: '0.1s', opacity: 0}}>
            <p className="text-[#2CA58D] text-sm font-semibold tracking-widest uppercase mb-6">
              {t.hero.eyebrow}
            </p>
          </div>
          
          <div className="animate-fade-in-up" style={{animationDelay: '0.2s', opacity: 0}}>
            <h1 className="text-7xl md:text-8xl font-black leading-none mb-8">
              {t.hero.title[0]}<br />
              <span className="gradient-text">{t.hero.title[1]}</span><br />
              {t.hero.title[2]}
            </h1>
          </div>

          <div className="animate-fade-in-up" style={{animationDelay: '0.3s', opacity: 0}}>
            <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 leading-relaxed">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="animate-fade-in-up" style={{animationDelay: '0.4s', opacity: 0}}>
            <button
              onClick={() => setShowForm(true)}
              className="group bg-gradient-to-r from-[#2CA58D] to-[#F46036] text-white px-12 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#2CA58D]/50 transition-all duration-300 inline-flex items-center gap-3"
            >
              {t.hero.cta}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          <div className="animate-fade-in-up mt-16" style={{animationDelay: '0.5s', opacity: 0}}>
            <p className="text-sm text-white/50">
              {t.hero.trust}
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 relative bg-gradient-to-b from-[#0A2342] to-[#0F1419]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-black mb-6">{t.services.title}</h2>
            <p className="text-xl text-white/70">{t.services.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.services.items.map((service, i) => (
              <div key={i} className="glass-card p-8 rounded-2xl group">
                <div className="text-[#2CA58D] mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-white/70 mb-6 leading-relaxed">{service.desc}</p>
                <div className="text-[#F46036] text-2xl font-bold mb-6">{service.price}</div>
                <ul className="space-y-3">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-white/60">
                      <Check className="w-4 h-4 text-[#2CA58D]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why section */}
      <section className="py-32 bg-[#0F1419]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-black text-center mb-20">{t.why.title}</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="glass-card p-10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-[#2CA58D]">{t.why.fiverr.title}</h3>
              <div className="space-y-4 mb-8">
                {t.why.fiverr.problems.map((prob, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70">{prob}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#2CA58D] mt-1 flex-shrink-0" />
                  <span className="font-semibold">{t.why.fiverr.solution}</span>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 text-[#F46036]">{t.why.mckinsey.title}</h3>
              <div className="space-y-4 mb-8">
                {t.why.mckinsey.problems.map((prob, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-400 mt-1 flex-shrink-0" />
                    <span className="text-white/70">{prob}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-6">
                <div className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-[#2CA58D] mt-1 flex-shrink-0" />
                  <span className="font-semibold">{t.why.mckinsey.solution}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialists */}
      <section className="py-32 bg-gradient-to-b from-[#0F1419] to-[#0A2342]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-4">{t.specialists.title}</h2>
            <p className="text-xl text-white/70">{t.specialists.subtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {specialists.map((spec, i) => (
              <div key={i} className="glass-card p-6 rounded-2xl text-center group hover:scale-105 transition-transform">
                <div className="text-6xl mb-4">{spec.img}</div>
                <h3 className="font-bold text-lg mb-1">{spec.name}</h3>
                <p className="text-sm text-[#2CA58D] mb-2">{spec.role}</p>
                <div className="flex justify-center gap-4 text-xs text-white/50 mb-3">
                  <span>{spec.exp}</span>
                  <span>•</span>
                  <span>{spec.specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Form */}
      <section className="py-32 bg-[#0A2342] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#2CA58D]/10 to-[#F46036]/10"></div>
        
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-black mb-4">{t.form.title}</h2>
            <p className="text-xl text-white/70">{t.form.subtitle}</p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="glass-card p-10 rounded-2xl space-y-6">
              <input
                type="text"
                placeholder={t.form.name}
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-white/40 focus:border-[#2CA58D] focus:outline-none transition"
              />
              <input
                type="email"
                placeholder={t.form.email}
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-white/40 focus:border-[#2CA58D] focus:outline-none transition"
              />
              <input
                type="text"
                placeholder={t.form.company}
                value={formData.company}
                onChange={(e) => setFormData({...formData, company: e.target.value})}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white placeholder-white/40 focus:border-[#2CA58D] focus:outline-none transition"
              />
              <select
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 text-white focus:border-[#2CA58D] focus:outline-none transition"
              >
                <option value="" className="bg-[#0A2342]">{t.form.selectService}</option>
                {t.services.items.map((s, i) => (
                  <option key={i} value={s.title} className="bg-[#0A2342]">{s.title}</option>
                ))}
              </select>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#2CA58D] to-[#F46036] text-white px-8 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:shadow-[#2CA58D]/50 transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                {t.form.submit}
                <Send className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </button>
            </form>
          ) : (
            <div className="glass-card p-16 rounded-2xl text-center">
              <div className="w-20 h-20 bg-[#2CA58D] rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{t.form.success}</h3>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#2CA58D] to-[#F46036] rounded-lg flex items-center justify-center font-bold text-2xl">
              N
            </div>
            <span className="text-3xl font-bold self-center tracking-tight">NEXUM</span>
          </div>
          <p className="text-white/50 text-sm mb-4">
            {language === 'it' && "Strategia accessibile. Risultati concreti."}
            {language === 'es' && "Estrategia accesible. Resultados reales."}
            {language === 'en' && "Strategic insights. Practical results."}
          </p>
          <p className="text-white/30 text-xs">
            © 2026 NEXUM. {language === 'it' ? 'Tutti i diritti riservati' : language === 'es' ? 'Todos los derechos reservados' : 'All rights reserved'}.
          </p>
        </div>
      </footer>
    </div>
  );
}
