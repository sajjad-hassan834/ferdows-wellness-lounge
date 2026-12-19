import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { ALL_SERVICE_OPTIONS, TIME_SLOTS } from '../data/services';
import { SITE } from '../data/site';
import { COPY } from '../data/copy';

interface BookingFormProps {
  selectedService?: string;
}

export function BookingForm({ selectedService }: BookingFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(ALL_SERVICE_OPTIONS[0].value);
  const [date, setDate] = useState(() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
  });
  const [time, setTime] = useState<string>('15:00');
  const [message, setMessage] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hello ${SITE.name}, I would like to request an appointment.`,
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Service: ${service}`,
      `Date: ${date}`,
      `Preferred time: ${time}`,
      message.trim() ? `Note: ${message.trim()}` : '',
    ].filter(Boolean);

    const url = `${SITE.whatsapp.url}?text=${encodeURIComponent(lines.join('\n'))}`;
    setPreparedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const inputClass =
    'min-h-[48px] w-full rounded-[var(--radius-control)] border border-[var(--color-border-light)] bg-white px-4 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)]/70 transition-colors duration-200 focus:border-[var(--color-jade-deep)] focus:outline-none';

  return (
    <section
      id="book"
      className="bg-[var(--color-celadon-mist)] py-20 text-[var(--color-ink)] lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-medium text-[var(--color-ink)]">
            {COPY.booking.title}
          </h2>
          <p className="mt-4 max-w-[46ch] text-base leading-relaxed text-[var(--color-muted)]">
            {COPY.booking.intro}
          </p>

          <dl className="mt-8 space-y-3 border-t border-[var(--color-border-light)] pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--color-muted)]">Daily hours</dt>
              <dd className="tabular-nums font-medium text-[var(--color-ink)]">11:00 AM - 9:00 PM</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--color-muted)]">Booking slots</dt>
              <dd className="tabular-nums font-medium text-[var(--color-ink)]">11:00 - 20:30</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[var(--color-muted)]">Direct line</dt>
              <dd>
                <a
                  href={SITE.phones[0].href}
                  className="tabular-nums font-medium text-[var(--color-ink)] underline decoration-[var(--color-brass)] underline-offset-4"
                >
                  {SITE.phones[0].display}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-[var(--color-border-light)] bg-[var(--color-surface-light)] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-name"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.nameLabel}
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={COPY.booking.namePlaceholder}
                  autoComplete="name"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.phoneLabel}
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder={COPY.booking.phonePlaceholder}
                  autoComplete="tel"
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-service"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.serviceLabel}
                </label>
                <select
                  id="booking-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className={inputClass}
                >
                  {ALL_SERVICE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.dateLabel}
                </label>
                <input
                  id="booking-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="booking-time"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.timeLabel}
                </label>
                <select
                  id="booking-time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className={`${inputClass} tabular-nums`}
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="booking-message"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-ink)]"
                >
                  {COPY.booking.messageLabel}
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={COPY.booking.messagePlaceholder}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full bg-[var(--color-brass)] px-8 text-sm font-medium text-[var(--color-ink)] transition-colors duration-200 hover:bg-[var(--color-brass-hover)] sm:text-base"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{COPY.booking.submit}</span>
              </button>
            </div>

            {preparedUrl && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[var(--color-jade-deep)]/20 bg-[var(--color-celadon-mist)] p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-jade-deep)]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-[var(--color-ink)]">
                      {COPY.booking.confirmationTitle}
                    </p>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                      {COPY.booking.confirmationBody}
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[40px] items-center text-sm font-medium text-[var(--color-jade-deep)] underline decoration-[var(--color-brass)] underline-offset-4"
                    >
                      {COPY.booking.openWhatsAppAgain}
                    </a>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
