import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { api, API_BASE_URL } from '@/lib/api';
import { cn } from '@/lib/utils';

type ApiStatus = 'checking' | 'operational' | 'unreachable';

export function Footer() {
  const [status, setStatus] = useState<ApiStatus>('checking');

  useEffect(() => {
    let active = true;
    api
      .health()
      .then((res) => {
        if (active) {
          setStatus(res.status === 'ok' && res.db === 'up' ? 'operational' : 'unreachable');
        }
      })
      .catch(() => {
        if (active) {
          setStatus('unreachable');
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const externalLinks = [
    { label: 'API Docs', href: `${API_BASE_URL}/api-docs` },
    { label: 'GitHub', href: 'https://github.com/methlygupta23/assignment-' }
  ];

  return (
    <footer className="relative border-t border-foreground/10">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-24 grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
          <div className="col-span-2 space-y-6">
            <Link to="/" className="inline-flex items-baseline gap-1.5">
              <span className="text-2xl font-display tracking-tight">Lexicon</span>
              <span className="text-xs font-mono text-muted-foreground uppercase">TM</span>
            </Link>
            <p className="text-muted-foreground leading-relaxed max-w-xs">
              Ten texts in. One sharp analysis out. Built for disciplined editorial synthesis.
            </p>
            <div className="flex items-center gap-6">
              {externalLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors group"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </a>
              ))}
            </div>
          </div>

          <div className="col-span-1">
            <h3 className="text-sm font-medium mb-6">Workspace</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/analyze"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Analyze
                </Link>
              </li>
              <li>
                <Link
                  to="/history"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  History
                </Link>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  How it works
                </a>
              </li>
            </ul>
          </div>

          <div className="col-span-1">
            <h3 className="text-sm font-medium mb-6">Account</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to="/login"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sign in
                </Link>
              </li>
              <li>
                <Link
                  to="/signup"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Get started
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2">
            <h3 className="text-sm font-medium mb-6">Developers</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`${API_BASE_URL}/api-docs`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  OpenAPI Specification
                </a>
              </li>
              <li>
                <a
                  href={`${API_BASE_URL}/api/health`}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Health Endpoint
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/methlygupta23/assignment-"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Source Repository
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Lexicon. All rights reserved.
          </p>
          <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                status === 'operational' && 'bg-green-500',
                status === 'checking' && 'bg-muted-foreground/40',
                status === 'unreachable' && 'bg-destructive'
              )}
            />
            <span>
              {status === 'operational' && 'All systems operational'}
              {status === 'checking' && 'Checking…'}
              {status === 'unreachable' && 'API unreachable'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
