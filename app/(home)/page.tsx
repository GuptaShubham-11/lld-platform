'use client';

import { Container } from '@/components/core/container';
import { CallToAction } from '@/components/home/call-to-action';
import { Hero } from '@/components/home/hero';
import { HowItWorks } from '@/components/home/how-works';

export default function Home() {
  return (
    <Container className="p-4">
      <Hero />
      <HowItWorks />
      <CallToAction />
    </Container>
  );
}
