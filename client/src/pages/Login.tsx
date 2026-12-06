import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { HairlineGrid } from '@/components/layout/HairlineGrid';
import { Eyebrow } from '@/components/shared/Eyebrow';
import { Spinner } from '@/components/shared/Spinner';
import { useAuth } from '@/lib/authContext';
import { ApiClientError } from '@/lib/api';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required')
});

type LoginValues = z.infer<typeof loginSchema>;

export default function Login() {
  useDocumentTitle('Sign in');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: ''
    }
  });

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/analyze';

  const onSubmit = async (values: LoginValues) => {
    setServerError(null);
    try {
      await login(values.email, values.password);
      toast.success('Signed in');
      navigate(from, { replace: true });
    } catch (err) {
      const msg =
        err instanceof ApiClientError
          ? err.message
          : 'Unable to sign in right now. Please try again.';
      setServerError(msg);
      toast.error(msg);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-28 pb-20 px-6">
      <HairlineGrid />
      <div className="relative z-10 w-full max-w-md bg-card border border-foreground/10 rounded-xl p-8">
        <div className="space-y-3 mb-8">
          <Eyebrow>Welcome back</Eyebrow>
          <h1 className="font-display text-4xl tracking-tight">Sign in</h1>
          <p className="text-sm text-muted-foreground">
            Continue to your workspace and past analyses.
          </p>
        </div>

        {serverError && (
          <Alert variant="destructive" className="mb-6 rounded-lg">
            <AlertDescription>{serverError}</AlertDescription>
          </Alert>
        )}

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      autoComplete="email"
                      placeholder="ada@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      autoComplete="current-password"
                      placeholder="••••••••"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="w-full h-12 rounded-full bg-foreground hover:bg-foreground/90 text-background text-base group"
            >
              {form.formState.isSubmitting ? (
                <>
                  <Spinner className="mr-2" />
                  Signing in
                </>
              ) : (
                <>
                  Sign in
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>
        </Form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          No account yet?{' '}
          <Link to="/signup" className="text-foreground underline underline-offset-4">
            Create one
          </Link>
        </p>
      </div>
    </section>
  );
}
