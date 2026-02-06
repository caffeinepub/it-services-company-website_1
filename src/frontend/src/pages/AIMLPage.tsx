import { Link } from '@tanstack/react-router';
import { Brain, Cpu, Sparkles, Bot, LineChart, Workflow, ArrowRight, CheckCircle2 } from 'lucide-react';

export function AIMLPage() {
  const features = [
    {
      icon: Brain,
      title: 'Machine Learning',
      description: 'Custom ML models trained on your data',
    },
    {
      icon: Bot,
      title: 'AI Agents',
      description: 'Intelligent automation for business processes',
    },
    {
      icon: Cpu,
      title: 'Deep Learning',
      description: 'Neural networks for complex problem-solving',
    },
    {
      icon: LineChart,
      title: 'Predictive Analytics',
      description: 'Forecast trends and make data-driven decisions',
    },
    {
      icon: Sparkles,
      title: 'Natural Language Processing',
      description: 'Understand and generate human language',
    },
    {
      icon: Workflow,
      title: 'Process Automation',
      description: 'Streamline operations with intelligent systems',
    },
  ];

  const solutions = [
    'Custom AI/ML model development',
    'Chatbots and virtual assistants',
    'Computer vision applications',
    'Recommendation systems',
    'Fraud detection and prevention',
    'Sentiment analysis',
    'Predictive maintenance',
    'AI integration and deployment',
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-purple-500/10 to-primary/10" />
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20">
                <Brain className="h-4 w-4 text-violet-500" />
                <span className="text-sm font-medium text-violet-500">AI/ML Solutions</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Harness the Power of
                <span className="block bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent">
                  Artificial Intelligence
                </span>
              </h1>
              
              <p className="text-lg text-muted-foreground">
                Transform your business with cutting-edge AI and machine learning solutions. 
                Automate processes, gain insights, and stay ahead of the competition.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <a
                  href="mailto:hello@technova.com"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-violet-500/50 transition-all duration-300"
                >
                  Explore AI Solutions
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="/assets/generated/ai-ml-visualization.dim_600x400.jpg"
                alt="AI/ML Solutions"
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
            <h2 className="text-4xl font-bold mb-4">Advanced AI/ML Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Leverage the latest in artificial intelligence and machine learning technology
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
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center mb-4">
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

      {/* Solutions Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">AI/ML Solutions We Offer</h2>
              <p className="text-lg text-muted-foreground">
                From concept to deployment, we deliver intelligent solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {solutions.map((solution, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-violet-500 flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{solution}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Real-World Impact</h2>
            <p className="text-lg text-muted-foreground">
              See how AI/ML transforms businesses across industries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'E-commerce',
                description: 'Personalized recommendations increased sales by 45%',
                metric: '+45%',
              },
              {
                title: 'Healthcare',
                description: 'AI diagnostics improved accuracy by 30%',
                metric: '+30%',
              },
              {
                title: 'Finance',
                description: 'Fraud detection reduced losses by 60%',
                metric: '-60%',
              },
            ].map((useCase, index) => (
              <div key={index} className="bg-card border border-border rounded-xl p-6">
                <div className="text-3xl font-bold bg-gradient-to-r from-violet-500 to-purple-500 bg-clip-text text-transparent mb-2">
                  {useCase.metric}
                </div>
                <h3 className="text-xl font-semibold mb-2">{useCase.title}</h3>
                <p className="text-muted-foreground">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-br from-violet-500/10 to-purple-500/10 border border-border rounded-2xl p-12 text-center">
            <h2 className="text-4xl font-bold mb-4">Ready to Embrace AI?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how AI and machine learning can revolutionize your business operations.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:hello@technova.com"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-purple-500 px-8 py-4 text-base font-semibold text-white hover:shadow-lg hover:shadow-violet-500/50 transition-all duration-300"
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
