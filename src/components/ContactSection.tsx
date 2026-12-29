import { useState, type FormEvent } from 'react';
import { CheckCircle2, Globe, Mail, MapPin, Loader2, MessageSquare, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  honey: string;
}

export function ContactSection() {
  const { t, language } = useLanguage();
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    honey: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fullLogoError, setFullLogoError] = useState(false);

  // Live CMS overrides from Admin Panel
  const contactEmail = (typeof window !== 'undefined' && localStorage.getItem('cms_email')) || t.contact.email;
  const contactPhone = (typeof window !== 'undefined' && localStorage.getItem('cms_phone')) || '';
  const contactLocation = (typeof window !== 'undefined' && localStorage.getItem('cms_location')) || t.contact.location;
  const whatsappDigits = contactPhone.replace(/[^0-9]/g, '');

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedPhone = form.phone.trim();

    if (form.honey.trim()) {
      setSubmitted(true);
      return;
    }

    if (!trimmedName) {
      setError(language === 'bn' ? 'অনুগ্রহ করে আপনার নাম লিখুন।' : 'Please enter your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!trimmedEmail || !emailRegex.test(trimmedEmail)) {
      setError(
        language === 'bn'
          ? 'অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা লিখুন (যেমন: name@gmail.com)।'
          : 'Please enter a valid email address (e.g. name@gmail.com).'
      );
      return;
    }
    if (!trimmedPhone || trimmedPhone.length < 6) {
      setError(
        language === 'bn'
          ? 'একটি সঠিক ফোন বা হোয়াটসঅ্যাপ নম্বর দিন।'
          : 'Please enter a valid phone or WhatsApp number.'
      );
      return;
    }

    setError(null);
    setIsSubmitting(true);

    const payload = {
      name: trimmedName,
      email: trimmedEmail,
      phone: trimmedPhone,
      service: form.service.trim() || (language === 'bn' ? 'সাধারণ অনুসন্ধান' : 'General Inquiry'),
      message: form.message.trim() || (language === 'bn' ? 'কোনো অতিরিক্ত বার্তা নেই' : 'No additional message'),
      _subject: `New Lead from Robiconic Digital: ${trimmedName}`,
      _replyto: trimmedEmail,
      _template: 'table',
      _honey: form.honey,
    };

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${contactEmail}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);
      const isSuccess =
        response.ok &&
        data &&
        (data.success === true || data.success === 'true');

      if (!isSuccess) {
        const serverMessage = typeof data?.message === 'string' ? data.message : '';
        if (/activat/i.test(serverMessage)) {
          setError(
            language === 'bn'
              ? `ফর্মটি প্রথমবার অ্যাক্টিভেট করতে হবে। অনুগ্রহ করে ${contactEmail} ইনবক্স (বা Spam ফোল্ডার) চেক করে FormSubmit-এর "Activate Form" লিংকে ক্লিক করুন।`
              : `This form needs one-time activation. Please check ${contactEmail} (including Spam) and click the "Activate Form" link from FormSubmit.`
          );
        } else {
          setError(
            language === 'bn'
              ? `দুঃখিত, এই মুহূর্তে মেসেজ পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন অথবা সরাসরি ${contactEmail}-এ ইমেইল করুন।`
              : `Sorry, your message could not be sent right now. Please try again or email us directly at ${contactEmail}.`
          );
        }
        setIsSubmitting(false);
        return;
      }

      // Save lead into localStorage for Admin Panel after confirmed delivery
      try {
        const newInquiry = {
          id: Date.now().toString(),
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          service: payload.service,
          message: form.message.trim(),
          date: new Date().toISOString(),
          status: 'new',
        };
        const existing = JSON.parse(localStorage.getItem('robiconic_inquiries') || '[]');
        localStorage.setItem('robiconic_inquiries', JSON.stringify([newInquiry, ...existing]));
      } catch {
        // Ignore storage errors
      }

      setSubmitted(true);
    } catch {
      setError(
        language === 'bn'
          ? `নেটওয়ার্ক সমস্যার কারণে মেসেজ পাঠানো যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন অথবা সরাসরি ${contactEmail}-এ ইমেইল করুন।`
          : `Could not send your message due to a network error. Please try again or email us directly at ${contactEmail}.`
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const mailtoHref = `mailto:${contactEmail}?subject=${encodeURIComponent(
    `New enquiry from ${form.name || 'website'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\nPhone/WhatsApp: ${form.phone}\nService: ${form.service}\n\n${form.message}`
  )}`;

  return (
    <section id="contact" className="bg-[#f2f7fc] py-20 dark:bg-[#0f1a40]">
      <div className="mx-auto max-w-[1140px] px-6">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#1a3c8e] sm:text-4xl dark:text-white">
            {t.contactTitle}
          </h2>
          <p className="mt-3 text-base text-[#58637f] dark:text-[#a6b3d6]">{t.contactIntro}</p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="rounded-xl border border-[#dde6f2] bg-white p-6 sm:p-8 lg:col-span-7 dark:border-[#233468] dark:bg-[#132050]">
            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="flex items-center gap-3 text-[#1a3c8e] dark:text-[#1ea5e8]">
                  <CheckCircle2 className="h-8 w-8 text-emerald-500 shrink-0" />
                  <h3 className="font-display text-2xl font-bold text-[#14213f] dark:text-white">
                    {t.contactForm.successTitle}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-[#58637f] dark:text-[#a6b3d6]">
                  {language === 'bn' ? 'ধন্যবাদ, ' : 'Thank you, '}
                  <span className="font-semibold text-[#14213f] dark:text-white">{form.name}</span>! {t.contactForm.successMessage}
                </p>
                <div className="rounded-xl bg-[#f8fafc] p-4 text-xs space-y-1.5 border border-[#dde6f2] dark:border-[#233468] dark:bg-[#0f1a40]">
                  <p className="text-[#14213f] dark:text-white font-semibold">
                    📩 {language === 'bn' ? 'বার্তাটি পাঠানো হয়েছে:' : 'Delivered to:'} <span className="text-[#0c77bb] font-mono">{contactEmail}</span>
                  </p>
                  <p className="text-[#58637f] dark:text-[#a6b3d6]">
                    ✉️ {language === 'bn' ? 'রিপ্লাই ইমেইল:' : 'Reply-to email:'} <span className="font-mono">{form.email}</span>
                  </p>
                  <p className="text-[#58637f] dark:text-[#a6b3d6]">
                    🕒 {t.contactForm.confirmNote}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-3">
                  {whatsappDigits && (
                    <a
                      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(`Hi Robiconic Digital, I just sent an enquiry: ${form.name}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 justify-center rounded-lg bg-emerald-600 px-5 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-emerald-700"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>{language === 'bn' ? 'তাৎক্ষণিক WhatsApp চ্যাট' : 'Instant WhatsApp Chat'}</span>
                    </a>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', phone: '', service: '', message: '', honey: '' });
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#dde6f2] px-5 py-2.5 text-sm font-medium text-[#14213f] transition-colors hover:bg-[#f2f7fc] dark:border-[#233468] dark:text-white dark:hover:bg-[#0f1a40]"
                  >
                    {t.contactForm.sendAnotherButton}
                  </button>

                  <a
                    href={mailtoHref}
                    className="text-xs text-[#58637f] hover:underline dark:text-[#a6b3d6]"
                  >
                    {t.contactForm.openEmailButton}
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honey}
                  onChange={(e) => setForm((f) => ({ ...f, honey: e.target.value }))}
                  className="hidden"
                  aria-hidden="true"
                />
                {error && (
                  <div
                    role="alert"
                    className="space-y-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
                  >
                    <p>{error}</p>
                    <a
                      href={mailtoHref}
                      className="inline-block font-semibold underline hover:opacity-80"
                    >
                      {t.contactForm.openEmailButton}
                    </a>
                  </div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-semibold text-[#58637f] dark:text-[#a6b3d6]"
                    >
                      {t.contactForm.nameLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      placeholder={t.contactForm.namePlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[#dde6f2] bg-white px-3.5 py-2.5 text-[15px] text-[#14213f] transition-colors focus:border-[#f8701a] focus:outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-semibold text-[#58637f] dark:text-[#a6b3d6]"
                    >
                      {t.contactForm.emailLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                      placeholder={t.contactForm.emailPlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[#dde6f2] bg-white px-3.5 py-2.5 text-[15px] text-[#14213f] transition-colors focus:border-[#f8701a] focus:outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-semibold text-[#58637f] dark:text-[#a6b3d6]"
                    >
                      {t.contactForm.phoneLabel} <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                      placeholder={t.contactForm.phonePlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[#dde6f2] bg-white px-3.5 py-2.5 text-[15px] text-[#14213f] transition-colors focus:border-[#f8701a] focus:outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="mb-1.5 block text-sm font-semibold text-[#58637f] dark:text-[#a6b3d6]"
                    >
                      {t.contactForm.serviceLabel}
                    </label>
                    <input
                      id="contact-service"
                      type="text"
                      value={form.service}
                      onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                      placeholder={t.contactForm.servicePlaceholder}
                      className="min-h-[44px] w-full rounded-lg border border-[#dde6f2] bg-white px-3.5 py-2.5 text-[15px] text-[#14213f] transition-colors focus:border-[#f8701a] focus:outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-semibold text-[#58637f] dark:text-[#a6b3d6]"
                  >
                    {t.contactForm.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                    placeholder={t.contactForm.messagePlaceholder}
                    className="w-full rounded-lg border border-[#dde6f2] bg-white px-3.5 py-2.5 text-[15px] text-[#14213f] transition-colors focus:border-[#f8701a] focus:outline-none dark:border-[#233468] dark:bg-[#0a1330] dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#f8701a] px-7 py-3 font-display text-base font-bold tracking-wide text-white transition-colors hover:bg-[#e25f0c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f8701a] disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <span>{t.contactForm.submittingButton}</span>
                    </>
                  ) : (
                    <span>{t.contactForm.submitButton}</span>
                  )}
                </button>
              </form>
            )}
          </div>

          <aside className="rounded-xl bg-[#0f2257] p-8 text-white lg:col-span-5">
            {!fullLogoError && (
              <div className="mb-6 inline-block rounded-lg bg-white p-3.5">
                <img
                  src={t.brand.fullLogoPath}
                  alt="Robiconic Digital full logo"
                  referrerPolicy="no-referrer"
                  onError={() => setFullLogoError(true)}
                  className="h-24 w-auto object-contain"
                />
              </div>
            )}

            <div className="space-y-4 text-[15px] text-[#d3def8]">
              <div className="flex items-center gap-3">
                <Globe className="h-4 w-4 shrink-0 text-[#1ea5e8]" />
                <a
                  href={`https://${t.contact.web}`}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[#f8701a]"
                >
                  {t.contact.web}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#f8701a]" />
                <a
                  href={`mailto:${contactEmail}`}
                  className="transition-colors hover:text-[#f8701a]"
                >
                  {contactEmail}
                </a>
              </div>
              {contactPhone && (
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                  <a
                    href={`tel:${contactPhone}`}
                    className="transition-colors hover:text-[#f8701a]"
                  >
                    {contactPhone}
                  </a>
                </div>
              )}
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 shrink-0 text-[#1ea5e8]" />
                <span>{contactLocation}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
