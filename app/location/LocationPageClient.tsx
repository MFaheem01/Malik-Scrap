'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { TopBar } from '@/client/components/TopBar';
import { Navbar } from '@/client/components/Navbar';
import { LocationSection } from '@/client/components/LocationSection';
import { Footer } from '@/client/components/Footer';
import { WhatsAppButton } from '@/client/components/WhatsAppButton';
import { fetchContactInfo } from '@/client/lib/api';
import { defaultContact } from '@/client/lib/fallbackData';
import { ContactInfo } from '@/client/types';

export default function LocationPageClient() {
  const router = useRouter();
  const [contact, setContact] = useState<ContactInfo>(defaultContact);

  useEffect(() => {
    fetchContactInfo()
      .then((c) => { if (c && c.companyName) setContact(c); })
      .catch(() => {});
  }, []);

  const scrollToContact = () => {
    router.push('/#about');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans selection:bg-orange-600 selection:text-white">
      <TopBar contact={contact} />
      <Navbar contact={contact} activeSection="location" />

      <main className="flex-1">
        <LocationSection
          contact={contact}
          onRequestDropoff={scrollToContact}
        />
      </main>

      <Footer
        contact={contact}
        onRequestQuote={scrollToContact}
      />
      <WhatsAppButton phone={contact.dispatchPhone || contact.phone} />
    </div>
  );
}
