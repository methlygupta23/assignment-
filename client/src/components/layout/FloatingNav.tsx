import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/lib/authContext';
import { cn } from '@/lib/utils';

export function FloatingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLogout = async () => {
    setMobileOpen(false);
    await logout();
    navigate('/login', { replace: true });
  };

  const navLinks = user
    ? [
        { label: 'Analyze', to: '/analyze', isAnchor: false },
        { label: 'History', to: '/history', isAnchor: false }
      ]
    : [{ label: 'How it works', to: '/#how-it-works', isAnchor: true }];

  return (
    <>
      <header
        className={cn(
          'fixed z-50 transition-all duration-500',
          scrolled ? 'top-4 left-4 right-4' : 'top-0 left-0 right-0'
        )}
      >
        <nav
          aria-label="Primary navigation"
          className={cn(
            'mx-auto transition-all duration-500',
            scrolled || mobileOpen
              ? 'bg-background/80 backdrop-blur-xl border border-foreground/10 rounded-2xl shadow-lg max-w-[1200px]'
              : 'bg-transparent max-w-[1400px]'
          )}
        >
          <div
            className={cn(
              'flex items-center justify-between px-6 lg:px-8 transition-all duration-500',
              scrolled ? 'h-14' : 'h-20'
            )}
          >
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-baseline gap-1.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
            >
              <span
                className={cn(
                  'font-display tracking-tight transition-all duration-500',
                  scrolled ? 'text-xl' : 'text-2xl'
                )}
              >
                Lexicon
              </span>
              <span
                className={cn(
                  'font-mono text-muted-foreground transition-all duration-500 uppercase',
                  scrolled ? 'text-[10px]' : 'text-xs'
                )}
              >
                TM
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-12">
              {navLinks.map((item) =>
                item.isAnchor ? (
                  <a
                    key={item.label}
                    href={item.to}
                    className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300 relative group"
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground transition-all duration-300 group-hover:w-full" />
                  </a>
                ) : (
                  <Link
                    key={item.label}
                    to={item.to}
                    className={cn(
                      'text-sm transition-colors duration-300 relative group',
                      location.pathname.startsWith(item.to)
                        ? 'text-foreground'
                        : 'text-foreground/70 hover:text-foreground'
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        'absolute -bottom-1 left-0 h-px bg-foreground transition-all duration-300',
                        location.pathname.startsWith(item.to) ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </Link>
                )
              )}
            </div>

            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className={cn(
                        'rounded-full border-foreground/20 hover:bg-foreground/5 font-normal',
                        scrolled ? 'px-4 h-8 text-xs' : 'px-5 h-9 text-sm'
                      )}
                    >
                      <span className="max-w-[140px] truncate">{user.name}</span>
                      <ChevronDown className="w-3.5 h-3.5 ml-1.5 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs font-mono text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/analyze">New analysis</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/history">History</Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="text-destructive focus:text-destructive cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link
                    to="/login"
                    className={cn(
                      'text-foreground/70 hover:text-foreground transition-colors',
                      scrolled ? 'text-xs' : 'text-sm'
                    )}
                  >
                    Sign in
                  </Link>
                  <Button
                    asChild
                    size="sm"
                    className={cn(
                      'bg-foreground hover:bg-foreground/90 text-background rounded-full',
                      scrolled ? 'px-4 h-8 text-xs' : 'px-6 h-9 text-sm'
                    )}
                  >
                    <Link to="/signup">Get started</Link>
                  </Button>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              className="md:hidden p-2 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </header>

      <div
        className={cn(
          'md:hidden fixed inset-0 bg-background z-40 transition-all duration-500',
          mobileOpen
            ? 'opacity-100 pointer-events-auto visible'
            : 'opacity-0 pointer-events-none invisible'
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col h-full px-8 pt-28 pb-8">
          <div className="flex-1 flex flex-col justify-center gap-8">
            {navLinks.map((item, index) => {
              const style = { transitionDelay: `${index * 75}ms` };
              const baseClasses = cn(
                'text-5xl font-display text-foreground hover:text-muted-foreground transition-all duration-500',
                mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              );
              return item.isAnchor ? (
                <a
                  key={item.label}
                  href={item.to}
                  style={style}
                  onClick={() => setMobileOpen(false)}
                  className={baseClasses}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  style={style}
                  onClick={() => setMobileOpen(false)}
                  className={baseClasses}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div
            style={{ transitionDelay: '300ms' }}
            className={cn(
              'flex gap-4 pt-8 border-t border-foreground/10 transition-all duration-500',
              mobileOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            )}
          >
            {user ? (
              <>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-full text-base flex-1 border-foreground/20"
                >
                  <Link to="/analyze" onClick={() => setMobileOpen(false)}>
                    Analyze
                  </Link>
                </Button>
                <Button
                  type="button"
                  onClick={handleLogout}
                  className="h-14 rounded-full text-base flex-1 bg-foreground text-background hover:bg-foreground/90"
                >
                  Log out
                </Button>
              </>
            ) : (
              <>
                <Button
                  asChild
                  variant="outline"
                  className="h-14 rounded-full text-base flex-1 border-foreground/20"
                >
                  <Link to="/login" onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Link>
                </Button>
                <Button
                  asChild
                  className="h-14 rounded-full text-base flex-1 bg-foreground text-background hover:bg-foreground/90"
                >
                  <Link to="/signup" onClick={() => setMobileOpen(false)}>
                    Get started
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
