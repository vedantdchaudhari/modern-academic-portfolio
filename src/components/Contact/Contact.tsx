import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { CONTACT_PROFILES } from '../../data/portfolioData';
import { SectionHeader, SectionReveal } from '../shared/EditorialPrimitives';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function Contact() {
  const [form, setForm] = useState<FormValues>(EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setError('Please complete all fields (Name, Email, Subject, and Message).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please provide a valid institutional or personal email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const handleProfileSelect = (label: string, handle: string) => {
    setProfileNotice(
      `Placeholder profile card for ${label} (${handle}). No external link is active in this prototype.`
    );
    window.setTimeout(() => {
      setProfileNotice((prev) => (prev?.includes(label) ? null : prev));
    }, 4500);
  };

  return (
    <section
      id="contact"
      className="editorial-grain py-20 lg:py-28 border-b border-[var(--border-subtle)]"
    >
      <div className="max-w-[1220px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <SectionHeader
            index="11"
            kicker="Correspondence"
            title="Academic Contact"
            description="Official academic profiles and a structured inquiry interface. This frontend prototype validates inputs locally and does not transmit emails."
          />
        </SectionReveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: 5 Academic Profile Cards */}
          <div className="lg:col-span-5 space-y-3.5">
            {CONTACT_PROFILES.map((profile, idx) => (
              <SectionReveal key={profile.id} delay={idx * 0.05}>
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => handleProfileSelect(profile.label, profile.handle)}
                  className="w-full text-left rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-5 flex items-center justify-between gap-4 transition-colors hover:border-[#C88A36] cursor-pointer group"
                >
                  <div className="min-w-0">
                    <div className="font-serif text-[19px] text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] dark:group-hover:text-[#E0A95B] transition-colors">
                      {profile.label}
                    </div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#C88A36] truncate">
                      {profile.handle}
                    </div>
                    <div className="mt-1 text-[12px] text-[var(--text-muted)]">
                      {profile.description}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 stroke-[1.6] text-[#C88A36] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </SectionReveal>
            ))}

            {profileNotice && (
              <p
                role="status"
                className="rounded-lg bg-[var(--bg-card)] border border-[#C88A36]/55 px-4 py-3 text-[12.5px] leading-[1.6] text-[var(--text-primary)]"
              >
                {profileNotice}
              </p>
            )}
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <SectionReveal delay={0.1}>
              <div className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] p-7 sm:p-10">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <h3 className="font-serif text-[25px] text-[var(--text-primary)]">
                    Send an Inquiry
                  </h3>
                  <Mail className="w-5 h-5 stroke-[1.4] text-[#C88A36]" aria-hidden="true" />
                </div>
                <p className="text-[13.5px] text-[var(--text-muted)] mb-7">
                  Frontend prototype form — submissions are validated client-side and do not
                  send real email messages.
                </p>

                {submitted ? (
                  <div className="py-10 space-y-4">
                    <CheckCircle2 className="w-9 h-9 stroke-[1.5] text-[#C88A36]" />
                    <h4 className="font-serif text-[24px] text-[var(--text-primary)]">
                      Prototype Validation Passed
                    </h4>
                    <p className="text-[14.5px] leading-[1.7] text-[var(--text-muted)] max-w-[48ch]">
                      Your sample inquiry regarding{' '}
                      <span className="font-medium text-[var(--text-primary)]">{form.subject}</span>{' '}
                      was validated locally. Connect a backend mail service to enable live delivery.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(EMPTY_FORM);
                        setSubmitted(false);
                      }}
                      className="inline-flex items-center px-5 py-2.5 rounded-lg border border-[var(--border-subtle)] text-[13px] font-medium text-[var(--text-primary)] hover:border-[#C88A36] cursor-pointer"
                    >
                      Reset Inquiry Form
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2"
                        >
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[#C88A36] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="name@institution.edu"
                          className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[#C88A36] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Collaboration, speaking invitation, or doctoral inquiry"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[#C88A36] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--accent-gold-ink)] mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Share the context, relevant dates, or inquiry details."
                        className="w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-[14.5px] leading-[1.65] text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/70 focus:border-[#C88A36] focus:outline-none resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[13px] font-medium text-[#9A3412] dark:text-[#FDBA74]">
                        {error}
                      </p>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 px-7 py-3 rounded-lg bg-[var(--accent-primary)] text-[var(--accent-primary-ink)] text-[13px] font-medium hover:bg-[var(--accent-primary-hover)] transition-colors cursor-pointer"
                      >
                        <Send className="w-4 h-4 stroke-[1.6]" />
                        <span>Validate &amp; Preview</span>
                      </button>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        Prototype Mode · No Backend Email
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
