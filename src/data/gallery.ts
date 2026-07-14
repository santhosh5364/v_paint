export type GalleryIdea = {
  id: string
  title: string
  room: string
  palette: [string, string, string]
  note: string
  image: string
}

export const GALLERY_IDEAS: GalleryIdea[] = [
  {
    id: 'calm-living',
    title: 'Calm living room wash',
    room: 'Living',
    palette: ['#dfe8e2', '#0d7a5f', '#1a1f1c'],
    note: 'Soft sage walls with deep emerald trim for quiet contrast.',
    image: '/images/gallery-living.jpg',
  },
  {
    id: 'warm-wood',
    title: 'Warm wood & cream',
    room: 'Doors & frames',
    palette: ['#f2ebe0', '#8b5e3c', '#c4a35a'],
    note: 'Polished wood tones paired with cream plaster for heritage homes.',
    image: '/images/gallery-wood.jpg',
  },
  {
    id: 'texture-feature',
    title: 'Textured feature wall',
    room: 'Bedroom',
    palette: ['#e7e0d4', '#5c6b4a', '#2e3a32'],
    note: 'Subtle sand texture behind the bed — depth without overwhelm.',
    image: '/images/gallery-texture.jpg',
  },
  {
    id: 'royal-glow',
    title: 'Royal Play glow',
    room: 'Lobby',
    palette: ['#f7f1e4', '#c4a35a', '#0a2f27'],
    note: 'Luminous designer finish for entryways and statement walls.',
    image: '/images/gallery-royal.jpg',
  },
  {
    id: 'coastal-fresh',
    title: 'Coastal fresh',
    room: 'Kitchen',
    palette: ['#e8f0f2', '#1a5f7a', '#f5f2eb'],
    note: 'Cool blue-grey cabinetry feel against bright wall light.',
    image: '/images/gallery-kitchen.jpg',
  },
  {
    id: 'monsoon-ready',
    title: 'Monsoon-ready exterior',
    room: 'Exterior',
    palette: ['#cfd8d3', '#2a6b5c', '#4a524c'],
    note: 'Durable exterior palette with waterproofing-first preparation.',
    image: '/images/gallery-exterior.jpg',
  },
  {
    id: 'office-calm',
    title: 'Commercial calm',
    room: 'Office',
    palette: ['#f3f0e8', '#1a5f7a', '#0d7a5f'],
    note: 'Fresh ivory walls with a teal accent for focused workplaces.',
    image: '/images/gallery-office.jpg',
  },
  {
    id: 'finish-transform',
    title: 'Finish transformation',
    room: 'Before & after',
    palette: ['#e8e2d6', '#0d7a5f', '#1a1f1c'],
    note: 'From rough preparation to a polished emerald feature wall.',
    image: '/images/showcase-finish.jpg',
  },
]
