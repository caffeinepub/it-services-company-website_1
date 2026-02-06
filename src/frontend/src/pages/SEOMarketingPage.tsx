import { Link } from '@tanstack/react-router';
import { TrendingUp, Search, Target, BarChart3, Users, Megaphone, ArrowRight, CheckCircle2 } from 'lucide-react';

export function SEOMarketingPage() {
  const features = [
    {
      icon: Search,
      title: 'SEO Optimization',
      description: 'Rank higher on search engines and drive organic traffic',
    },
    {
      icon: Target,
      title: 'Targeted Campaigns',
      description: 'Reach the right audience at the right time',
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Data-driven decisions for better ROI',
    },
    {
      icon: Users,
      title: 'Social Media Marketing',
      description: 'Engage your audience across all platforms',
    },
    {
      icon: Megaphone,
      title: 'Content Marketing',
      description: 'Compelling content that converts',
    },
    {
      icon: TrendingUp,
      title: 'Growth Strategy',
      description: 'Sustainable growth for your business',
    },
  ];

  const services = [
    'Search Engine Optimization (SEO)',
    'Pay-Per-Click (PPC) Advertising',
    'Social Media Marketing',
    'Content Marketing Strategy',
    'Email Marketing Campaigns',
    'Conversion Rate Optimization',
    'Marketing Analytics & Reporting',
    'Brand Strategy & Positioning',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20">
                <TrendingUp className="h-4 w-4 text-green-500" />
                <span className="text-sm font-medium text-green-500">SEO & Digital Marketing</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Grow Your
                <span className="block bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                  Online Presence
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Drive traffic, generate leads, and increase revenue with data-driven digital marketing 
                strategies that deliver measurable results.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
                >
                  Boost Your Marketing
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/seo-marketing-dashboard.dim_600x400.jpg"
                alt="SEO Marketing"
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
            <h2 className="text-4xl font-bold mb-4">Complete Digital Marketing Solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From SEO to social media, we cover all aspects of digital marketing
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-4">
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
              <h2 className="text-4xl font-bold mb-4">Our Marketing Services</h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive strategies to grow your business online
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{service}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Proven Results</h2>
            <p className="text-lg text-muted-foreground">
              Our marketing strategies deliver real, measurable outcomes
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '300%', label: 'Average ROI Increase' },
              { value: '150%', label: 'Traffic Growth' },
              { value: '85%', label: 'Lead Generation Boost' },
              { value: '200+', label: 'Successful Campaigns' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Accelerate Your Growth?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's create a custom marketing strategy that drives results for your business.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-green-500/50 transition-all duration-300"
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
