/// <reference types="vite/client" />

// Public Pearl Tours business contact details. Phone, location and WhatsApp are configurable.
export const companyPhone = import.meta.env.VITE_PEARL_CONTACT_PHONE?.trim() || '0401 376 390'
// Keep the published email and enquiry destination aligned with the current mailbox.
export const companyEmail = 'pearltoursau@gmail.com'
export const companyAddress = import.meta.env.VITE_PEARL_LOCATION?.trim() || '156 Broun Avenue, Embleton, Western Australia 6062'
export const companyWhatsApp = import.meta.env.VITE_PEARL_WHATSAPP_PHONE?.trim() || '0412 597 493'

function australianInternational(value: string) {
  const cleaned = value.replace(/[^+\d]/g, '')
  return cleaned.startsWith('0') ? '+61' + cleaned.slice(1) : cleaned
}

export const companyPhoneHref = 'tel:' + australianInternational(companyPhone)
export const companyEmailHref = 'mailto:' + companyEmail
export const companyWhatsAppHref = import.meta.env.VITE_PEARL_WHATSAPP_URL?.trim() || 'https://wa.me/' + australianInternational(companyWhatsApp).replace(/^\+/, '')
