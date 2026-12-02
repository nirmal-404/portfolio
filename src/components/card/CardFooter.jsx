import React from 'react';

export default function CardFooter({ footer }) {
  return (
    <footer className="pt-4 border-t border-[#0875F5]/20 text-center space-y-1">
      <p className="text-xs font-medium text-[#AFC1D6]">{footer.closingMessage}</p>
      <p className="font-mono text-[11px] text-[#AFC1D6]/70">{footer.copyright}</p>
    </footer>
  );
}
