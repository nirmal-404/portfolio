import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Briefcase, Check, Mail, User, UserPlus } from 'lucide-react';
import { downloadVCard } from '@/utils/businessCard';
import { useToast } from '@/hooks/use-toast';

export default function PrimaryActions({ config }) {
  const [saved, setSaved] = useState(false);
  const { toast } = useToast();

  const handleSaveContact = () => {
    downloadVCard(config);
    setSaved(true);
    toast({
      title: 'Contact downloaded',
      description: `Open ${config.contact.vcfFileName} to save ${config.identity.fullName} to your contacts.`,
    });
    window.setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-2.5" role="group" aria-label="Primary actions">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleSaveContact}
          className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#0875F5] to-[#08C5EE] px-5 py-3.5 text-sm font-semibold text-[#F7F9FC] shadow-[0_10px_28px_-8px_rgba(8,117,245,0.6),inset_0_1px_0_rgba(247,249,252,0.3)] transition-all duration-200 hover:brightness-110 active:scale-[0.99] cursor-pointer"
        >
          {saved ? <Check size={18} aria-hidden="true" /> : <UserPlus size={18} aria-hidden="true" />}
          <span>{saved ? 'Contact Saved (.vcf)' : 'Save Contact'}</span>
        </button>

        <Link
          to={config.contact.businessPath || '/business'}
          className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-[#08C5EE]/45 bg-[#030D20]/85 px-5 py-3.5 text-sm font-semibold text-[#F7F9FC] transition-all duration-200 hover:border-[#08C5EE] hover:bg-[#08C5EE]/15 hover:text-[#08C5EE] active:scale-[0.99]"
        >
          <Briefcase size={16} className="text-[#08C5EE]" aria-hidden="true" />
          <span>Freelance Website</span>
          <ArrowUpRight size={15} className="text-[#08C5EE]" aria-hidden="true" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Link
          to={config.contact.businessContactPath || '/business/contact'}
          className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#0875F5]/25 bg-[#030D20]/70 px-3 py-2 text-xs font-medium text-[#AFC1D6] transition-all hover:border-[#08C5EE]/50 hover:text-[#F7F9FC]"
        >
          <Mail size={14} className="text-[#08C5EE]" aria-hidden="true" />
          <span>Start a Project</span>
        </Link>

        <Link
          to={config.contact.portfolioPath || '/'}
          className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#0875F5]/25 bg-[#030D20]/70 px-3 py-2 text-xs font-medium text-[#AFC1D6] transition-all hover:border-[#08C5EE]/50 hover:text-[#F7F9FC]"
        >
          <User size={14} className="text-[#08C5EE]" aria-hidden="true" />
          <span>Personal Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
