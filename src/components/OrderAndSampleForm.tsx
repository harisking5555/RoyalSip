import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Gift,
  Mail,
  MessageCircle,
  MessageSquareText,
  Send,
} from 'lucide-react';
import {
  BRAND,
  buildMailtoUrl,
  buildWhatsAppUrl,
  DRINK_VARIANTS,
  DrinkVariantId,
  PackageTierId,
  PageId,
  PRICING_TIERS,
} from '../data/royalsipData';
import { trackSeoEvent } from '../utils/seoManager';
import { SeoBreadcrumb } from './SeoBreadcrumb';

export interface OrderPrefill {
  mode: 'feedback' | 'quote' | 'sample';
  packageTier: PackageTierId;
  drinkId: DrinkVariantId;
  quantity: number;
  occasion: string;
  labelNotes: string;
}

interface OrderAndSampleFormProps {
  prefill: OrderPrefill;
  onNavigate?: (page: PageId) => void;
}

export function OrderAndSampleForm({ prefill, onNavigate }: OrderAndSampleFormProps) {
  const [mode, setMode] = useState<'feedback' | 'quote' | 'sample'>(
    prefill.mode
  );

  // Shared identity fields
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');

  // Feedback / Complaints / Queries fields
  const [inquiryType, setInquiryType] = useState<
    'Feedback' | 'Complaint' | 'General Query'
  >('Feedback');
  const [orderNumber, setOrderNumber] = useState('');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  // Custom Order / Sample fields
  const [businessOrVenue, setBusinessOrVenue] = useState('');
  const [occasion, setOccasion] = useState(prefill.occasion);
  const [packageTier, setPackageTier] = useState<PackageTierId>(
    prefill.packageTier
  );
  const [drinkId, setDrinkId] = useState<DrinkVariantId>(prefill.drinkId);
  const [quantity, setQuantity] = useState<number>(prefill.quantity);
  const [labelNotes, setLabelNotes] = useState(prefill.labelNotes);

  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    setMode(prefill.mode);
    setPackageTier(prefill.packageTier);
    setDrinkId(prefill.drinkId);
    setQuantity(prefill.quantity);
    setOccasion(prefill.occasion);
    if (prefill.labelNotes) {
      setLabelNotes(prefill.labelNotes);
    }
    setSubmittedRef(null);
  }, [prefill]);

  const selectedDrink =
    DRINK_VARIANTS.find((d) => d.id === drinkId) ?? DRINK_VARIANTS[0];
  const selectedTier =
    PRICING_TIERS.find((t) => t.id === packageTier) ?? PRICING_TIERS[1];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = name.trim();
    const cleanPhone = phone.trim();
    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[\d+\-\s()]{8,18}$/.test(cleanPhone)) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }

    if (mode === 'feedback') {
      if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (feedbackMessage.trim().length < 6) {
        setErrorMsg('Please write your message, feedback, or complaint.');
        return;
      }
      setSubmittedRef(
        `MSG-${Math.floor(1000 + Math.random() * 9000)}`
      );
      trackSeoEvent('generate_lead', { lead_type: inquiryType });
      return;
    }

    if (mode === 'quote' && quantity < 50) {
      setErrorMsg('Minimum custom order quantity is 50 bottles.');
      return;
    }

    const orderCode = `RS-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(orderCode);
    trackSeoEvent('generate_lead', { lead_type: mode, value: quantity });
  };

  const compiledMessage =
    mode === 'feedback'
      ? `RoyalSip Customer ${inquiryType} (${submittedRef || 'Ticket'})\n` +
        `• Type: ${inquiryType}\n` +
        `• Customer Name: ${name || 'Not specified'}\n` +
        `• Phone Number: ${phone || 'Not specified'}\n` +
        `• Email Address: ${email || 'Not provided'}\n` +
        `• Order Number: ${orderNumber || 'N/A'}\n` +
        `• Message:\n${feedbackMessage || 'No message body'}\n\n` +
        `Official Email Recipient: ${BRAND.email}`
      : mode === 'sample'
      ? `Assalam-o-Alaikum RoyalSip! (${submittedRef || 'Sample Booking'})\n` +
        `I'd like to book FREE branded sample bottles in Lahore:\n` +
        `• Contact Name: ${name || 'Not specified'}\n` +
        `• Phone: ${phone || 'Not specified'}\n` +
        `• Email: ${email || 'Not provided'}\n` +
        `• Business / Venue: ${businessOrVenue || 'Restaurant / Marquee / Office'}\n` +
        `• Label Notes: ${labelNotes || 'Please contact for logo'}`
      : `Assalam-o-Alaikum RoyalSip! (${submittedRef || 'Quote Request'})\n` +
        `• Name: ${name || 'Not specified'}\n` +
        `• Phone: ${phone || 'Not specified'}\n` +
        `• Email: ${email || 'Not provided'}\n` +
        `• Occasion: ${occasion}\n` +
        `• Package: ${selectedTier.name} (PKR ${selectedTier.rangeLabel})\n` +
        `• Drink & Size: ${selectedDrink.label}\n` +
        `• Quantity: ${quantity} bottles\n` +
        `• Venue / Area: ${businessOrVenue || 'Lahore'}\n` +
        `• Label Details: ${labelNotes || 'Free mock-up requested'}`;

  const whatsappUrl = buildWhatsAppUrl(compiledMessage);
  const mailtoUrl = buildMailtoUrl(
    mode === 'feedback'
      ? `RoyalSip ${inquiryType} (${submittedRef || 'New'})`
      : `RoyalSip Enquiry (${submittedRef || 'New'})`,
    compiledMessage
  );

  return (
    <section
      id="order-form"
      className="section-grad-prism border-t border-[#D4AF37]/25 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        {onNavigate && <SeoBreadcrumb currentLabel="Contact" onNavigate={onNavigate} />}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Contact Card */}
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-wider text-[#E11D74] uppercase">
              Customer Care &amp; Orders Desk
            </p>
            <h1 className="font-display mt-1 text-4xl font-bold tracking-tight text-[#241C24] sm:text-5xl">
              Connect with{' '}
              <span className="rainbow-heading italic">RoyalSip.</span>
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Send customer feedback, report an order complaint, ask a general
              query, or request a free custom label sample &amp; quote.
            </p>

            <div className="rainbow-hover-card mt-6 space-y-4 rounded-2xl border border-[#D4AF37]/40 bg-white/95 p-6 shadow-sm">
              <div>
                <p className="text-xs font-semibold text-slate-500">
                  Call / WhatsApp Direct
                </p>
                <a
                  href={`https://wa.me/${BRAND.whatsappNumberRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="num-clean mt-1 inline-block text-xl font-extrabold text-[#241C24] hover:text-[#A67C1E]"
                >
                  {BRAND.whatsappDisplay}
                </a>
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold text-slate-500">
                  Official Email &amp; Website
                </p>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="mt-1 inline-block text-sm font-bold text-[#E11D74] hover:underline"
                >
                  {BRAND.email}
                </a>
                <p className="mt-0.5 text-xs text-slate-500">{BRAND.domain}</p>
              </div>

              <div className="border-t border-slate-100 pt-4 text-xs text-slate-600">
                <p className="font-bold text-[#241C24]">Service Area: All over Lahore</p>
                <p className="mt-1">
                  Marquees, corporate offices, restaurants &amp; doorstep
                  deliveries all over Lahore.
                </p>
                <p className="font-display mt-2 font-bold italic text-[#A67C1E]">
                  {BRAND.tagline}
                </p>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="royal-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Tabbed Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#D4AF37]/35 bg-white/95 p-6 shadow-sm backdrop-blur-sm sm:p-8">
              <div className="mb-6 flex flex-wrap gap-2 rounded-xl bg-[#FDF8EC] p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('feedback');
                    setSubmittedRef(null);
                  }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                    mode === 'feedback'
                      ? 'rainbow-btn shadow-sm'
                      : 'text-slate-600 hover:text-[#241C24]'
                  }`}
                >
                  <MessageSquareText className="h-3.5 w-3.5" />
                  <span>Feedback &amp; Queries</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('quote');
                    setSubmittedRef(null);
                  }}
                  className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                    mode === 'quote'
                      ? 'royal-btn shadow-sm'
                      : 'text-slate-600 hover:text-[#241C24]'
                  }`}
                >
                  Custom Order
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('sample');
                    setSubmittedRef(null);
                  }}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap ${
                    mode === 'sample'
                      ? 'rainbow-btn shadow-sm'
                      : 'text-slate-600 hover:text-[#241C24]'
                  }`}
                >
                  <Gift className="h-3.5 w-3.5" />
                  <span>Free Sample</span>
                </button>
              </div>

              {submittedRef ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                  <h2 className="font-display mt-3 text-2xl font-bold text-[#241C24]">
                    Submission Ready ({submittedRef})
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">
                    Dispatch your {mode === 'feedback' ? inquiryType.toLowerCase() : 'details'} via
                    WhatsApp or send directly to <strong>{BRAND.email}</strong>.
                  </p>
                  <div className="mt-5 flex flex-wrap justify-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rainbow-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="royal-btn inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Email {BRAND.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRef(null)}
                      className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs font-bold text-[#241C24] hover:bg-slate-50"
                    >
                      Edit Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {mode === 'feedback' && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fb-type"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          Submission Type *
                        </label>
                        <select
                          id="fb-type"
                          value={inquiryType}
                          onChange={(e) =>
                            setInquiryType(
                              e.target.value as
                                | 'Feedback'
                                | 'Complaint'
                                | 'General Query'
                            )
                          }
                          className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                        >
                          <option value="Feedback">Feedback</option>
                          <option value="Complaint">Complaint</option>
                          <option value="General Query">General Query</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="fb-order"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          Order Number (Optional)
                        </label>
                        <input
                          id="fb-order"
                          type="text"
                          value={orderNumber}
                          onChange={(e) => setOrderNumber(e.target.value)}
                          placeholder="e.g. RS-48210"
                          className="num-clean w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="order-name"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Hamza Tariq"
                        className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="order-phone"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="order-email"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="order-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {mode === 'feedback' ? (
                    <div>
                      <label
                        htmlFor="fb-message"
                        className="mb-1.5 block text-xs font-semibold text-slate-700"
                      >
                        Message *
                      </label>
                      <textarea
                        id="fb-message"
                        rows={4}
                        required
                        value={feedbackMessage}
                        onChange={(e) => setFeedbackMessage(e.target.value)}
                        placeholder="Share your feedback, order complaint, or general enquiry..."
                        className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                      />
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="order-venue"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            {mode === 'sample'
                              ? 'Business / Venue Name'
                              : 'Venue / Delivery Location (Lahore)'}
                          </label>
                          <input
                            id="order-venue"
                            type="text"
                            value={businessOrVenue}
                            onChange={(e) => setBusinessOrVenue(e.target.value)}
                            placeholder={
                              mode === 'sample'
                                ? 'e.g. Royal Palm Marquee, Lahore'
                                : 'e.g. Venue, Office or Address (All over Lahore)'
                            }
                            className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="order-occasion"
                            className="mb-1.5 block text-xs font-semibold text-slate-700"
                          >
                            Occasion
                          </label>
                          <select
                            id="order-occasion"
                            value={occasion}
                            onChange={(e) => setOccasion(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                          >
                            <option value="Shadi / Wedding Marquee">
                              Shadi / Wedding Marquee
                            </option>
                            <option value="Event Planner Partner">
                              Event Planner Partner (10% Off)
                            </option>
                            <option value="Corporate Conference / Office">
                              Corporate Conference / Office
                            </option>
                            <option value="Restaurant / Café Monthly Plan">
                              Restaurant / Café Monthly Plan
                            </option>
                            <option value="Birthday / Mehndi / Dholki Party">
                              Birthday / Mehndi / Dholki Party
                            </option>
                            <option value="Home & Office Delivery">
                              Home &amp; Office Delivery
                            </option>
                            <option value="Event Drinks Combo (Water + Juice)">
                              Event Drinks Combo (Water + Juice)
                            </option>
                          </select>
                        </div>
                      </div>

                      {mode === 'quote' && (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor="order-tier"
                              className="mb-1.5 block text-xs font-semibold text-slate-700"
                            >
                              Package
                            </label>
                            <select
                              id="order-tier"
                              value={packageTier}
                              onChange={(e) =>
                                setPackageTier(e.target.value as PackageTierId)
                              }
                              className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3 py-2.5 text-sm text-[#241C24] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                            >
                              {PRICING_TIERS.map((t) => (
                                <option key={t.id} value={t.id}>
                                  {t.name} (PKR {t.rangeLabel})
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="order-drink"
                              className="mb-1.5 block text-xs font-semibold text-slate-700"
                            >
                              Bottle / Flavor
                            </label>
                            <select
                              id="order-drink"
                              value={drinkId}
                              onChange={(e) =>
                                setDrinkId(e.target.value as DrinkVariantId)
                              }
                              className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3 py-2.5 text-sm text-[#241C24] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                            >
                              {DRINK_VARIANTS.map((d) => (
                                <option key={d.id} value={d.id}>
                                  {d.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label
                              htmlFor="order-qty"
                              className="mb-1.5 block text-xs font-semibold text-slate-700"
                            >
                              Quantity (Min 50)
                            </label>
                            <input
                              id="order-qty"
                              type="number"
                              min={50}
                              step={50}
                              value={quantity}
                              onChange={(e) =>
                                setQuantity(parseInt(e.target.value || '50', 10))
                              }
                              className="num-clean w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm font-semibold text-[#241C24] focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="order-notes"
                          className="mb-1.5 block text-xs font-semibold text-slate-700"
                        >
                          Label Text, Names or Colours
                        </label>
                        <textarea
                          id="order-notes"
                          rows={3}
                          value={labelNotes}
                          onChange={(e) => setLabelNotes(e.target.value)}
                          placeholder="e.g. Ayesha & Ali · Walima · 12.12.2026"
                          className="w-full rounded-xl border border-slate-300 bg-[#FFFDF7] px-3.5 py-2.5 text-sm text-[#241C24] placeholder-slate-400 focus:border-[#D4AF37] focus:bg-white focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  {errorMsg && (
                    <p className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="rainbow-btn flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold shadow-sm active:scale-[0.99]"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {mode === 'feedback'
                        ? `Submit ${inquiryType}`
                        : mode === 'sample'
                        ? 'Book Free Sample Visit'
                        : 'Prepare Quote for WhatsApp / Email'}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
