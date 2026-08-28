/**
 * Converts a raw phone string into a clean international number for WhatsApp wa.me links
 * e.g. "0848248737" -> "27848248737"
 * e.g. "+27 84 824 8737" -> "27848248737"
 */
export function formatWhatsAppInternational(phone: string): string {
  if (!phone) return '';
  let digits = phone.replace(/[^0-9]/g, '');

  // If starts with South African local 0 (10 digits like 0848248737)
  if (digits.startsWith('0') && digits.length === 10) {
    digits = '27' + digits.slice(1);
  }

  return digits;
}

/**
 * Pretty formats a South African or international number for display
 */
export function formatPhoneDisplay(phone: string): string {
  const digits = formatWhatsAppInternational(phone);
  if (!digits) return '';

  if (digits.startsWith('27') && digits.length === 11) {
    // 27 84 824 8737
    return `+27 ${digits.slice(2, 4)} ${digits.slice(4, 7)} ${digits.slice(7)}`;
  }

  return `+${digits}`;
}
