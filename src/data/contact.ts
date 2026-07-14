export const CONTACT = {
  companyName: 'Vetri Group of Painting and Design',
  founder: 'P. Vetrivel, BE',
  phones: [
    {
      display: '86376 66024',
      tel: '+918637666024',
    },
    {
      display: '73738 72125',
      tel: '+917373872125',
    },
  ],
  whatsappNumber: '918637666024',
  email: 'vetrivel6713@gmail.com',
  serviceArea: 'All over Tamil Nadu and Kerala',
} as const

export const PRIMARY_PHONE = CONTACT.phones[0]

export function getWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encoded}`
}

export function getMailtoLink(subject = 'Painting enquiry'): string {
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}`
}
