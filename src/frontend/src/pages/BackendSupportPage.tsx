import { Link } from '@tanstack/react-router';
import { Database, Server, Code2, Lock, Zap, GitBranch, ArrowRight, CheckCircle2 } from 'lucide-react';

export function BackendSupportPage() {
  const features = [
    {
      icon: Database,
      title: 'Database Design',
      description: 'Optimized database architecture and management',
    },
    {
      icon: Server,
      title: 'API Development',
      description: 'RESTful and GraphQL APIs built to scale',
    },
    {
      icon: Code2,
      title: 'Server-Side Logic',
      description: 'Robust backend systems and business logic',
    },
    {
      icon: Lock,
      title: 'Security First',
      description: 'Authentication, authorization, and data protection',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Fast, efficient, and optimized backend services',
    },
    {
      icon: GitBranch,
      title: 'Integration',
      description: 'Third-party API and service integration',
    },
  ];

  const services = [
    'RESTful API development',
    'GraphQL API implementation',
    'Microservices architecture',
    'Database design and optimization',
    'Authentication and authorization',
    'Payment gateway integration',
    'Real-time data processing',
    'Backend maintenance and support',
  ];

  const technologies = ['Node.js', 'Python', 'Java', 'Go', 'PostgreSQL', 'MongoDB', 'Redis', 'RabbitMQ'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-red-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20">
                <Database className="h-4 w-4 text-orange-500" />
                <span className="text-sm font-medium text-orange-500">Backend Support</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Powerful
                <span className="block bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                  Backend Solutions
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Build robust, scalable, and secure backend systems that power your applications. 
                From APIs to databases, we handle the server-side complexity.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
                >
                  Build Your Backend
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/backend-development.dim_600x400.jpg"
                alt="Backend Development"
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
            <h2 className="text-4xl font-bold mb-4">Complete Backend Development</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for a solid backend infrastructure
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mb-4">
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
            <h2 className="text-4xl font-bold mb-4">Backend Technologies</h2>
            <p className="text-lg text-muted-foreground">
              Modern tools and frameworks for robust backend systems
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-card border border-border rounded-full hover:border-orange-500/50 hover:shadow-md transition-all"
              >
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Backend Services</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive server-side development and support
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Need Backend Expertise?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's build a backend system that's fast, secure, and scalable.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all duration-300"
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
