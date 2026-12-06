import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
  FormDescription,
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

const signupSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Name is required')
    .max(80, 'Name cannot exceed 80 characters'),
  email: z.string().trim().email('Enter a valid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password cannot exceed 128 characters')
    .regex(/[A-Za-z]/, 'Include at least one letter')
    .regex(/\d/, 'Include at least one number')
});

type SignupValues = z.infer<typeof signupSchema>;

export default function Signup() {
  useDocumentTitle('Create account');
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [serverError, setServerError] = useState<string | null>(null);

  const form = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: '',
      email: '',
      password: ''
    }
  });

  const onSubmit = async (values: SignupValues) => {
    setServerError(null);
    try {
      await signup(values.name, values.email, values.password);
      toast.success('Account created');
      navigate('/analyze', { replace: true });
    } catch (err) {
      const msg =
        err instanceof ApiClientError
          ? err.message
          : 'Unable to create your account right now. Please try again.';
      setServerError(msg);
      toast.error(msg);
    }
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center pt-28 pb-20 px-6">
      <HairlineGrid />
      <div className="relative z-10 w-full max-w-md bg-card border border-foreground/10 rounded-xl p-8">
        <div className="space-y-3 mb-8">
          <Eyebrow>Create your account</Eyebrow>
          <h1 className="font-display text-4xl tracking-tight">Get started</h1>
          <p className="text-sm text-muted-foreground">
            Save analyses and revisit your submitted texts anytime.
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input autoComplete="name" placeholder="Ada Lovelace" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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
                      autoComplete="new-password"
                      placeholder="••••••••"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription className="text-xs">
                    Minimum 8 characters with at least one letter and one number.
                  </FormDescription>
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
                  Creating account
                </>
              ) : (
                <>
                  Create account
                  <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </Button>
          </form>
        </Form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link to="/login" className="text-foreground underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </section>
  );
}
