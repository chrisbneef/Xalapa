import type { Metadata } from 'next';
import ContactClient from '@/components/ContactClient';

export const metadata: Metadata = { title: 'Contact & Membership' };

export default function ContactPage() {
  return <ContactClient />;
}
