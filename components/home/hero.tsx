import Image from 'next/image';
import { OrangeIcon } from '@hugeicons/core-free-icons';
import { HugeiconsIcon } from '@hugeicons/react';
import { Container } from '../core/container';
import { Button } from '../ui/button';
import { useRouter } from 'next/navigation';

export function Hero() {
  const router = useRouter();

  return (
    <section
      id="hero"
      className="relative border border-t-2 border-l-2 border-border bg-secondary rounded-lg py-12  ml-4 mt-4"
    >
      <span className="absolute  top-1/4  -left-2 bg-accent [writing-mode:vertical-rl] rotate-180 px-2 rounded-sm text-sm">
        AI Helps You To Master System Design
      </span>

      <Container className="flex flex-col items-center justify-center">
        <h1 className="text-center text-3xl font-space-heading font-semibold leading-tight tracking-tight text-secondary-foreground sm:text-5xl">
          masterY
          <HugeiconsIcon
            icon={OrangeIcon}
            size={24}
            strokeWidth={2.5}
            className="inline-block align-middle text-primary"
          />
          urSystemDesign
        </h1>

        <p className="max-w-2xl text-center text-base leading-relaxed text-muted-foreground text-balance mt-2">
          Solve real world system design problems, draw your architecture on board, get feedback,
          and improve your designs with every attempt.
        </p>

        <div className="flex items-center gap-2 mt-4">
          <Button onClick={() => router.push('/auth')}>Get Started</Button>
          <Button variant={'outline'}>Can you solve this?</Button>
        </div>

        <Image
          src="/hero.svg"
          alt="System design architecture diagram showing a client, API gateway, cache, database, and AI feedback loop"
          width={720}
          height={420}
          priority
          className="mt-8 h-auto w-full max-w-2xl bg-background rounded-lg border border-t-2 border-l-2"
        />
      </Container>
    </section>
  );
}
