'use client';

import { signIn } from 'next-auth/react';
import { useMutation } from '@tanstack/react-query';
import { HugeiconsIcon } from '@hugeicons/react';
import { GoogleIcon } from '@hugeicons/core-free-icons';
import { toast } from '@/components/ui/toast';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { Container } from '@/components/core/container';
import { TreePreview } from '@/components/home/image-preview';

export default function AuthPage() {
  const authMutation = useMutation({
    mutationFn: async () => {
      await signIn('google', {
        callbackUrl: '/problems',
      });
    },

    onSuccess: () => {
      toast.add({
        title: 'Signed In.',
        description: 'Redirecting you with your Google account.',
        type: 'success',
      });
    },

    onError: async (error) => {
      const message = error instanceof Error ? error.message : 'Something went wrong. Try again.';

      toast.add({
        title: 'Sign In Failed!',
        description: message,
        type: 'error',
      });
    },
  });

  return (
    <Container className="relative flex flex-col  gap-4 min-h-screen items-center justify-center">
      <TreePreview />

      <Button
        size="lg"
        className="relative z-10"
        disabled={authMutation.isPending}
        onClick={() => authMutation.mutate()}
      >
        {authMutation.isPending ? (
          <>
            <Spinner className="mr-2" strokeWidth={2} />
            Signing in...
          </>
        ) : (
          <>
            <HugeiconsIcon icon={GoogleIcon} strokeWidth={2} className="mr-1" aria-hidden="true" />
            Continue with Google
          </>
        )}
      </Button>
    </Container>
  );
}
