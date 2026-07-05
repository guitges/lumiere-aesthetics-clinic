// Swap these per client when reselling this template.
// WhatsApp number must be in international format, digits only (no +, spaces or dashes).
export const WHATSAPP_NUMBER = '14155550100'
export const CLINIC_NAME = 'Lumière Aesthetics & Skin Clinic'

export function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
