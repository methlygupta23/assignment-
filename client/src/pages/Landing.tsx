import { useEffect, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HairlineGrid } from '@/components/layout/HairlineGrid';
import { Eyebrow } from '@/components/shared/Eyebrow';
import {
  StepDistillSvg,
  StepHistorySvg,
  StepInputSvg,
  StepReadSvg
} from '@/components/shared/AnimatedNodesSvg';
import { useAuth } from '@/lib/authContext';
import { useInView } from '@/hooks/useInView';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';
import { cn } from '@/lib/utils';

const CYCLING_VERBS = ['analyse', 'distil', 'decode', 'understand'];

const MARQUEE_ITEMS = [
  { value: '10 texts', label: 'Exact batch input', caption: '150–250 words each' },
  { value: '100 words', label: 'Strict output ceiling', caption: 'Enforced in code' },
  { value: '1 analysis', label: 'Combined synthesis', caption: 'Themes, tone, takeaways' },
  { value: '100% private', label: 'Owner-scoped archive', caption: 'Encrypted sessions' }
];

const STEPS = [
  {
    number: '01',
    title: 'Write or paste ten texts',
    description:
      'Fill ten structured slots with passages between 150 and 250 words. Live mono counters track every slot and drafts auto-save locally so nothing is lost.',
    illustration: <StepInputSvg />
  },
  {
    number: '02',
    title: 'We read them all',
    description:
      'All ten passages are read together in a single delimited pass. Each text is treated strictly as source material, surfaced for shared motifs and contrasts.',
    illustration: <StepReadSvg />
  },
  {
    number: '03',
    title: 'One analysis, 100 words max',
    description:
      'Themes, tone, and key takeaways are distilled into crisp plain prose. A deterministic guard verifies the 100-word limit before the result is stored.',
    illustration: <StepDistillSvg />
  },
  {
    number: '04',
    title: 'Revisit anytime in history',
    description:
      'Every completed run is archived alongside its ten source passages. Browse past syntheses, inspect original inputs, or copy the takeaway in one click.',
    illustration: <StepHistorySvg />
  }
];

function StepRow({
  step,
  index
}: {
  step: (typeof STEPS)[number];
  index: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      className={cn(
        'group flex flex-col lg:flex-row gap-8 lg:gap-16 py-12 lg:py-20 border-b border-foreground/10 transition-all duration-700',
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      )}
    >
      <div className="lg:w-28 shrink-0">
        <span className="font-mono text-sm text-muted-foreground">{step.number}</span>
      </div>

      <div className="flex-1 space-y-4">
        <h3 className="text-3xl lg:text-4xl font-display tracking-tight group-hover:translate-x-2 transition-transform duration-500">
          {step.title}
        </h3>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
          {step.description}
        </p>
      </div>

      <div className="shrink-0 flex items-center justify-start lg:justify-end">
        {step.illustration}
      </div>
    </div>
  );
}

export default function Landing() {
  useDocumentTitle('Ten texts in. One sharp analysis out.');
  const { user } = useAuth();
  const [isVisible, setIsVisible] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setIsVisible(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_VERBS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const currentWord = CYCLING_VERBS[wordIndex];

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <>
      <section className="relative min-h-[88vh] flex items-center pt-28 pb-20 border-b border-foreground/10">
        <HairlineGrid />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 w-full py-12 lg:py-20">
          <div
            className={cn(
              'transition-all duration-700',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            <Eyebrow>Editorial synthesis</Eyebrow>
          </div>

          <h1
            className={cn(
              'mt-8 font-display tracking-tight text-[clamp(3rem,12vw,10rem)] leading-[0.9] transition-all duration-1000',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            )}
          >
            <span className="block">Ten texts,</span>
            <span className="block text-muted-foreground">
              one way to{' '}
              <span className="relative inline-block text-foreground overflow-hidden align-bottom pb-2">
                <span key={wordIndex} className="inline-block">
                  {currentWord.split('').map((char, i) => (
                    <span
                      key={`${wordIndex}-${i}`}
                      className="inline-block animate-char-in"
                      style={{ animationDelay: `${i * 50}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 right-0 h-3 bg-foreground/10"
                />
              </span>
            </span>
          </h1>

          <p
            className={cn(
              'mt-10 text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl transition-all duration-700 delay-200',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            Submit ten passages of 150 to 250 words. Receive one combined prose analysis capped at
            100 words, archived in your history.
          </p>

          <div
            className={cn(
              'mt-10 flex flex-wrap items-center gap-4 transition-all duration-700 delay-300',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            )}
          >
            <Button
              asChild
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
            >
              <Link to={user ? '/analyze' : '/signup'}>
                {user ? 'Open analyzer' : 'Get started'}
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base rounded-full border-foreground/20 hover:bg-foreground/5"
            >
              {user ? <Link to="/history">View history</Link> : <a href="#how-it-works">How it works</a>}
            </Button>
          </div>
        </div>
      </section>

      <section aria-label="Key constraints" className="border-b border-foreground/10 py-8 overflow-hidden">
        <div className="flex w-max marquee whitespace-nowrap">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center gap-16 pr-16">
              {MARQUEE_ITEMS.map((item) => (
                <div key={`${dupIndex}-${item.value}`} className="flex items-baseline gap-4">
                  <span className="text-4xl lg:text-5xl font-display tracking-tight">
                    {item.value}
                  </span>
                  <div className="flex flex-col">
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                    <span className="font-mono text-xs text-muted-foreground/80">
                      {item.caption}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="py-24 lg:py-32 border-b border-foreground/10">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl mb-12 lg:mb-20 space-y-6">
            <Eyebrow>How it works</Eyebrow>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Ten texts in.
              <span className="block text-muted-foreground">One sharp analysis out.</span>
            </h2>
          </div>

          <div className="border-t border-foreground/10">
            {STEPS.map((step, index) => (
              <StepRow key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div
            onMouseMove={handleMouseMove}
            className="relative border border-foreground px-8 lg:px-16 py-16 lg:py-24 overflow-hidden bg-card"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                background: `radial-gradient(600px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,0,0,0.15), transparent 40%)`
              }}
            />

            <div className="relative z-10 max-w-2xl space-y-8">
              <Eyebrow>Begin a batch</Eyebrow>
              <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
                Distil ten passages into one clear read.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Start with sample passages or paste your own ten texts to generate a concise
                synthesis of themes, tone, and takeaways.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
                >
                  <Link to={user ? '/analyze' : '/signup'}>
                    {user ? 'New analysis' : 'Create free account'}
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                {!user && (
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-base rounded-full border-foreground/20 hover:bg-foreground/5"
                  >
                    <Link to="/login">Sign in</Link>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
