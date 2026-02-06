import { Link } from '@tanstack/react-router';
import { Code, Smartphone, TrendingUp, Brain, Cloud, Database, Briefcase, Sparkles, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

export function HomePage() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Modern, responsive websites built with cutting-edge technologies.',
      link: '/web-development',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Smartphone,
      title: 'App Development',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      link: '/app-development',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      icon: TrendingUp,
      title: 'SEO & Marketing',
      description: 'Data-driven digital marketing strategies that deliver results.',
      link: '/seo-marketing',
      gradient: 'from-green-500 to-emerald-500',
    },
    {
      icon: Brain,
      title: 'AI/ML Agents',
      description: 'Intelligent automation and machine learning solutions.',
      link: '/ai-ml-agents',
      gradient: 'from-violet-500 to-purple-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Services',
      description: 'AWS and GCP infrastructure, migration, and optimization.',
      link: '/cloud-services',
      gradient: 'from-sky-500 to-blue-500',
    },
    {
      icon: Database,
      title: 'Backend Support',
      description: 'Robust server-side development and API services.',
      link: '/backend-support',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      icon: Briefcase,
      title: 'Business Management',
      description: 'Digital transformation and process optimization solutions.',
      link: '/business-management',
      gradient: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Sparkles,
      title: 'Other Expertise',
      description: 'UX/UI Design, DevOps, IT Consulting, and more.',
      link: '/other-expertise',
      gradient: 'from-pink-500 to-rose-500',
    },
  ];

  const clients = [
    'Global Tech Corp',
    'Innovation Labs',
    'Digital Ventures',
    'Future Systems',
    'Smart Solutions',
    'Cloud Dynamics',
  ];

  const testimonials = [
    {
      quote: "TechNova transformed our digital presence completely. Their expertise in web development and cloud services is unmatched.",
      author: "Sarah Johnson",
      role: "CTO, Innovation Labs",
    },
    {
      quote: "The AI/ML solutions they delivered exceeded our expectations. Our efficiency increased by 300% in just 3 months.",
      author: "Michael Chen",
      role: "CEO, Smart Solutions",
    },
    {
      quote: "Professional, innovative, and results-driven. TechNova is our go-to partner for all digital initiatives.",
      author: "Emily Rodriguez",
      role: "Director, Digital Ventures",
    },
  ];

  const stats = [
    { value: '500+', label: 'Projects Delivered' },
    { value: '50+', label: 'Countries Served' },
    { value: '98%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support Available' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/10 to-secondary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse delay-1000" />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Zap className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">Innovating the Digital Future</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  Digital Vision
                </span>
                Into Reality
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
                We deliver world-class IT solutions that drive growth, innovation, and success for businesses worldwide. 
                From AI to cloud infrastructure, we've got you covered.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/web-development"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 text-base font-semibold text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
                >
                  Explore Services
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-background/50 backdrop-blur px-8 py-4 text-base font-semibold text-foreground hover:bg-accent/20 hover:border-primary/50 transition-all duration-300"
                >
                  Get in Touch
                </a>
              </div>

              <div className="flex flex-wrap gap-6 pt-4">
                {stats.slice(0, 2).map((stat, index) => (
                  <div key={index} className="flex flex-col">
                    <span className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative animate-in fade-in slide-in-from-right duration-1000 delay-300">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                <img
                  src="/assets/generated/hero-tech-background.dim_1200x600.jpg"
                  alt="Technology Innovation"
                  className="w-full h-auto"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-6 -left-6 bg-card border border-border rounded-xl p-4 shadow-xl backdrop-blur animate-float">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                    <CheckCircle2 className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Project Success</p>
                    <p className="text-xs text-muted-foreground">98% Rate</p>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-card border border-border rounded-xl p-4 shadow-xl backdrop-blur animate-float delay-500">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent to-secondary flex items-center justify-center">
                    <Zap className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Fast Delivery</p>
                    <p className="text-xs text-muted-foreground">On-Time Always</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5 border-y border-border/40">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Link
                  key={index}
                  to={service.link}
                  className="group relative bg-card border border-border rounded-2xl p-6 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                  
                  <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {service.description}
                  </p>
                  
                  <div className="flex items-center gap-2 text-sm font-medium text-primary">
                    Learn More
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Indicators - Clients */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Industry Leaders</span>
            </h2>
            <p className="text-muted-foreground">Join hundreds of satisfied clients worldwide</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clients.map((client, index) => (
              <div
                key={index}
                className="flex items-center justify-center p-6 bg-card border border-border rounded-xl hover:shadow-lg transition-shadow"
              >
                <span className="text-sm font-semibold text-muted-foreground text-center">
                  {client}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Clients Say</span>
            </h2>
            <p className="text-lg text-muted-foreground">Real results from real partnerships</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 text-primary fill-current" viewBox="0 0 20 20">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary opacity-10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Transform</span> Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Let's discuss how our expertise can help you achieve your digital goals. 
            Get in touch today for a free consultation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="mailto:hello@technova.com"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-8 py-4 text-base font-semibold text-primary-foreground hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105"
            >
              Start Your Project
              <ArrowRight className="h-5 w-5" />
            </a>
            <Link
              to="/other-expertise"
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-background/50 backdrop-blur px-8 py-4 text-base font-semibold text-foreground hover:bg-accent/20 hover:border-primary/50 transition-all duration-300"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
