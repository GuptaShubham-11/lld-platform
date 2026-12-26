import type { Metadata } from 'next';
import { Legal } from '@/components/legal/legal';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'The terms that govern your use of DesignLoop, including accounts, submissions, AI feedback, and acceptable use.',
};

export default function TermsPage() {
  return (
    <Legal
      title="Terms of Service"
      description="These terms govern your access to and use of DesignLoop. By creating an account or using the service, you agree to these terms."
      updated="26 December 2026"
      sections={[
        {
          heading: 'What DesignLoop is',
          paragraphs: [
            'DesignLoop is a practice tool for system design. You choose a problem, describe your design in the editor, and receive AI-generated feedback on class design, SOLID principles, extensibility, and trade-offs.',
            'AI feedback is an automated analysis intended to help you improve your next attempt. It is not professional, legal, or career advice, it may be incomplete or incorrect, and it does not certify your skills or guarantee any interview, hiring, examination, or performance outcome. Always use your own judgement and verify important decisions independently.',
          ],
        },
        {
          heading: 'Your account',
          bullets: [
            'Keep your username and password confidential. You are responsible for activity that happens under your account.',
            'Provide accurate information when you register and keep it up to date.',
            'Use a password you do not reuse on other services.',
            'Tell us through the contact links in the footer if you believe your account has been accessed without permission.',
          ],
        },
        {
          heading: 'Your submissions',
          paragraphs: [
            'You own the designs, code, and rationale you submit. To operate the service, you grant DesignLoop a limited license to store, process, and transmit your submissions, including sending them to third-party AI providers, solely to generate feedback and show you your own attempt history.',
            'You are responsible for making sure you have the right to submit your content. Do not submit confidential code or information belonging to an employer or client, personal data about other people, or anything illegal.',
          ],
        },
        {
          heading: 'Acceptable use',
          bullets: [
            'Do not attempt to disrupt, overload, or gain unauthorized access to the service or related systems.',
            'Do not misuse the AI feedback features, attempt to extract underlying prompts or models, or use automated bulk submission to abuse the service.',
            'Do not impersonate another person or misrepresent your affiliation with any person or organization.',
            'Do not upload malware or content that infringes the rights of others.',
          ],
        },
        {
          heading: 'Intellectual property',
          paragraphs: [
            'DesignLoop, including its problems, branding, interface, and underlying software, is owned by its operator and protected by applicable intellectual property laws. Nothing in these terms transfers ownership of the product to you.',
            'Feedback generated for you is provided for your personal learning. Your submissions remain yours, subject to the limited license above.',
          ],
        },
        {
          heading: 'Availability and changes',
          paragraphs: [
            'The service is provided as a learning tool and may change over time. We may modify, suspend, or discontinue features, and the service may be interrupted or unavailable at times.',
            'We may revise these terms by posting an updated version on this page. If a change is material, we will note the updated date on this page. Continued use after changes take effect constitutes acceptance of the revised terms.',
          ],
        },
        {
          heading: 'Termination',
          paragraphs: [
            'You may stop using the service at any time. We may suspend or terminate access if we reasonably believe these terms have been violated or the service is being abused. Provisions that by their nature should survive termination will survive.',
          ],
        },
        {
          heading: 'Disclaimer and limitation of liability',
          paragraphs: [
            'To the maximum extent permitted by law, the service and AI feedback are provided on an "as is" and "as available" basis, without warranties of any kind, express or implied, including fitness for a particular purpose.',
            'To the maximum extent permitted by law, DesignLoop and its operator are not liable for indirect, incidental, or consequential damages arising from use of the service or reliance on AI-generated feedback.',
          ],
        },
      ]}
    />
  );
}
