import type { Metadata } from 'next';
import { Legal } from '@/components/legal/legal';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'DesignLoop is free to use. Practice problems, AI design feedback, and attempt history included at no cost.',
};

export default function PricingPage() {
  return (
    <Legal
      title="Pricing"
      description="DesignLoop is free to use. This page explains what is included today and how billing will work if paid plans are introduced later."
      updated="26 December 2026"
      sections={[
        {
          heading: 'What is included',
          bullets: [
            'Access to the practice problem library',
            'The design editor for writing and saving your solutions',
            'AI-generated feedback on your designs, including rubric scores and key takeaways',
            'Attempt history so you can track your progress over time',
          ],
        },
        {
          heading: 'Currently free',
          paragraphs: [
            'DesignLoop is free to use. There are no charges, no subscriptions, and no payment information is collected.',
          ],
        },
        {
          heading: 'Future paid plans',
          paragraphs: [
            'Paid plans may be introduced later. If that happens, prices and billing terms will be posted on this page before any charge. Paid features will only be activated with your explicit agreement, and nothing you use today will silently start costing money.',
          ],
        },
        {
          heading: 'Changes',
          paragraphs: [
            'We may update what is included in the free plan over time. Material pricing changes will be announced on this page with the updated date above.',
          ],
        },
        {
          heading: 'Refunds',
          paragraphs: [
            'There is nothing to refund today because the service is free. If paid plans are introduced, refund terms will comply with applicable law and will be described on this page before any purchase.',
          ],
        },
      ]}
    />
  );
}
