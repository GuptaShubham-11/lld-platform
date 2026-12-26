import type { Metadata } from 'next';
import { Legal } from '@/components/legal/legal';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How DesignLoop collects, uses, and protects your account information, submissions, and feedback.',
};

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy Policy"
      description="This policy explains what information DesignLoop collects, how it is used, and the choices you have. We do not sell your personal information."
      updated="26 December 2026"
      sections={[
        {
          heading: 'Information we collect',
          bullets: [
            'Account information: the username and password you provide when you register.',
            'Submissions: the designs, code, and trade-off rationale you write in the editor, along with attempt metadata such as version, timestamps, and duration.',
            'Feedback: AI-generated scores and comments produced from your submissions.',
            'Technical information: basic device, browser, and log data collected by our hosting providers, and preferences stored in your browser (such as a saved draft) using local storage.',
          ],
        },
        {
          heading: 'How we use information',
          bullets: [
            'To create and secure your account and remember your practice sessions and attempt history.',
            'To generate AI feedback. Your submissions are sent to third-party AI processing providers for this purpose.',
            'To operate, maintain, and improve the service, and to respond to your messages.',
          ],
        },
        {
          heading: 'Sharing',
          paragraphs: [
            'We do not sell your personal information. We share information only with service providers that help us host the service, store data, and generate AI feedback, and only as needed to provide those services. We may also disclose information where required by law or to protect the rights and safety of users and the operator.',
          ],
        },
        {
          heading: 'Storage and security',
          paragraphs: [
            'Account data and submissions are stored with our hosting and database providers. Access is restricted to operating the service, and we apply reasonable measures to protect information against unauthorized access. No online service can guarantee perfect security, so choose a password you do not reuse elsewhere and avoid submitting sensitive personal information in the editor.',
          ],
        },
        {
          heading: 'Retention',
          paragraphs: [
            'We keep your account information and submissions while your account is active so your history stays available. You can ask us to delete your account and associated data at any time using the contact below, subject to any legal retention obligations.',
          ],
        },
        {
          heading: 'Your choices',
          bullets: [
            'You can clear browser local storage at any time to remove saved drafts and sign-in details from your device.',
            'You can request access to, correction of, or deletion of your personal information by contacting us through the footer links.',
          ],
        },
        {
          heading: 'Changes to this policy',
          paragraphs: [
            'We may update this policy by posting a revised version on this page. Material changes will be reflected by the updated date above.',
          ],
        },
      ]}
    />
  );
}
