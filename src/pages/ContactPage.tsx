import React, { useState } from 'react';
import { CheckCircle2, Facebook, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { buildBreadcrumbSchema, SeoHead } from '../components/SeoHead';
import { BRAND_CONFIG } from '../data/storeConfig';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): ContactFormErrors => {
    const next: ContactFormErrors = {};
    if (!values.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) {
      next.subject = 'Please add a subject line.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setValues({ name: '', email: '', subject: '', message: '' });
  };

  const whatsappHref = `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    BRAND_CONFIG.whatsappPrefill
  )}`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Contact Us', path: '/contact' },
  ]);

  return (
    <>
      <SeoHead
        title="Contact Us | ALOE GLOW Botanical Skincare"
        description="Get in touch with ALOE GLOW for product questions, skincare routine inquiries, WhatsApp support, or demo business information."
        canonicalPath="/contact"
        ogType="website"
        schemas={[breadcrumbSchema]}
      />

      {/* Header */}
      <section className="bg-cream border-b border-linen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-sage">
              Customer Care &amp; Inquiries
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-forest">
              Contact Us
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              Have a question about ALOE GLOW Pure Aloe Vera Gel, wholesale inquiries, or skincare routine tips? Send us a message or reach out via our configurable channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-beige/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-cream border border-linen space-y-6">
              <div className="space-y-1.5">
                <h2 className="font-display text-3xl font-semibold text-forest">Send a Message</h2>
                <p className="text-sm text-muted">
                  All fields are validated before submission. Demo contact form—no external mail server required.
                </p>
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="p-6 rounded-2xl bg-sage-wash border border-linen space-y-3"
                >
                  <div className="flex items-center gap-2.5 text-forest font-semibold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Message Recorded (Demo Confirmation)</span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">
                    Thank you for writing to ALOE GLOW. Your inquiry has been validated and logged in this demo storefront preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2 rounded-lg bg-forest text-cream text-xs font-medium hover:bg-forest-deep transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-forest mb-1.5">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={values.name}
                        onChange={(e) => setValues({ ...values, name: e.target.value })}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-forest mb-1.5">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={values.email}
                        onChange={(e) => setValues({ ...values, email: e.target.value })}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full px-4 py-3 rounded-xl bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-semibold text-forest mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={values.subject}
                      onChange={(e) => setValues({ ...values, subject: e.target.value })}
                      placeholder="Product inquiry, order question, or routine advice"
                      aria-invalid={Boolean(errors.subject)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="text-xs text-red-700 mt-1">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-semibold text-forest mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="Write your message here..."
                      aria-invalid={Boolean(errors.message)}
                      className="w-full px-4 py-3 rounded-xl bg-white border border-linen text-sm text-ink focus:border-forest focus:outline-none resize-y"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors cursor-pointer"
                  >
                    Submit Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Channels & Business Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* WhatsApp & Email */}
            <div className="p-7 rounded-3xl bg-cream border border-linen space-y-5">
              <h2 className="font-display text-2xl font-semibold text-forest">Direct Channels</h2>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-forest text-cream text-sm font-medium hover:bg-forest-deep transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp (Configurable)</span>
              </a>

              <div className="space-y-3 pt-2 border-t border-linen text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-sage mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-forest">Email Address (Placeholder)</p>
                    <a
                      href={`mailto:${BRAND_CONFIG.contactEmail}`}
                      className="text-muted hover:text-forest underline decoration-linen"
                    >
                      {BRAND_CONFIG.contactEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <a
                    href={BRAND_CONFIG.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-linen text-xs font-medium text-forest hover:bg-beige transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                  <a
                    href={BRAND_CONFIG.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-linen text-xs font-medium text-forest hover:bg-beige transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Business Information */}
            <div className="p-7 rounded-3xl bg-cream border border-linen space-y-4">
              <h2 className="font-display text-2xl font-semibold text-forest">
                Business Information
              </h2>
              <div className="space-y-2 text-sm text-muted leading-relaxed">
                <p className="font-semibold text-forest">{BRAND_CONFIG.businessInfo.studioName}</p>
                <p>
                  {BRAND_CONFIG.businessInfo.addressLine1}
                  <br />
                  {BRAND_CONFIG.businessInfo.addressLine2}
                </p>
                <p>
                  <strong className="font-medium text-forest">Hours:</strong>{' '}
                  {BRAND_CONFIG.businessInfo.hours}
                </p>
                <p className="text-xs text-sage pt-1">{BRAND_CONFIG.businessInfo.demoNotice}</p>
              </div>
            </div>

            {/* Google Maps Embed Placeholder */}
            <div className="rounded-3xl overflow-hidden border border-linen bg-sage-wash">
              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-sage">
                    Location Map Placeholder
                  </span>
                  <MapPin className="w-4 h-4 text-forest" />
                </div>

                <div className="h-44 rounded-2xl border border-linen bg-cream/90 relative overflow-hidden flex flex-col items-center justify-center p-5 text-center space-y-2">
                  {/* Subtle botanical grid pattern */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-30 bg-[radial-gradient(#64836E_1px,transparent_1px)] [background-size:16px_16px]"
                  />
                  <div className="relative z-10 w-10 h-10 rounded-full bg-forest text-cream flex items-center justify-center shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="relative z-10">
                    <p className="font-display text-lg font-semibold text-forest">
                      ALOE GLOW Botanical Studio
                    </p>
                    <p className="text-xs text-muted">
                      Indiranagar, Bengaluru · Google Maps Embed Placeholder
                    </p>
                  </div>
                </div>

                <p className="text-xs text-muted">
                  Replace this placeholder container with your verified Google Maps embed iframe when your storefront address is finalized.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
