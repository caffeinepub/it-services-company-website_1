import { Link } from '@tanstack/react-router';
import { Briefcase, TrendingUp, Users, BarChart3, Target, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export function BusinessManagementPage() {
  const features = [
    {
      icon: Briefcase,
      title: 'Digital Transformation',
      description: 'Modernize your business processes and operations',
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Data-driven strategies for sustainable growth',
    },
    {
      icon: Users,
      title: 'Team Collaboration',
      description: 'Tools and systems for better teamwork',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Reporting',
      description: 'Insights to drive better business decisions',
    },
    {
      icon: Target,
      title: 'Process Optimization',
      description: 'Streamline operations for maximum efficiency',
    },
    {
      icon: Workflow,
      title: 'Automation',
      description: 'Automate repetitive tasks and workflows',
    },
  ];

  const services = [
    'Business process analysis and optimization',
    'Digital transformation consulting',
    'Project management solutions',
    'CRM and ERP implementation',
    'Workflow automation',
    'Business intelligence and analytics',
    'Change management support',
    'Training and documentation',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-blue-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20">
                <Briefcase className="h-4 w-4 text-indigo-500" />
                <span className="text-sm font-medium text-indigo-500">Business Management</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Transform Your
                <span className="block bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent">
                  Business Operations
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Optimize processes, improve efficiency, and drive growth with our comprehensive 
                business management and digital transformation solutions.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
                >
                  Optimize Your Business
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/business-management.dim_600x400.jpg"
                alt="Business Management"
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
            <h2 className="text-4xl font-bold mb-4">Comprehensive Business Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From strategy to execution, we help you achieve operational excellence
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center mb-4">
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

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Our Management Services</h2>
              <p className="text-lg text-muted-foreground">
                End-to-end support for your business transformation journey
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-indigo-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Why Invest in Business Management?</h2>
            <p className="text-lg text-muted-foreground">
              The impact of optimized business operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Efficiency Gain', description: 'Reduce operational costs and time', metric: '+50%' },
              { title: 'Revenue Growth', description: 'Increase revenue through optimization', metric: '+35%' },
              { title: 'Employee Satisfaction', description: 'Improve team productivity and morale', metric: '+40%' },
            ].map((benefit, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6 text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-500 to-blue-500 bg-clip-text text-transparent mb-2">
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
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-indigo-500/10 to-blue-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Business?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's work together to optimize your operations and drive sustainable growth.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-blue-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300"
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
