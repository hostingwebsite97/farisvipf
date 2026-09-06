import React from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { ShieldCheck } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import PageCustomRenderer from '../components/PageCustomRenderer';

export default function Privacy() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="bg-[var(--color-soft-ivory)] min-h-screen pb-20">
      <PageCustomRenderer pageKey="privacy" position="top" />
      <Helmet>
        <title>Privacy Policy | Faris VIP Umrah Transport</title>
        <meta name="description" content="Privacy Policy for Faris VIP Umrah Transport. Learn how we collect, use, and protect your data, including Google AdSense compliance." />
      </Helmet>
      
      <Breadcrumbs items={[{ label: t('privacy') || 'Privacy Policy' }]} />

      <div className="bg-white border-b border-emerald-100 py-16 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[var(--color-saudi-emerald)]/5 pattern-grid"></div>
        <ShieldCheck size={48} className="mx-auto text-[var(--color-saudi-emerald)] mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-[var(--color-saudi-emerald)] relative z-10">
          Privacy Policy
        </h1>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-4xl bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-emerald-50 text-slate-700 leading-relaxed space-y-8" dir={isAr ? 'rtl' : 'ltr'}>
        <div className="prose prose-emerald max-w-none space-y-6">
          <p>
            At <strong>Faris VIP Umrah Transport</strong> (accessible from <a href="https://farisvipumrahtransport.com" className="text-[var(--color-saudi-green)] underline">farisvipumrahtransport.com</a>), one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by Faris VIP Umrah Transport and how we use it.
          </p>
          <p>
            If you have additional questions or require more information about our Privacy Policy, do not hesitate to contact us. This Privacy Policy applies only to our online activities and is valid for visitors to our website with regards to the information that they shared and/or collect in Faris VIP Umrah Transport.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">Information We Collect</h2>
          <p>
            The personal information that you are asked to provide, and the reasons why you are asked to provide it, will be made clear to you at the point we ask you to provide your personal information. When you book a VIP Umrah taxi or private transfer, we may ask for your contact information, including items such as name, company name, address, email address, and telephone number, as well as flight and travel itinerary details.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">How We Use Your Information</h2>
          <p>We use the information we collect in various ways, including to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, operate, and maintain our website and transport services.</li>
            <li>Improve, personalize, and expand our website and customer experience.</li>
            <li>Understand and analyze how you use our website.</li>
            <li>Process your VIP Umrah taxi bookings and private transfers across Saudi Arabia.</li>
            <li>Communicate with you, either directly or through one of our partners, including for customer service, to provide you with updates and other information relating to the website, and for marketing and promotional purposes.</li>
            <li>Send you emails or WhatsApp messages regarding your bookings.</li>
            <li>Find and prevent fraud.</li>
          </ul>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">Log Files</h2>
          <p>
            Faris VIP Umrah Transport follows a standard procedure of using log files. These files log visitors when they visit websites. The information collected by log files include internet protocol (IP) addresses, browser type, Internet Service Provider (ISP), date and time stamp, referring/exit pages, and possibly the number of clicks. These are not linked to any information that is personally identifiable.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">Google AdSense & Cookies (Crucial Notice)</h2>
          <p>
            We use third-party vendors, including Google, who use cookies to serve ads based on a user's prior visits to our website or other websites on the Internet. 
          </p>
          <p>
            Google's use of advertising cookies enables it and its partners to serve ads to our users based on their visits to <strong>farisvipumrahtransport.com</strong> and/or other sites on the Internet. Users may opt out of personalized advertising by visiting <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="text-[var(--color-saudi-green)] underline">Google Ads Settings</a>.
          </p>
          <p>
            For more information on how Google uses data when you use our partners' sites or apps, you can visit Google's Privacy & Terms site.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">Third Party Privacy Policies</h2>
          <p>
            Faris VIP Umrah Transport's Privacy Policy does not apply to other advertisers or websites. Thus, we are advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed information. It may include their practices and instructions about how to opt-out of certain options. You can choose to disable cookies through your individual browser options.
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-saudi-green)] mt-8">Consent</h2>
          <p>
            By using our website, you hereby consent to our Privacy Policy and agree to its Terms and Conditions.
          </p>
        </div>
      </div>
      <PageCustomRenderer pageKey="privacy" position="bottom" />
    </div>
  );
}
