import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'delivered'; message: string }
  | { status: 'saved_inbox'; message: string; mailtoHref: string }
  | { status: 'error'; message: string; mailtoHref: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (2–100 characters).';
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3 || subject.length > 160) {
    errors.subject = 'Please enter a subject (3–160 characters).';
  }
  if (message.length < 10 || message.length > 3000) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }

  return errors;
}

function buildMailtoLink(values: FormValues): string {
  const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
  const body = encodeURIComponent(
    `Hi Sai Krishna,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`
  );
  return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmission({ status: 'submitting' });

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
    const mailtoHref = buildMailtoLink(values);

    try {
      if (formspreeEndpoint) {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error('Email service returned an error response.');
        }

        setSubmission({
          status: 'delivered',
          message: `Your message has been sent to ${personalInfo.email}. Thank you for reaching out!`,
        });
        setValues({ name: '', email: '', subject: '', message: '' });
        return;
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        if (data?.errors && typeof data.errors === 'object') {
          setErrors(data.errors as FormErrors);
        }
        setSubmission({
          status: 'error',
          message:
            data?.message ||
            'The contact API rejected or could not process this request.',
          mailtoHref,
        });
        return;
      }

      if (data?.delivery === 'smtp') {
        setSubmission({
          status: 'delivered',
          message:
            data.message ||
            `Email delivered to ${personalInfo.email}. Thank you for connecting!`,
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmission({
          status: 'saved_inbox',
          message:
            data?.message ||
            'Recorded in the backend server inbox. Configure SMTP in .env for automatic email forwarding, or send directly via your email client.',
          mailtoHref,
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      }
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Contact backend server is currently unreachable. Start the API server with "npm run dev" (or configure VITE_FORMSPREE_ENDPOINT), or send directly via email below.',
        mailtoHref,
      });
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Have an Opportunity or"
          highlight="Project in Mind?"
          description="I would love to connect with recruiters, developers, and technology enthusiasts. Feel free to reach out to discuss opportunities, collaborations, or innovative ideas."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Contact Information
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Available for software development, Python/Java engineering, and
                entry-level AI/ML opportunities.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-slate-950/60 p-4 transition hover:border-blue-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-blue-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {personalInfo.email}
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${personalInfo.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-slate-950/60 p-4 transition hover:border-violet-400/40"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Phone</p>
                    <p className="text-sm font-semibold text-white">
                      {personalInfo.phone}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-2xl border border-white/[0.07] bg-slate-950/60 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {personalInfo.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-6">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-blue-400/45 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-slate-900/80 px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-violet-400/45 hover:text-white"
                >
                  <Github className="h-4 w-4 text-violet-400" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                All fields are validated before dispatching to the contact service.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 focus:border-blue-400/60'
                    }`}
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 focus:border-blue-400/60'
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Graduate Engineer Trainee / Software Developer Opportunity"
                  className={`w-full rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-blue-400/60'
                  }`}
                />
                {errors.subject ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold tracking-wide text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Share details about the role, project, or collaboration..."
                  className={`w-full resize-y rounded-xl border bg-slate-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-blue-400/60'
                  }`}
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                ) : null}
              </div>

              {/* Status Feedback */}
              {submission.status === 'delivered' ? (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <p>{submission.message}</p>
                </div>
              ) : null}

              {submission.status === 'saved_inbox' ? (
                <div className="mt-5 space-y-3 rounded-2xl border border-blue-500/35 bg-blue-500/10 p-4 text-sm text-blue-100">
                  <div className="flex items-start gap-3">
                    <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
                    <p>{submission.message}</p>
                  </div>
                  <a
                    href={submission.mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500/30"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open in Email Client</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}

              {submission.status === 'error' ? (
                <div className="mt-5 space-y-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <p>{submission.message}</p>
                  </div>
                  <a
                    href={submission.mailtoHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-rose-500/30"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Email {personalInfo.email} Directly</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submission.status === 'submitting'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {submission.status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
