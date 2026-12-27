/// <reference types="vite/client" />

// Public Pearl Tours business contact details. Environment variables can override them.
export const companyPhone = import.meta.env.VITE_PEARL_CONTACT_PHONE?.trim() || '0401 376 390'
export const companyEmail = import.meta.env.VITE_PEARL_ENQUIRY_EMAIL?.trim() || 'Pearltours@gmail.com'
export const companyAddress = import.meta.env.VITE_PEARL_LOCATION?.trim() || '156 Broun Avenue, Embleton, Western Australia 6062'
export const companyWhatsApp = import.meta.env.VITE_PEARL_WHATSAPP_PHONE?.trim() || '0412 597 493'

function australianInternational(value: string) {
  const cleaned = value.replace(/[^+\d]/g, '')
  return cleaned.startsWith('0') ? '+61' + cleaned.slice(1) : cleaned
}

export const companyPhoneHref = 'tel:' + australianInternational(companyPhone)
export const companyEmailHref = 'mailto:' + companyEmail
export const companyWhatsAppHref = import.meta.env.VITE_PEARL_WHATSAPP_URL?.trim() || 'https://wa.me/' + australianInternational(companyWhatsApp).replace(/^\+/, '')
