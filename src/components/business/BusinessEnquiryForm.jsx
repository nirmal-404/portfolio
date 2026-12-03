import React, { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { Loader2, Mail, Send } from 'lucide-react';
import { ENV_VARS } from '@/config/envConfig';
import { useToast } from '@/hooks/use-toast';
import { businessIdentity } from '@/data/businessData';

const serviceOptions = [
  'Portfolio and Business Websites',
  'Custom Software & Web Applications',
  'Social Media Design & Graphic Design',
  'AI-Powered Solutions',
  'Business Solutions & Automation',
  'Cloud Solutions & Integrations',
  'Landing Page / Website Redesign',
  'Not sure yet — looking for advice',
];

const timelineOptions = [
  'Flexible',
  'Within 2–4 weeks',
  '1–2 months',
  'Urgent / ASAP',
];

function matchServiceOption(input) {
  if (!input) return serviceOptions[0];
  const exact = serviceOptions.find((opt) => opt.toLowerCase() === input.toLowerCase());
  if (exact) return exact;
  const partial = serviceOptions.find((opt) =>
    opt.toLowerCase().includes(input.toLowerCase())
  );
  return partial || serviceOptions[0];
}

export default function BusinessEnquiryForm({ initialService = '' }) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedService, setSelectedService] = useState(() =>
    matchServiceOption(initialService)
  );

  useEffect(() => {
    if (initialService) {
      setSelectedService(matchServiceOption(initialService));
    }
  }, [initialService]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const company = form.company.value.trim();
    const service = form.service.value;
    const timeline = form.timeline.value;
    const details = form.message.value.trim();

    const formattedMessage = [
      `[Business Enquiry via /business]`,
      `Service: ${service}`,
      `Timeline: ${timeline}`,
      company ? `Company / Website: ${company}` : null,
      '',
      details,
    ]
      .filter(Boolean)
      .join('\n');

    const {
      EMAILJS_SERVICE_ID,
      EMAILJS_TO_YOU_TEMPLATE_ID,
      EMAILJS_AUTO_REPLY_TEMPLATE_ID,
      EMAILJS_PUBLIC_KEY,
    } = ENV_VARS;

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TO_YOU_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const mailtoSubject = encodeURIComponent(`Project Enquiry: ${service} — ${name}`);
      const mailtoBody = encodeURIComponent(formattedMessage);
      window.location.href = `mailto:${businessIdentity.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
      toast({
        title: 'Opening your email client',
        description: `Email service is not configured locally—drafting an email to ${businessIdentity.email}.`,
      });
      return;
    }

    setIsSubmitting(true);
    const payload = {
      name,
      email,
      phone: company || 'N/A',
      message: formattedMessage,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TO_YOU_TEMPLATE_ID,
        payload,
        EMAILJS_PUBLIC_KEY
      );

      if (EMAILJS_AUTO_REPLY_TEMPLATE_ID) {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_AUTO_REPLY_TEMPLATE_ID,
          payload,
          EMAILJS_PUBLIC_KEY
        );
      }

      toast({
        title: 'Enquiry sent',
        description: 'Thank you for reaching out. I will review your brief and respond within 24 hours.',
      });
      form.reset();
      setSubmitted(true);
    } catch (err) {
      console.error('Business enquiry submission failed:', err);
      toast({
        title: 'Unable to send enquiry',
        description: `Please try again or email ${businessIdentity.email} directly.`,
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="gradient-border p-6 sm:p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground">
          Send a Project <span className="text-gradient">Enquiry</span>
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Share a few details about what you are building and I will reply with next steps.
        </p>
      </div>

      {submitted && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-[#08C5EE]/40 bg-[#08C5EE]/10 p-4 text-sm text-foreground"
        >
          Your enquiry has been sent. I typically reply within one business day.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="biz-name"
              className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Full Name *
            </label>
            <input
              id="biz-name"
              name="name"
              type="text"
              required
              placeholder="Alex Morgan"
              className="biz-input"
            />
          </div>

          <div>
            <label
              htmlFor="biz-email"
              className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Work Email *
            </label>
            <input
              id="biz-email"
              name="email"
              type="email"
              required
              placeholder="alex@company.com"
              className="biz-input"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="biz-company"
            className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
          >
            Company or Current Website (Optional)
          </label>
          <input
            id="biz-company"
            name="company"
            type="text"
            placeholder="Company name or https://..."
            className="biz-input"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="biz-service"
              className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Service Needed
            </label>
            <select
              id="biz-service"
              name="service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="biz-input"
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option} className="bg-card text-foreground">
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="biz-timeline"
              className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
            >
              Target Timeline
            </label>
            <select
              id="biz-timeline"
              name="timeline"
              defaultValue={timelineOptions[0]}
              className="biz-input"
            >
              {timelineOptions.map((option) => (
                <option key={option} value={option} className="bg-card text-foreground">
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="biz-message"
            className="mb-2 block text-xs font-mono uppercase tracking-wider text-muted-foreground"
          >
            Project Overview *
          </label>
          <textarea
            id="biz-message"
            name="message"
            rows={5}
            required
            placeholder="Tell me briefly about your business, what you need built or redesigned, and any goals you have in mind..."
            className="biz-input resize-y"
          />
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={isSubmitting}
            className="cosmic-button inline-flex items-center justify-center gap-2 text-sm disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                <span>Sending Enquiry...</span>
              </>
            ) : (
              <>
                <Send size={15} aria-hidden="true" />
                <span>Send Project Enquiry</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${businessIdentity.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <Mail size={14} aria-hidden="true" />
            <span>Or email {businessIdentity.email}</span>
          </a>
        </div>
      </form>
    </div>
  );
}
