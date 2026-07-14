export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const FAQS: FaqItem[] = [
  {
    id: 'cost',
    question: 'How is painting cost estimated?',
    answer:
      'Cost depends on area (sq.ft), surface condition, putty need, paint quality, and finish type (plain, texture, Royal Play, polish, or waterproofing). We share a clear estimate after understanding your space.',
  },
  {
    id: 'visit',
    question: 'Do you visit the site before quoting?',
    answer:
      'Yes. A site understanding helps us check walls, moisture, wood condition, and finish options — then we give a transparent estimate.',
  },
  {
    id: 'duration',
    question: 'How long does a typical home painting take?',
    answer:
      'A standard apartment interior often takes a few days to about a week depending on rooms, drying time, and whether putty or special finishes are needed. We confirm timeline in the estimate.',
  },
  {
    id: 'brands',
    question: 'Which paint brands do you use?',
    answer:
      'We work with trusted brands such as Asian Paints, Berger, Dulux, Nerolac, and other quality options based on your budget and preference.',
  },
  {
    id: 'areas',
    question: 'Where do you provide service?',
    answer:
      'Service is available all over Tamil Nadu and Kerala for residential and commercial painting projects.',
  },
  {
    id: 'waterproof',
    question: 'Can you help with waterproofing before painting?',
    answer:
      'Yes. For damp walls, terraces, and exteriors we recommend waterproofing where needed so the paint finish lasts longer through monsoon seasons.',
  },
]
