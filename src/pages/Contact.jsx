import { useState } from 'react';
import emailjs from '@emailjs/browser';
import Section from '../components/Section';

const channels = [
  { label: 'Email', value: 'kapeesh004@gmail.com', href: 'mailto:kapeesh004@gmail.com' },
  { label: 'GitHub', value: 'https://github.com/kapeesh-s', href: 'https://github.com/kapeesh-s' },
  { label: 'LinkedIn', value: 'linkedin.com/in/kapeeshs', href: 'https://www.linkedin.com/in/kapeeshs' },
];

const responseNotes = [
  { label: 'Timezone', value: 'UTC+05:30 (IST)' },
  { label: 'Response', value: '< 24 hours' },
  { label: 'Availability', value: 'Remote / Hybrid' },
];

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    timeline: '',
    budget: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatusMessage('Email service not configured. Please add EmailJS keys.');
      return;
    }

    if (!formData.name || !formData.email || !formData.message) {
      setStatusMessage('Name, email, and a short project snapshot are required.');
      return;
    }

    setIsSending(true);
    setStatusMessage('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          timeline: formData.timeline,
          budget: formData.budget,
          message: formData.message,
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setStatusMessage('Thanks! Your note was sent successfully.');
      setFormData({ name: '', email: '', timeline: '', budget: '', message: '' });
    } catch (error) {
      console.error('EmailJS error', error);
      setStatusMessage('Something went wrong. Please email me directly at kapeesh004@gmail.com.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Section
      eyebrow="Contact"
      title="Let’s Work Together"
      description="I am open to freelance projects, internships, and junior web roles. Share a quick overview and I’ll reply within 24 hours."
      className="pt-40"
    >
      <div className="grid gap-10 xl:grid-cols-[1.15fr,1fr]">
        <div className="space-y-8">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-sm text-ink/70">
            <p>
              Every engagement begins with a quick workshop to align on goals, audiences, and constraints. If you already have a
              brief, share it. If not, a short paragraph describing the challenge is perfect.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {responseNotes.map((note) => (
                <div key={note.label} className="rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-left">
                  <p className="text-[0.65rem] uppercase tracking-[0.35em] text-ink/40">{note.label}</p>
                  <p className="mt-1 text-base text-ink/80">{note.value}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-black/30 px-5 py-4 text-ink transition hover:border-accent sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-xs uppercase tracking-[0.35em] text-ink/40">{channel.label}</span>
                <span className="text-base text-ink/80 break-all">{channel.value}</span>
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-white/10 bg-black/40 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.55)]">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-xs uppercase tracking-[0.3em] text-ink/40">
                Name
              </label>
              <input
                id="name"
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-transparent px-4 py-3 text-ink placeholder:text-ink/30 transition focus:border-accent focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-xs uppercase tracking-[0.3em] text-ink/40">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                placeholder="you@email.com"
                value={formData.email}
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-transparent px-4 py-3 text-ink placeholder:text-ink/30 transition focus:border-accent focus:outline-none"
              />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="timeline" className="text-xs uppercase tracking-[0.3em] text-ink/40">
                Timeline <span className="text-ink/40">(optional)</span>
              </label>
              <input
                id="timeline"
                type="text"
                name="timeline"
                placeholder="E.g. Feb–Apr"
                value={formData.timeline}
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-transparent px-4 py-3 text-ink placeholder:text-ink/30 transition focus:border-accent focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="budget" className="text-xs uppercase tracking-[0.3em] text-ink/40">
                Budget range <span className="text-ink/40">(optional)</span>
              </label>
              <input
                id="budget"
                type="text"
                name="budget"
                placeholder="Optional"
                value={formData.budget}
                onChange={handleChange}
                className="rounded-xl border border-white/10 bg-transparent px-4 py-3 text-ink placeholder:text-ink/30 transition focus:border-accent focus:outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-xs uppercase tracking-[0.3em] text-ink/40">
              Project snapshot
            </label>
            <textarea
              id="message"
              rows="5"
              name="message"
              placeholder="Timeline, goals, and any links."
              value={formData.message}
              onChange={handleChange}
              className="rounded-2xl border border-white/10 bg-transparent px-4 py-3 text-ink placeholder:text-ink/30 transition focus:border-accent focus:outline-none"
            ></textarea>
          </div>
          <button
            type="submit"
            disabled={isSending}
            className="flex w-full items-center justify-center rounded-full border border-white/30 bg-gradient-to-r from-accent/90 to-accent px-8 py-3 text-sm font-semibold uppercase tracking-[0.3em] text-fog shadow-[0_10px_30px_rgba(228,87,46,0.35)] transition hover:opacity-90 disabled:opacity-60"
          >
            {isSending ? 'Sending…' : 'Send note'}
          </button>
          {statusMessage && <p className="text-center text-sm text-ink/70">{statusMessage}</p>}
        </form>
      </div>
    </Section>
  );
}
