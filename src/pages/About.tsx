import React from 'react';
import { useTranslation } from 'react-i18next';
import { useSiteSettings } from '../context/SiteSettingsContext';
import { Helmet } from 'react-helmet-async';
import Breadcrumbs from '../components/Breadcrumbs';
import PageCustomRenderer from '../components/PageCustomRenderer';
import { Shield, Star, Users, MapPin } from 'lucide-react';

export default function About() {
  const { companyName } = useSiteSettings();
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  return (
    <div className="bg-[#F1F4F8] min-h-screen pb-20">
      <PageCustomRenderer pageKey="about" position="top" />
      <Helmet>
        <title>{isAr ? `من نحن | ${companyName}` : `About Us | Faris VIP Umrah Transport`}</title>
        <meta name="description" content="Learn about Faris VIP Umrah Transport. We provide safe, comfortable, and luxurious transport for Umrah pilgrims in Saudi Arabia with experienced drivers." />
      </Helmet>
      
      <Breadcrumbs items={[{ label: t('about') || 'About Us' }]} />

      <div className="bg-white border-b border-slate-200/80 py-16 text-center shadow-sm">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[var(--color-dark-charcoal)]">
          About Faris VIP Umrah Transport
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-[var(--color-dark-charcoal)]/80 font-medium px-4">
          Saudi Arabia's premier provider of luxury, VIP Umrah transportation and private chauffeur services.
        </p>
      </div>

      <div className="container mx-auto px-4 mt-12 max-w-5xl">
        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-200/80 mb-10">
          <div className="prose prose-emerald max-w-none text-slate-700 leading-relaxed text-lg">
            <p className="mb-6">
              Welcome to <strong>Faris VIP Umrah Transport</strong>, Saudi Arabia's premier provider of luxury, VIP Umrah transportation and private chauffeur services. Our mission is deeply rooted in a singular commitment: to provide safe, comfortable, and profoundly luxurious transport for Umrah pilgrims journeying through the holy cities of Makkah and Madinah, as well as Jeddah.
            </p>
            <p className="mb-6">
              With years of specialized experience in the Saudi Arabian transport sector, we understand that performing Umrah is an incredibly significant spiritual milestone. That is why we dedicate ourselves to removing all the stress and logistical challenges of travel, allowing you to focus entirely on your faith and devotion. 
            </p>
            <p className="mb-6">
              What sets Faris VIP Umrah Transport apart is our unyielding dedication to customer service and our exceptional fleet of premium vehicles. We pride ourselves on maintaining a modern lineup of fully air-conditioned, impeccably clean, and well-equipped vehicles, ranging from elegant sedans for couples to spacious VIP SUVs and family vans for larger groups. 
            </p>
            <p className="mb-6">
              Building trust and ensuring your safety is at the core of everything we do. Our team of highly experienced, professionally trained, and locally licensed drivers are not just chauffeurs; they are your reliable guides on the road. They possess an intimate knowledge of the routes between King Abdulaziz International Airport (JED), Makkah, Madinah, and various Ziyarat historical sites. Punctuality, respect, and warm Arabian hospitality are the hallmarks of our service.
            </p>
            <p>
              As a trusted partner for thousands of pilgrims worldwide, we have built our reputation on expertise, authoritativeness, and trustworthiness within the VIP transport industry. We offer 100% transparent pricing with no hidden fees and provide 24/7 customer support to ensure you are supported at every step of your journey. Choose Faris VIP Umrah Transport for an exceptional, deeply respectful, and premium travel experience in Saudi Arabia.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 text-center">
            <Shield className="w-12 h-12 text-[var(--color-saudi-green)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Safe & Secure</h3>
            <p className="text-slate-600 text-sm">Your safety is our absolute priority with rigorously maintained vehicles.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 text-center">
            <Star className="w-12 h-12 text-[var(--color-luxury-gold)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Luxury Fleet</h3>
            <p className="text-slate-600 text-sm">Impeccably clean, comfortable, and fully air-conditioned premium rides.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 text-center">
            <Users className="w-12 h-12 text-[var(--color-saudi-green)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Expert Drivers</h3>
            <p className="text-slate-600 text-sm">Professional, licensed, and highly experienced local chauffeurs.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 text-center">
            <MapPin className="w-12 h-12 text-[var(--color-saudi-green)] mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800 mb-2">Reliable Routes</h3>
            <p className="text-slate-600 text-sm">Expert navigation across Jeddah, Makkah, Madinah and Ziyarat sites.</p>
          </div>
        </div>
      </div>
      <PageCustomRenderer pageKey="about" position="bottom" />
    </div>
  );
}
