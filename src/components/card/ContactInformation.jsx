import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Globe, Mail, Phone } from 'lucide-react';
import { copyContactInformation } from '@/utils/businessCard';
import { useToast } from '@/hooks/use-toast';

export default function ContactInformation({ contact }) {
  const [copiedId, setCopiedId] = useState(null);
  const { toast } = useToast();

  const items = [
    {
      id: 'email',
      label: 'Email',
      value: contact.email,
      href: `mailto:${contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      id: 'phone',
      label: 'Phone',
      value: contact.phoneDisplay,
      href: `tel:${contact.phoneHref}`,
      icon: Phone,
      external: false,
    },
    {
      id: 'portfolio',
      label: 'Portfolio',
      value: contact.portfolioUrl,
      href: contact.portfolioUrl,
      icon: Globe,
      external: true,
    },
  ];

  const handleCopy = async (item) => {
    const ok = await copyContactInformation(item.value);
    if (ok) {
      setCopiedId(item.id);
      toast({
        title: `${item.label} copied`,
        description: item.value,
      });
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2200);
    }
  };

  return (
    <section aria-labelledby="card-contact-heading" className="space-y-3 text-left">
      <h2
        id="card-contact-heading"
        className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#08C5EE] px-1"
      >
        Contact Information
      </h2>

      <div className="space-y-2.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isCopied = copiedId === item.id;

          return (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-[#0875F5]/25 bg-[#030D20]/85 p-3.5 transition-colors hover:border-[#08C5EE]/45"
            >
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group flex min-w-0 flex-1 items-center gap-3.5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#08C5EE]/30 bg-[#08C5EE]/10 text-[#08C5EE] transition-colors group-hover:bg-[#08C5EE]/20">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-[#AFC1D6]">
                    {item.label}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-sm font-medium text-[#F7F9FC] group-hover:text-[#08C5EE] transition-colors break-all">
                    <span className="truncate">{item.value}</span>
                    {item.external && (
                      <ExternalLink size={13} className="shrink-0 text-[#08C5EE]" aria-hidden="true" />
                    )}
                  </span>
                </span>
              </a>

              <button
                type="button"
                onClick={() => handleCopy(item)}
                aria-label={`Copy ${item.label}`}
                title={`Copy ${item.label}`}
                className="flex h-11 min-w-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl border border-[#0875F5]/25 bg-[#061A3B]/80 px-3 text-xs font-medium text-[#AFC1D6] transition-all hover:border-[#08C5EE]/60 hover:text-[#08C5EE] cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check size={15} className="text-[#08C5EE]" aria-hidden="true" />
                    <span className="text-[#08C5EE]">Copied</span>
                  </>
                ) : (
                  <Copy size={15} aria-hidden="true" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
