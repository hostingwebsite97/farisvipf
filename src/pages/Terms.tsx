import React from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { FileText } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import PageCustomRenderer from '../components/PageCustomRenderer';

export default function Terms() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="bg-[var(--color-soft-ivory)] min-h-screen pb-20">
      <PageCustomRenderer pageKey="terms" position="top" />
      <Helmet>
        <title>Terms & Conditions | Faris VIP Umrah Transport</title>
        <meta name="description" content="Terms and conditions for VIP Umrah private chauffeur and transportation services in Saudi Arabia." />
      </Helmet>
      
      <Breadcrumbs items={[{ label: t('terms') || 'Terms & Conditions' }]} />
      
      <div className="bg-white border-b border-emerald-100 py-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[var(--color-saudi-emerald)]/5 pattern-grid"></div>
        <FileText size={48} className="mx-auto text-[var(--color-saudi-emerald)] mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--color-saudi-emerald)] relative z-10">
          Terms & Conditions
        </h1>
      </div>
      
      <div className="container mx-auto px-4 mt-12 max-w-4xl bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-emerald-50 text-slate-700 leading-relaxed space-y-8" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="prose prose-emerald max-w-none space-y-6">
          <p>
            Welcome to Faris VIP Umrah Transport. These terms and conditions outline the rules and regulations for the use of Faris VIP Umrah Transport's Website, located at farisvipumrahtransport.com.
          </p>
          <p>
            By accessing this website, we assume you accept these terms and conditions in full. Do not continue to use Faris VIP Umrah Transport if you do not agree to take all of the terms and conditions stated on this page.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">1. Booking and Reservation</h2>
          <p>
            All bookings for our VIP Umrah taxi and private transfer services must be made through our official channels, including our website and official WhatsApp dispatch lines. When making a reservation, you must provide accurate and up-to-date information regarding your travel dates, flight details, and passenger counts. 
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">2. Payment Terms</h2>
          <p>
            The prices for our services (such as Jeddah Airport to Makkah transfers, Madinah transfers, and Ziyarat tours) are fixed and agreed upon prior to booking confirmation. Payments can be settled as per the agreement made with our customer service team, usually accepting cash, credit cards, or bank transfers. There are no hidden fees.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">3. Cancellations & Refunds</h2>
          <p>
            Cancellations must be made at least 24 hours prior to the scheduled pickup time for a full refund (if an advance payment was made). Cancellations made within 24 hours of the pickup time may be subject to a cancellation fee. Faris VIP Umrah Transport reserves the right to cancel or modify a booking due to unforeseen circumstances (e.g., severe weather or road closures), in which case a full refund or alternative arrangement will be offered.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">4. Passenger & Luggage Limits</h2>
          <p>
            Each vehicle in our premium fleet has a maximum capacity for passengers and luggage (e.g., Toyota Camry max 4 passengers, GMC Yukon max 7 passengers). It is the customer's responsibility to select a vehicle that accommodates their group size and baggage. We reserve the right to refuse service or require an additional vehicle at the customer's expense if safety limits are exceeded.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">5. Cookies & Advertising</h2>
          <p>
            We employ the use of cookies. By accessing Faris VIP Umrah Transport, you agreed to use cookies in agreement with the Faris VIP Umrah Transport's Privacy Policy. Most interactive websites use cookies to let us retrieve the user's details for each visit. Cookies are used by our website to enable the functionality of certain areas to make it easier for people visiting our website. Some of our affiliate/advertising partners (like Google AdSense) may also use cookies.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">6. License and Intellectual Property</h2>
          <p>
            Unless otherwise stated, Faris VIP Umrah Transport and/or its licensors own the intellectual property rights for all material on Faris VIP Umrah Transport. All intellectual property rights are reserved. You may access this from Faris VIP Umrah Transport for your own personal use subjected to restrictions set in these terms and conditions.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">7. Limitation of Liability</h2>
          <p>
            Faris VIP Umrah Transport aims to provide the safest and most reliable transportation. However, we shall not be held liable for any indirect, incidental, or consequential damages arising from delays, traffic conditions, missed flights, or matters beyond our reasonable control.
          </p>
        </div>
      </div>
      <PageCustomRenderer pageKey="terms" position="bottom" />
    </div>
  );
}
