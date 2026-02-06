import { Link } from '@tanstack/react-router';
import { Smartphone, Tablet, Monitor, Zap, Users, TrendingUp, ArrowRight, CheckCircle2 } from 'lucide-react';

export function AppDevelopmentPage() {
  const features = [
    {
      icon: Smartphone,
      title: 'Native iOS & Android',
      description: 'Platform-specific apps with optimal performance',
    },
    {
      icon: Tablet,
      title: 'Cross-Platform',
      description: 'React Native and Flutter for multi-platform reach',
    },
    {
      icon: Monitor,
      title: 'Desktop Apps',
      description: 'Electron-based applications for Windows, Mac, and Linux',
    },
    {
      icon: Zap,
      title: 'High Performance',
      description: 'Optimized for speed and smooth user experience',
    },
    {
      icon: Users,
      title: 'User-Centric Design',
      description: 'Intuitive interfaces that users love',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Architecture',
      description: 'Built to grow with your business',
    },
  ];

  const platforms = ['iOS', 'Android', 'React Native', 'Flutter', 'Electron', 'Progressive Web Apps'];

  const services = [
    'Custom mobile app development',
    'Cross-platform app solutions',
    'App UI/UX design',
    'App testing and QA',
    'App Store optimization',
    'Backend API development',
    'Push notifications and analytics',
    'Maintenance and updates',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20">
                <Smartphone className="h-4 w-4 text-purple-500" />
                <span className="text-sm font-medium text-purple-500">App Development</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Create Stunning
                <span className="block bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Mobile Apps
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                From concept to launch, we build native and cross-platform mobile applications 
                that engage users and drive business growth.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
                >
                  Start Your App
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/app-development-mockup.dim_600x400.jpg"
                alt="App Development"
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
            <h2 className="text-4xl font-bold mb-4">Comprehensive App Development</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver apps that work seamlessly across all platforms and devices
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4">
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
            <h2 className="text-4xl font-bold mb-4">Platforms We Support</h2>
            <p className="text-lg text-muted-foreground">
              Build once, deploy everywhere with our expertise
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="px-6 py-3 bg-card border border-border rounded-full hover:border-purple-500/50 hover:shadow-md transition-all"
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
              <h2 className="text-4xl font-bold mb-4">Our App Development Services</h2>
              <p className="text-lg text-muted-foreground">
                End-to-end solutions for your mobile app needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-purple-500 flex-shrink-0 mt-0.5" />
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
          <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Let's Build Your Next App</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Turn your app idea into reality with our expert development team.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300"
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
