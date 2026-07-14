export type Testimonial = {
  id: string
  name: string
  place: string
  rating: number
  quote: string
  service: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'ravi-chennai',
    name: 'Ravi K.',
    place: 'Chennai',
    rating: 5,
    service: 'Putty & painting',
    quote:
      'Neat work and clear estimate before starting. Walls look smooth and even — happy we chose Vetri Group.',
  },
  {
    id: 'anja-kochi',
    name: 'Anjali M.',
    place: 'Kochi',
    rating: 5,
    service: 'Texture & Royal Play',
    quote:
      'They suggested colours that fit our home. Texture finish on the feature wall came out better than we expected.',
  },
  {
    id: 'suresh-cbe',
    name: 'Suresh P.',
    place: 'Coimbatore',
    rating: 5,
    service: 'Wood polish',
    quote:
      'Old doors look new again. Team was on time and cleaned up properly after the polish work.',
  },
  {
    id: 'meena-madurai',
    name: 'Meena R.',
    place: 'Madurai',
    rating: 5,
    service: 'Waterproofing',
    quote:
      'Monsoon seepage reduced after waterproofing and exterior paint. Good communication throughout.',
  },
]
