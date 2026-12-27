import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { DESIGNER_PROFILE, type ClientInquiry } from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  defaultService?: string;
  onClose: () => void;
  onSubmitInquiry: (inquiry: ClientInquiry) => void;
}

const SERVICE_OPTIONS = [
  'Documentary & Essay Thumbnails',
  'Creator & Viral YouTube Thumbnails',
  'Vertical Covers, Posters & Social Art',
  'Monthly Thumbnail Retainer',
];

const BUDGET_OPTIONS = [
  'Starter ($50 – $150)',
  'Project ($150 – $500)',
  'Campaign ($500 – $1,200)',
  'Monthly Retainer ($1,200+)',
];

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  defaultService,
  onClose,
  onSubmitInquiry,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState('This week');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<ClientInquiry | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    if (defaultService) {
      const matched = SERVICE_OPTIONS.find((option) =>
        option.toLowerCase().includes(defaultService.toLowerCase()),
      );
      setService(matched ?? defaultService);
    }
    setErrorMsg(null);
    setSubmitted(null);
  }, [isOpen, defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email, and project brief.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    const inquiry: ClientInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      service,
      budget,
      timeline: timeline.trim() || 'Flexible',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    onSubmitInquiry(inquiry);
    setSubmitted(inquiry);
    setErrorMsg(null);
  };

  const mailtoHref = submitted
    ? `mailto:${DESIGNER_PROFILE.email}?subject=${encodeURIComponent(
        `Project Inquiry: ${submitted.service} — ${submitted.name}`,
      )}&body=${encodeURIComponent(
        `Hi Yuvraj,\n\nName: ${submitted.name}\nEmail: ${submitted.email}\nService: ${submitted.service}\nBudget: ${submitted.budget}\nTimeline: ${submitted.timeline}\n\nProject Brief:\n${submitted.message}\n`,
      )}`
    : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-[#0F0F13] border border-white/10 rounded-2xl p-6 sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h3
              id="inquiry-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#F4F4F5]"
            >
              {submitted ? 'Brief Ready to Send' : 'Start a Project'}
            </h3>
            <p className="text-sm text-[#A1A1AA] mt-1">
              {submitted
                ? 'Your brief is saved here. Launch your email app to send it directly to Yuvraj.'
                : 'Share a quick brief and receive a response within 24 hours.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="space-y-6">
            <div className="rounded-xl bg-[#08080A] border border-white/10 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-medium text-[#F2B705]">
                <Check className="w-4 h-4" />
                <span>Inquiry prepared for {DESIGNER_PROFILE.name}</span>
              </div>
              <div className="text-xs text-[#A1A1AA] space-y-1 pt-2 border-t border-white/10">
                <p>
                  <span className="text-[#71717A]">Service:</span> {submitted.service}
                </p>
                <p>
                  <span className="text-[#71717A]">Budget:</span> {submitted.budget}
                </p>
                <p>
                  <span className="text-[#71717A]">Timeline:</span> {submitted.timeline}
                </p>
                <p className="pt-2 text-[#F4F4F5] leading-relaxed">
                  {submitted.message}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={mailtoHref}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors"
              >
                Open in Email App
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F4F4F5] text-sm font-medium transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-name"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Your Name
                </label>
                <input
                  id="inq-name"
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Alex Rivera"
                  className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705]"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-email"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="inq-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="inq-service"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  What Do You Need?
                </label>
                <select
                  id="inq-service"
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inq-budget"
                  className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
                >
                  Estimated Budget
                </label>
                <select
                  id="inq-budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] focus:outline-none focus:border-[#F2B705]"
                >
                  {BUDGET_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="inq-timeline"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Preferred Timeline
              </label>
              <input
                id="inq-timeline"
                type="text"
                value={timeline}
                onChange={(event) => setTimeline(event.target.value)}
                placeholder="e.g. Within 48 hours, Next Monday, Ongoing"
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705]"
              />
            </div>

            <div>
              <label
                htmlFor="inq-message"
                className="block text-xs font-medium text-[#A1A1AA] mb-1.5"
              >
                Project Details
              </label>
              <textarea
                id="inq-message"
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Tell me about your video, brand, target audience, or visual references..."
                className="w-full rounded-lg bg-[#08080A] border border-white/12 px-3.5 py-2.5 text-sm text-[#F4F4F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#F2B705] resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-red-400" role="alert">
                {errorMsg}
              </p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F4F4F5] text-sm font-medium transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="py-2.5 px-5 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors"
              >
                Prepare Project Brief
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
