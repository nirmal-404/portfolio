/**
 * Escape special characters for vCard 3.0 property values.
 */
export function escapeVCardValue(value = '') {
  return String(value)
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Generate a cross-platform vCard 3.0 string compatible with Android, iOS, and desktop apps.
 */
export function generateVCard(config) {
  const { identity, contact } = config;
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVCardValue(identity.lastName)};${escapeVCardValue(identity.firstName)};;;`,
    `FN:${escapeVCardValue(identity.fullName)}`,
    `TITLE:${escapeVCardValue(identity.vcfTitle || identity.title)}`,
    `TEL;TYPE=CELL,VOICE:${contact.phoneDisplay}`,
    `EMAIL;TYPE=PREF,INTERNET:${contact.email}`,
    `URL;TYPE=WORK:${contact.businessUrl || contact.portfolioUrl}`,
    `URL:${contact.portfolioUrl}`,
    'END:VCARD',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

/**
 * Generate and download the .vcf file on the client side.
 */
export function downloadVCard(config) {
  const vcardContent = generateVCard(config);
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const objectUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = objectUrl;
  link.download = config.contact.vcfFileName || 'Nirmal-Perera.vcf';
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(objectUrl);
  }, 1000);
}

/**
 * Copy arbitrary text to the clipboard with a legacy fallback for restricted browsers.
 */
export async function copyContactInformation(text) {
  if (!text) return false;

  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

/**
 * Share the digital business card via the Web Share API or fall back to copying the URL.
 */
export async function shareBusinessCard(config) {
  const shareData = {
    title: `${config.identity.fullName} — ${config.identity.vcfTitle}`,
    text: `${config.identity.fullName} (${config.identity.title})`,
    url: config.contact.cardUrl,
  };

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share(shareData);
      return { status: 'shared' };
    } catch (error) {
      if (error?.name === 'AbortError') {
        return { status: 'cancelled' };
      }
      // Fall back to clipboard if Web Share fails for non-cancellation reasons.
    }
  }

  const copied = await copyContactInformation(config.contact.cardUrl);
  return { status: copied ? 'copied' : 'failed' };
}
