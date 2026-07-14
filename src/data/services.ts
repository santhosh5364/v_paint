export type ServiceItem = {
  id: string
  title: string
  summary: string
  detail: string
  accent: string
  image: string
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'putty-painting',
    title: 'Putty and Painting Work',
    summary: 'Smooth walls, lasting finish — from surface prep to final coat.',
    detail:
      'Professional wall preparation with quality putty, primer, and premium paints. We deliver even coverage, clean edges, and finishes that hold up to weather and daily wear.',
    accent: '#0D7A5F',
    image: '/images/service-putty.jpg',
  },
  {
    id: 'wood-polish',
    title: 'Wood Polish Work',
    summary: 'Restore depth and shine to doors, frames, and furniture.',
    detail:
      'Careful sanding, staining, and polishing that bring out natural grain. Ideal for doors, windows, cabinets, and interior wood elements that deserve a refined look.',
    accent: '#8B5E3C',
    image: '/images/service-wood.jpg',
  },
  {
    id: 'texture',
    title: 'Texture Work',
    summary: 'Dimension and character for feature walls and interiors.',
    detail:
      'Contemporary and classic textures that turn plain walls into focal points. From subtle sand finishes to bold sculpted patterns tailored to your space.',
    accent: '#2E6B5E',
    image: '/images/service-texture.jpg',
  },
  {
    id: 'royal-play',
    title: 'Royal Play Designs',
    summary: 'Premium designer finishes for statement interiors.',
    detail:
      'Elegant Royal Play and specialty design coats that elevate living rooms, lobbies, and feature walls with luminous, high-end paint artistry.',
    accent: '#C4A35A',
    image: '/images/service-royal.jpg',
  },
  {
    id: 'waterproofing',
    title: 'Water Proofing',
    summary: 'Protect roofs, terraces, and damp-prone areas.',
    detail:
      'Practical waterproofing solutions that seal leaks and resist moisture — helping your paint work and structure last longer through monsoon seasons.',
    accent: '#1A5F7A',
    image: '/images/service-waterproof.jpg',
  },
  {
    id: 'estimation',
    title: 'Painting Estimation',
    summary: 'Clear scope, fair pricing, no guesswork.',
    detail:
      'Site visit and transparent estimate covering materials, labour, and timeline. Know what you are paying for before work begins.',
    accent: '#0D7A5F',
    image: '/images/showcase-finish.jpg',
  },
  {
    id: 'ideas',
    title: 'Painting Ideas',
    summary: 'Colour guidance and finish ideas for every room.',
    detail:
      'Inspiration and practical advice on colour palettes, textures, and combinations that suit your home or commercial space — so the result feels intentional.',
    accent: '#5C6B4A',
    image: '/images/gallery-living.jpg',
  },
]
