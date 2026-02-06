import { Outlet, Link, useLocation } from '@tanstack/react-router';
import { Menu, X, Mail, MapPin } from 'lucide-react';
import { SiLinkedin, SiGithub, SiX } from 'react-icons/si';
import { useState } from 'react';

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/web-development', label: 'Web Dev' },
    { path: '/app-development', label: 'App Dev' },
    { path: '/seo-marketing', label: 'SEO/Marketing' },
    { path: '/ai-ml-agents', label: 'AI/ML' },
    { path: '/cloud-services', label: 'Cloud' },
    { path: '/backend-support', label: 'Backend' },
    { path: '/business-management', label: 'Business' },
    { path: '/other-expertise', label: 'More' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <img
                  src="/assets/generated/it-company-logo-transparent.dim_200x200.png"
                  alt="Company Logo"
                  className="h-12 w-12 transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent opacity-0 group-hover:opacity-20 rounded-full transition-opacity" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                  TechNova Solutions
                </span>
                <span className="text-xs text-muted-foreground">Digital Innovation Experts</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30'
                      : 'text-foreground/80 hover:text-primary hover:bg-accent/10'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden border-t border-border/40 py-4 animate-in slide-in-from-top-2">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                      isActive(link.path)
                        ? 'bg-gradient-to-r from-primary/20 to-accent/20 text-primary'
                        : 'text-foreground/80 hover:bg-accent/10'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="relative border-t border-border/40 bg-gradient-to-br from-background via-accent/5 to-primary/5 mt-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto px-4 py-12 relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* About */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <img
                  src="/assets/generated/it-company-logo-transparent.dim_200x200.png"
                  alt="Company Logo"
                  className="h-10 w-10"
                />
                <span className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  TechNova Solutions
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4 max-w-md">
                Empowering businesses worldwide with cutting-edge digital solutions. From web and mobile development 
                to AI/ML and cloud services, we transform ideas into reality.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label="LinkedIn"
                >
                  <SiLinkedin className="h-5 w-5" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label="GitHub"
                >
                  <SiGithub className="h-5 w-5" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                  aria-label="X (Twitter)"
                >
                  <SiX className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-foreground">Services</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/web-development" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Web Development
                  </Link>
                </li>
                <li>
                  <Link to="/app-development" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    App Development
                  </Link>
                </li>
                <li>
                  <Link to="/ai-ml-agents" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    AI/ML Solutions
                  </Link>
                </li>
                <li>
                  <Link to="/cloud-services" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Cloud Services
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-foreground">Contact</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">
                    Global Headquarters<br />
                    Innovation District
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                  <a href="mailto:hello@technova.com" className="text-muted-foreground hover:text-primary transition-colors">
                    hello@technova.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border/40 mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>
              © 2025. Built with <span className="text-primary">♥</span> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
