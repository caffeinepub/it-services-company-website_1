import { Link } from '@tanstack/react-router';
import { Code, Palette, Zap, Shield, Smartphone, Globe, ArrowRight, CheckCircle2 } from 'lucide-react';

export function WebDevelopmentPage() {
  const features = [
    {
      icon: Code,
      title: 'Modern Frameworks',
      description: 'React, Next.js, Vue, Angular - we use the latest technologies',
    },
    {
      icon: Palette,
      title: 'Beautiful Design',
      description: 'Stunning, user-friendly interfaces that convert visitors',
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance for the best user experience',
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive',
      description: 'Perfect experience on all devices and screen sizes',
    },
    {
      icon: Globe,
      title: 'SEO Optimized',
      description: 'Built for search engines from the ground up',
    },
  ];

  const technologies = [
    'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'GraphQL',
    'PostgreSQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes', 'CI/CD',
  ];

  const benefits = [
    'Custom web applications tailored to your needs',
    'E-commerce platforms with payment integration',
    'Progressive Web Apps (PWAs)',
    'Content Management Systems (CMS)',
    'API development and integration',
    'Performance optimization and monitoring',
    'Ongoing maintenance and support',
    'Scalable architecture for growth',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20">
                <Code className="h-4 w-4 text-blue-500" />
                <span className="text-sm font-medium text-blue-500">Web Development</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Build Powerful
                <span className="block bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent">
                  Web Solutions
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Transform your vision into reality with custom web applications that drive results. 
                We create scalable, secure, and stunning websites that your users will love.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
                >
                  Start Your Project
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/web-development-concept.dim_600x400.jpg"
                alt="Web Development"
                className="rounded-2xl shadow-2xl border border-border/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Web Development Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine technical expertise with creative design to deliver exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow"
                >
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Technologies We Use</h2>
            <p className="text-lg text-muted-foreground">
              Cutting-edge tools and frameworks for modern web development
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-card border border-border rounded-full hover:border-primary/50 hover:shadow-md transition-all"
              >
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">What We Deliver</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive web development services for every need
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-blue-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Build Something Amazing?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss your web development project and create a solution that exceeds your expectations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300"
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-background px-8 py-4 text-base font-semibold text-foreground hover:bg-accent/20 transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
