import React, { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { shareBusinessCard } from '@/utils/businessCard';
import { useToast } from '@/hooks/use-toast';

export default function ShareCardButton({ config }) {
  const [feedback, setFeedback] = useState('');
  const { toast } = useToast();

  const handleShare = async () => {
    const result = await shareBusinessCard(config);

    if (result.status === 'copied') {
      setFeedback('Card link copied!');
      toast({
        title: 'Card link copied',
        description: config.contact.cardUrl,
      });
      window.setTimeout(() => setFeedback(''), 2500);
    } else if (result.status === 'shared') {
      setFeedback('Card shared!');
      toast({
        title: 'Shared successfully',
        description: `${config.identity.fullName}'s digital business card was shared.`,
      });
      window.setTimeout(() => setFeedback(''), 2500);
    } else if (result.status === 'failed') {
      toast({
        title: 'Unable to copy link',
        description: `Share this URL: ${config.contact.cardUrl}`,
        variant: 'destructive',
      });
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#0875F5]/35 bg-[#030D20]/85 px-5 py-3 text-sm font-semibold text-[#AFC1D6] transition-all duration-200 hover:border-[#08C5EE]/65 hover:bg-[#08C5EE]/10 hover:text-[#F7F9FC] active:scale-[0.99] cursor-pointer"
    >
      {feedback ? (
        <>
          <Check size={17} className="text-[#08C5EE]" aria-hidden="true" />
          <span className="text-[#08C5EE]">{feedback}</span>
        </>
      ) : (
        <>
          <Share2 size={17} className="text-[#08C5EE]" aria-hidden="true" />
          <span>Share My Card</span>
        </>
      )}
    </button>
  );
}
