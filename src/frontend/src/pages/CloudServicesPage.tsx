import { Link } from '@tanstack/react-router';
import { Cloud, Server, Shield, Zap, Database, Network, ArrowRight, CheckCircle2 } from 'lucide-react';

export function CloudServicesPage() {
  const features = [
    {
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamless transition to AWS or GCP infrastructure',
    },
    {
      icon: Server,
      title: 'Infrastructure Setup',
      description: 'Scalable and reliable cloud architecture',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      description: 'Enterprise-grade security and data protection',
    },
    {
      icon: Zap,
      title: 'Performance Optimization',
      description: 'Fast, efficient, and cost-effective solutions',
    },
    {
      icon: Database,
      title: 'Data Management',
      description: 'Robust database solutions and backups',
    },
    {
      icon: Network,
      title: 'DevOps Integration',
      description: 'CI/CD pipelines and automation',
    },
  ];

  const services = [
    'AWS and GCP cloud architecture',
    'Cloud migration and modernization',
    'Kubernetes and container orchestration',
    'Serverless computing solutions',
    'Cloud security and compliance',
    'Cost optimization strategies',
    'Disaster recovery planning',
    '24/7 monitoring and support',
  ];

  const platforms = ['AWS', 'Google Cloud Platform', 'Kubernetes', 'Docker', 'Terraform', 'CloudFormation'];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-500/10 via-blue-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20">
                <Cloud className="h-4 w-4 text-sky-500" />
                <span className="text-sm font-medium text-sky-500">Cloud Services</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Scale Your Business with
                <span className="block bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent">
                  Cloud Infrastructure
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Leverage the power of AWS and GCP to build scalable, secure, and cost-effective 
                cloud solutions that grow with your business.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-sky-500/50 transition-all duration-300"
                >
                  Start Cloud Journey
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/cloud-services-diagram.dim_600x400.jpg"
                alt="Cloud Services"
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
            <h2 className="text-4xl font-bold mb-4">Comprehensive Cloud Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From migration to optimization, we handle all aspects of cloud infrastructure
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-sky-500 to-blue-500 flex items-center justify-center mb-4">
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

      {/* Platforms Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Cloud Platforms & Technologies</h2>
            <p className="text-lg text-muted-foreground">
              Expert knowledge across major cloud providers and tools
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-card border border-border rounded-full hover:border-sky-500/50 hover:shadow-md transition-all"
              >
                <span className="font-medium">{platform}</span>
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
              <h2 className="text-4xl font-bold mb-4">Our Cloud Services</h2>
              <p className="text-lg text-muted-foreground">
                End-to-end cloud solutions for modern businesses
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Choose Cloud?</h2>
            <p className="text-lg text-muted-foreground">
              The advantages of modern cloud infrastructure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Cost Savings', description: 'Reduce infrastructure costs by up to 40%', metric: '-40%' },
              { title: 'Scalability', description: 'Scale resources instantly based on demand', metric: '∞' },
              { title: 'Reliability', description: '99.99% uptime with redundant systems', metric: '99.99%' },
            ].map((benefit, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-sky-500 to-blue-500 bg-clip-text text-transparent mb-2">
                  {benefit.metric}
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-sky-500/10 to-blue-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Move to the Cloud?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's build a cloud strategy that drives your business forward.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-sky-500/50 transition-all duration-300"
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
