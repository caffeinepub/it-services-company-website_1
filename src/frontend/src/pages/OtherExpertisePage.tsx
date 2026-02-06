import { Link } from '@tanstack/react-router';
import { Palette, Settings, Lightbulb, Wrench, Shield, Rocket, ArrowRight } from 'lucide-react';

export function OtherExpertisePage() {
  const expertise = [
    {
      icon: Palette,
      title: 'UX/UI Design',
      description: 'Beautiful, intuitive interfaces that users love. We create designs that combine aesthetics with functionality.',
      gradient: 'from-pink-500 to-rose-500',
      features: ['User research and personas', 'Wireframing and prototyping', 'Visual design systems', 'Usability testing'],
    },
    {
      icon: Settings,
      title: 'DevOps',
      description: 'Streamline your development and operations with modern DevOps practices and automation.',
      gradient: 'from-cyan-500 to-blue-500',
      features: ['CI/CD pipeline setup', 'Infrastructure as Code', 'Container orchestration', 'Monitoring and logging'],
    },
    {
      icon: Lightbulb,
      title: 'IT Consulting',
      description: 'Strategic technology guidance to help you make informed decisions and achieve your goals.',
      gradient: 'from-amber-500 to-orange-500',
      features: ['Technology assessment', 'Architecture planning', 'Vendor selection', 'Digital strategy'],
    },
    {
      icon: Wrench,
      title: 'System Integration',
      description: 'Connect your systems and applications for seamless data flow and improved efficiency.',
      gradient: 'from-emerald-500 to-green-500',
      features: ['API integration', 'Legacy system modernization', 'Data migration', 'Third-party integrations'],
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with comprehensive security solutions and best practices.',
      gradient: 'from-red-500 to-pink-500',
      features: ['Security audits', 'Penetration testing', 'Compliance consulting', 'Security training'],
    },
    {
      icon: Rocket,
      title: 'Startup Support',
      description: 'From MVP to scale, we help startups build and grow their technology foundation.',
      gradient: 'from-violet-500 to-purple-500',
      features: ['MVP development', 'Technical co-founding', 'Scalability planning', 'Investor pitch support'],
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 via-rose-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 border border-pink-500/20">
              <Rocket className="h-4 w-4 text-pink-500" />
              <span className="text-sm font-medium text-pink-500">Additional Expertise</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              More Ways We Can
              <span className="block bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
                Help Your Business
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond our core services, we offer a wide range of specialized expertise to support 
              every aspect of your digital journey.
            </p>
          </div>
        </div>
      </section>

      {/* Expertise Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {expertise.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="group bg-card border border-border rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-start gap-6">
                    <div className={`h-16 w-16 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                      <p className="text-muted-foreground mb-4">{item.description}</p>
                      
                      <div className="space-y-2">
                        {item.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <div className={`h-1.5 w-1.5 rounded-full bg-gradient-to-r ${item.gradient}`} />
                            <span className="text-foreground/80">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Why Choose TechNova?</h2>
              <p className="text-lg text-muted-foreground">
                We bring together expertise, experience, and innovation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Expert Team',
                  description: 'Seasoned professionals with years of industry experience',
                },
                {
                  title: 'Proven Track Record',
                  description: '500+ successful projects delivered worldwide',
                },
                {
                  title: 'Client-Focused',
                  description: 'Your success is our priority, always',
                },
              ].map((item, index) => (
                <div key={index} className="text-center">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Let's Discuss Your Project</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              No matter what your digital needs are, we have the expertise to help. 
              Get in touch to explore how we can work together.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300"
              >
                Contact Us
                <ArrowRight className="h-5 w-5" />
              </a>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-border bg-background px-8 py-4 text-base font-semibold text-foreground hover:bg-accent/20 transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
