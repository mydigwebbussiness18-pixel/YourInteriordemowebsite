import { useEffect, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  Check,
  Copy,
  AlertCircle,
} from 'lucide-react';
import { STUDIO_CONFIG, buildWhatsAppUrl } from '../config/studioConfig';

interface ConsultationSectionProps {
  prefilledNote?: string;
}

const PROPERTY_TYPES = ['Apartment', 'Villa', 'Bungalow', 'Office', 'Commercial'];
const SPACES_TO_DESIGN = [
  'Complete Home',
  'Living Room',
  'Bedroom',
  'Kitchen',
  'Office',
  'Other',
];
const BUDGET_RANGES = [
  '₹5 Lakhs – ₹10 Lakhs',
  '₹10 Lakhs – ₹20 Lakhs',
  '₹20 Lakhs – ₹35 Lakhs',
  '₹35 Lakhs – ₹60 Lakhs',
  '₹60 Lakhs+',
  'To Be Discussed',
];
const CONTACT_METHODS = ['WhatsApp', 'Phone Call', 'Email'];

export function ConsultationSection({ prefilledNote }: ConsultationSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('Apartment');
  const [spaceToDesign, setSpaceToDesign] = useState('Complete Home');
  const [budget, setBudget] = useState('₹10 Lakhs – ₹20 Lakhs');
  const [preferredMethod, setPreferredMethod] = useState('WhatsApp');
  const [projectDetails, setProjectDetails] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [preparedWhatsAppUrl, setPreparedWhatsAppUrl] = useState('');
  const [preparedSummary, setPreparedSummary] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledNote) {
      setProjectDetails(`Enquiry regarding: ${prefilledNote}`);
      setPreparedWhatsAppUrl('');
    }
  }, [prefilledNote]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = fullName.trim();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 8) {
      setErrorMsg('Please enter a valid phone number so our studio can reach you.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave the email field blank.');
      return;
    }

    const lines = [
      `Hello ${STUDIO_CONFIG.brandName},`,
      `I would like to book an interior design consultation.`,
      ``,
      `Name: ${trimmedName}`,
      `Phone: ${phone.trim()}`,
      email.trim() ? `Email: ${email.trim()}` : null,
      `Property Type: ${propertyType}`,
      `Space to Design: ${spaceToDesign}`,
      `Approximate Budget: ${budget}`,
      `Preferred Contact: ${preferredMethod}`,
      projectDetails.trim() ? `Project Details: ${projectDetails.trim()}` : null,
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
      className="py-20 lg:py-28 bg-[#EFEAE0] border-t border-[#1E201E]/10"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl mb-12">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5C7060] mb-3">
            Consultation & Studio Visit
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#1E201E] text-balance mb-4">
            Let’s Create Something Beautiful Together.
          </h2>
          <p className="text-base text-[#4A4D48] leading-relaxed">
            Have a space in mind? Let’s discuss your vision and explore the possibilities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Consultation Form */}
          <div className="lg:col-span-7 bg-[#FCF9F4] border border-[#1E201E]/12 p-6 sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="propertyType"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Property Type
                  </label>
                  <select
                    id="propertyType"
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {PROPERTY_TYPES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="spaceToDesign"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Space to Design
                  </label>
                  <select
                    id="spaceToDesign"
                    value={spaceToDesign}
                    onChange={(e) => setSpaceToDesign(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {SPACES_TO_DESIGN.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2"
                  >
                    Approximate Budget
                  </label>
                  <select
                    id="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F7F4EE] border border-[#1E201E]/20 text-sm text-[#1E201E] focus:outline-none focus:border-[#162A22]"
                  >
                    {BUDGET_RANGES.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold tracking-[0.1em] uppercase text-[#1E201E] mb-2">
                  Preferred Contact Method
                </span>
                <div className="flex flex-wrap gap-2">
                  {CONTACT_METHODS.map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPreferredMethod(method)}
                      className={`px-4 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                        preferredMethod === method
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
                  Project Details
                </label>
                <textarea
                  id="projectDetails"
                  rows={4}
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                  placeholder="Share your location, approximate area in sq. ft., timeline, or design preferences..."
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
                  Submit Enquiry
                </button>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#162A22] border border-[#162A22]/30 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#162A22]" />
                  <span>WhatsApp Studio</span>
                </a>

                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="px-6 py-3.5 bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#1E201E] border border-[#1E201E]/20 text-xs font-semibold tracking-[0.14em] uppercase inline-flex items-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6E503D]" />
                  <span>Call Direct</span>
                </a>
              </div>
            </form>

            {/* Transparent Client-Side WhatsApp Handoff Panel */}
            {preparedWhatsAppUrl && (
              <div className="mt-6 p-5 bg-[#162A22] text-[#F7F4EE] border border-[#C4A46D]/40">
                <p className="text-xs tracking-[0.16em] uppercase text-[#D6BA8A] mb-1.5">
                  Enquiry Brief Prepared
                </p>
                <p className="text-sm text-[#EAE5DB] leading-relaxed mb-4">
                  This presentation demo does not store form submissions on a backend server. Send your formatted consultation details directly to SHAN INTERIOR on WhatsApp or copy the brief below.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={preparedWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#C4A46D] hover:bg-[#D6BA8A] text-[#0F1D17] text-xs font-semibold tracking-[0.12em] uppercase inline-flex items-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp ({STUDIO_CONFIG.phoneDisplay})</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="px-4 py-2.5 border border-[#F7F4EE]/30 text-[#F7F4EE] hover:bg-[#1F3B30] text-xs font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#D6BA8A]" />
                        <span>Copied Brief</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Studio Address, Working Hours & Kudasan Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#162A22] text-[#F7F4EE] p-7 sm:p-9 space-y-6">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#D6BA8A] mb-2">
                  Visit the Studio
                </p>
                <h3 className="font-serif text-3xl text-[#F7F4EE]">
                  {STUDIO_CONFIG.brandName}
                </h3>
                <p className="text-xs text-[#B8C4B8] mt-1">
                  {STUDIO_CONFIG.businessCategory}
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-[#F7F4EE]/15 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F7F4EE] mb-1">Studio Address</p>
                    <p className="text-[#D6D2C9] leading-relaxed">
                      {STUDIO_CONFIG.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#D6BA8A] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F7F4EE] mb-1">Direct Phone & WhatsApp</p>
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
                    <p className="font-medium text-[#F7F4EE] mb-1">Working Hours</p>
                    {STUDIO_CONFIG.workingHours.map((wh) => (
                      <p key={wh.days} className="text-[#D6D2C9]">
                        <span className="text-[#F7F4EE]">{wh.days}:</span> {wh.hours}
                      </p>
                    ))}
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
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={STUDIO_CONFIG.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#F7F4EE]/25 text-[#F7F4EE] hover:bg-[#1F3B30] text-xs font-medium tracking-[0.12em] uppercase transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D6BA8A]" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Embedded Kudasan Studio Map Frame */}
            <div className="bg-[#FCF9F4] border border-[#1E201E]/12 overflow-hidden">
              <div className="aspect-[16/10] w-full bg-[#EFEAE0]">
                <iframe
                  title="SHAN INTERIOR Studio Location — Kudasan, Gandhinagar"
                  src={STUDIO_CONFIG.googleMapsEmbedQuery}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 py-3 flex items-center justify-between text-xs text-[#4A4D48] border-t border-[#1E201E]/10">
                <span>Suyash Solitaire, Kudasan, Gandhinagar</span>
                <a
                  href={STUDIO_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#162A22] font-semibold hover:underline"
                >
                  Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
