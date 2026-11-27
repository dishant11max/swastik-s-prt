export interface WhatsAppTarget {
  name: string;
  code: string;
}

export function getWhatsAppNumber(): string {
  return process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "[phone]";
}

export function buildWhatsAppLink(target?: WhatsAppTarget): string {
  const number = getWhatsAppNumber();
  const text = target
    ? `Hello Swastik Acharya, I would like to ask about ${target.name} (${target.code}).`
    : "Hello Swastik Acharya, I would like to ask about your locks and raw materials.";

  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
