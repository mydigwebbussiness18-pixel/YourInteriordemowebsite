import { memo, useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  Check,
  Copy,
  AlertCircle,
  Instagram,
} from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';
import { useLanguage } from '../i18n/LanguageContext';
import { OptimizedImage } from './OptimizedImage';

interface ConsultationSectionProps {
  prefilledNote?: string;
}

export const ConsultationSection = memo(function ConsultationSection({
  prefilledNote,
}: ConsultationSectionProps) {
  const { t } = useLanguage();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyIdx, setPropertyIdx] = useState(0);
  const [spaceIdx, setSpaceIdx] = useState(0);
  const [budgetIdx, setBudgetIdx] = useState(1);
  const [methodIdx, setMethodIdx] = useState(0);
  const [projectDetails, setProjectDetails] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledNote) {
      setProjectDetails(
        `${t.consultationSection.enquiryPrefillPrefix} ${prefilledNote}`
      );
      setPreparedWhatsAppUrl('');
    }
  }, [prefilledNote, t.consultationSection.enquiryPrefillPrefix]);

  const selectedProperty =
    t.consultationSection.propertyTypes[propertyIdx] ||
    t.consultationSection.propertyTypes[0];
  const selectedSpace =
    t.consultationSection.spacesToDesign[spaceIdx] ||
    t.consultationSection.spacesToDesign[0];
  const selectedBudget =
    t.consultationSection.budgetRanges[budgetIdx] ||
    t.consultationSection.budgetRanges[0];
  const selectedMethod =
    t.consultationSection.contactMethods[methodIdx] ||
    t.consultationSection.contactMethods[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg(t.consultationSection.errors.invalidName);
      return;
    }
    if (cleanedPhone.length < 8) {
      setErrorMsg(t.consultationSection.errors.invalidPhone);
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(t.consultationSection.errors.invalidEmail);
      return;
    }

    const lines = [
      `Hello ${STUDIO_CONFIG.brandName},`,
      `I would like to book an interior design consultation.`,
      ``,
      `${t.consultationSection.labels.fullName.replace(' *', '')}: ${trimmedName}`,
      `${t.consultationSection.labels.phone.replace(' *', '')}: ${phone.trim()}`,
      email.trim()
        ? `${t.consultationSection.labels.email}: ${email.trim()}`
        : null,
      `${t.consultationSection.labels.propertyType}: ${selectedProperty}`,
      `${t.consultationSection.labels.spaceToDesign}: ${selectedSpace}`,
      `${t.consultationSection.labels.budget}: ${selectedBudget}`,
      `${t.consultationSection.labels.preferredMethod}: ${selectedMethod}`,
      projectDetails.trim()
        ? `${t.consultationSection.labels.projectDetails}: ${projectDetails.trim()}`
        : null,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedSummary(lines);
    setPreparedWhatsAppUrl(buildWhatsAppUrl(lines));
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!preparedSummary) return;
    try {
      await navigator.clipboard.writeText(preparedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="cv-auto-section py-20 lg:py-28 bg-[#EFEAE0] border-t border-[#1E201E]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
            {t.consultationSection.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance mb-4 leading-[1.14]">
            {t.consultationSection.heading}
          </h2>
          <p className="text-base text-[#4A4D48] leading-relaxed">
            {t.consultationSection.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-7 min-w-0 bg-[#FCF9F4] border border-[#1E201E]/12 p-5 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.fullName}
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={t.consultationSection.labels.fullNamePlaceholder}
                    className="w-full min-w-0 px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.consultationSection.labels.phonePlaceholder}
                    className="w-full min-w-0 px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.email}
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.consultationSection.labels.emailPlaceholder}
                    className="w-full min-w-0 px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="propertyType"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.propertyType}
                  </label>
                  <select
                    id="propertyType"
                    value={propertyIdx}
                    onChange={(e) => setPropertyIdx(Number(e.target.value))}
                    className="w-full min-w-0 max-w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {t.consultationSection.propertyTypes.map((opt, idx) => (
                      <option key={idx} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="min-w-0">
                  <label
                    htmlFor="spaceToDesign"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.spaceToDesign}
                  </label>
                  <select
                    id="spaceToDesign"
                    value={spaceIdx}
                    onChange={(e) => setSpaceIdx(Number(e.target.value))}
                    className="w-full min-w-0 max-w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {t.consultationSection.spacesToDesign.map((opt, idx) => (
                      <option key={idx} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="budget"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    {t.consultationSection.labels.budget}
                  </label>
                  <select
                    id="budget"
                    value={budgetIdx}
                    onChange={(e) => setBudgetIdx(Number(e.target.value))}
                    className="w-full min-w-0 max-w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {t.consultationSection.budgetRanges.map((opt, idx) => (
                      <option key={idx} value={idx}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2">
                  {t.consultationSection.labels.preferredMethod}
                </span>
                <div className="flex flex-wrap gap-2">
                  {t.consultationSection.contactMethods.map((method, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMethodIdx(idx)}
                      className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        methodIdx === idx
                          ? 'bg-[#162A22] text-[#F7F4EE] border-[#162A22]'
                          : 'bg-[#F7F4EE] text-[#1E201E] border-[#1E201E]/20 hover:border-[#162A22]'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="projectDetails"
                  className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                >
                  {t.consultationSection.labels.projectDetails}
                </label>
                <textarea
                  id="projectDetails"
                  rows={4}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder={t.consultationSection.labels.projectDetailsPlaceholder}
                  className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2.5 p-3.5 bg-[#4A3528]/10 border border-[#4A3528]/30 text-sm text-[#4A3528]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="px-7 py-3.5 bg-[#162A22] hover:bg-[#1F3B30] text-[#F7F4EE] text-xs font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer"
                >
                  {t.consultationSection.submitEnquiry}
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#162A22] border border-[#162A22]/30 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#162A22]" />
                  <span>{t.consultationSection.whatsappStudio}</span>
                </a>

                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="px-6 py-3.5 bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#1E201E] border border-[#1E201E]/20 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6E503D]" />
                  <span>{t.consultationSection.callDirect}</span>
                </a>

                <a
                  href={STUDIO_CONFIG.socialLinks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.nav.followUsInstagram}
                  className="px-6 py-3.5 bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#162A22] border border-[#C4A46D]/60 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#6E503D]" />
                  <span>{t.consultationSection.followUs}</span>
                </a>
              </div>
            </form>

            {/* Transparent Client-Side WhatsApp Handoff Panel */}
            {preparedWhatsAppUrl && (
              <div className="mt-6 p-5 bg-[#162A22] text-[#F7F4EE] border border-[#C4A46D]/40">
                <p className="text-xs tracking-[0.16em] uppercase text-[#D6BA8A] mb-1.5">
                  {t.consultationSection.briefPrepared}
                </p>
                <p className="text-sm text-[#EAE5DB] leading-relaxed mb-4">
                  {t.consultationSection.briefNotice}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {t.consultationSection.sendViaWhatsapp} ({STUDIO_CONFIG.phoneDisplay})
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 border border-[#F7F4EE]/30 text-[#F7F4EE] hover:bg-[#1F3B30] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D6BA8A]" />
                        <span>{t.consultationSection.copiedBrief}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{t.consultationSection.copyDetails}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Studio Address, Working Hours & Kudasan Map */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="bg-[#162A22] text-[#F7F4EE] p-6 sm:p-9 space-y-6">
              <div className="overflow-hidden border border-[#F7F4EE]/15 aspect-[16/10] bg-[#0F1D17] animate-float-slow float-delay-2">
                <OptimizedImage
                  src={STUDIO_CONFIG.studioPhotos.showroomFront}
                  alt={t.consultationSection.mapTitle}
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#D6BA8A] mb-2">
                  {t.consultationSection.visitStudio}
                </p>
                <h3 className="font-serif text-3xl text-[#F7F4EE]">
                  {STUDIO_CONFIG.brandName}
                </h3>
                <p className="text-xs text-[#B8C4B8] mt-1">
                  {t.consultationSection.businessCategory}
                </p>
                <p className="text-xs text-[#EAE5DB] mt-2">
                  {t.consultationSection.foundedBy}{' '}
                  <span className="text-[#D6BA8A] font-medium">
                    {STUDIO_CONFIG.founder.name}
                  </span>{' '}
                  ·{' '}
                  <a
                    href={STUDIO_CONFIG.founder.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#D6BA8A] hover:underline"
                  >
                    {STUDIO_CONFIG.founder.instagramHandle}
                  </a>
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F7F4EE]/15 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F7F4EE] mb-1">
                      {t.consultationSection.studioAddress}
                    </p>
                    <p className="text-[#D6D2C9] leading-relaxed">
                      {t.consultationSection.addressValue}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F7F4EE] mb-1">
                      {t.consultationSection.directPhoneWhatsapp}
                    </p>
                    <a
                      href={STUDIO_CONFIG.phoneHref}
                      className="text-[#EAE5DB] hover:text-[#D6BA8A] transition-colors font-mono"
                    >
                      {STUDIO_CONFIG.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F7F4EE] mb-1">
                      {t.consultationSection.workingHours}
                    </p>
                    <p className="text-[#D6D2C9]">
                      <span className="text-[#F7F4EE]">
                        {t.consultationSection.monSatLabel}:
                      </span>{' '}
                      {STUDIO_CONFIG.workingHours[0].hours}
                    </p>
                    <p className="text-[#D6D2C9]">
                      <span className="text-[#F7F4EE]">
                        {t.consultationSection.sunLabel}:
                      </span>{' '}
                      {STUDIO_CONFIG.workingHours[1].hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F7F4EE]/15 flex flex-wrap gap-3">
                <a
                  href={STUDIO_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <span>{t.consultationSection.openGoogleMaps}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#F7F4EE]/25 text-[#F7F4EE] hover:bg-[#1F3B30] text-xs font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6BA8A]" />
                  <span>{t.consultationSection.callNow}</span>
                </a>

                <a
                  href={STUDIO_CONFIG.socialLinks.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.nav.followUsInstagram}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#C4A46D]/55 text-[#F7F4EE] hover:bg-[#1F3B30] text-xs font-semibold tracking-[0.12em] uppercase transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#D6BA8A]" />
                  <span>{t.consultationSection.followUs}</span>
                </a>
              </div>
            </div>

            {/* Embedded Kudasan Studio Map Frame */}
            <div className="bg-[#FCF9F4] border border-[#1E201E]/12 overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#EFEAE0]">
                <iframe
                  title={t.consultationSection.mapTitle}
                  src={STUDIO_CONFIG.googleMapsEmbedQuery}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 py-3 flex items-center justify-between text-xs text-[#4A4D48] border-t border-[#1E201E]/10">
                <span>{t.consultationSection.mapShortLocation}</span>
                <a
                  href={STUDIO_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#162A22] font-semibold hover:underline"
                >
                  {t.consultationSection.directions}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
