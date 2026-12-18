import { mediaUrl } from '@/lib/media'

export type WorkItem = { id: string; title: string; group: string; categories: string[]; image: string; kind: 'image' | 'video'; src?: string; caseSlug?: string }
export const technologyCategories = ['Web Development', 'Shopify Development', 'App Development', 'Software Development']
export const creativeCategories = ['Branding', 'Architectural Photography', 'Videography', 'Social Media Marketing']
export const workItems: WorkItem[] = [
  {
    "id": "tech-0",
    "title": "SugarStar",
    "group": "Technology",
    "categories": [
      "Shopify Development"
    ],
    "image": "https://www.hynox.in/images/sugarstar_web.jpeg",
    "kind": "image"
  },
  {
    "id": "tech-1",
    "title": "Team 3 Associates",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": mediaUrl('/team3_web.png'),
    "kind": "image"
  },
  {
    "id": "tech-2",
    "title": "JP Interiors Website",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": "https://www.hynox.in/images/JpWeb_works.png",
    "kind": "image"
  },
  {
    "id": "tech-3",
    "title": "JP Interiors App",
    "group": "Technology",
    "categories": [
      "App Development",
      "Software Development"
    ],
    "image": mediaUrl('/JpApp_works.jpg'),
    "kind": "image",
    "caseSlug": "jp-aluminium-interior"
  },
  {
    "id": "tech-4",
    "title": "Graaps UK",
    "group": "Technology",
    "categories": [
      "Shopify Development"
    ],
    "image": mediaUrl('/graaps_web.png'),
    "kind": "image",
    "caseSlug": "graaps"
  },
  {
    "id": "tech-5",
    "title": "Aharraa",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": mediaUrl('/aharraa_web.png'),
    "kind": "image"
  },
  {
    "id": "tech-6",
    "title": "Kores Fabrics",
    "group": "Technology",
    "categories": [
      "Software Development"
    ],
    "image": "https://www.hynox.in/images/kores_web.png",
    "kind": "image",
    "caseSlug": "kores"
  },
  {
    "id": "tech-7",
    "title": "Kido Care",
    "group": "Technology",
    "categories": [
      "Shopify Development"
    ],
    "image": "https://www.hynox.in/images/kido_care_web.jpg",
    "kind": "image",
    "caseSlug": "kido-care"
  },
  {
    "id": "tech-8",
    "title": "Sun Holidays",
    "group": "Technology",
    "categories": [
      "Software Development"
    ],
    "image": "https://www.hynox.in/images/sun_holidays_web.png",
    "kind": "image",
    "caseSlug": "sun-holidays"
  },
  {
    "id": "tech-9",
    "title": "Livinza",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": "https://www.hynox.in/images/livinza_web.png",
    "kind": "image",
    "caseSlug": "livinza"
  },
  {
    "id": "tech-10",
    "title": "Teerex",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": "https://www.hynox.in/images/teerex_web.png",
    "kind": "image"
  },
  {
    "id": "tech-11",
    "title": "Mallika Garments",
    "group": "Technology",
    "categories": [
      "Web Development"
    ],
    "image": "https://www.hynox.in/images/malika-garments_web.jpg",
    "kind": "image"
  },
  {
    "id": "creative-0",
    "title": "Team 3 Associates",
    "group": "Branding & Creative",
    "categories": [
      "Branding"
    ],
    "image": mediaUrl('/team3_web.png'),
    "kind": "image"
  },
  {
    "id": "creative-1",
    "title": "Mr.Jagan residence",
    "group": "Branding & Creative",
    "categories": [
      "Architectural Photography"
    ],
    "image": mediaUrl('/img1.jpg'),
    "kind": "image"
  },
  {
    "id": "creative-2",
    "title": "Siva Trade Centre",
    "group": "Branding & Creative",
    "categories": [
      "Architectural Photography"
    ],
    "image": mediaUrl('/img2.jpg'),
    "kind": "image"
  },
  {
    "id": "creative-3",
    "title": "DRG",
    "group": "Branding & Creative",
    "categories": [
      "Architectural Photography"
    ],
    "image": mediaUrl('/img3.jpg'),
    "kind": "image"
  },
  {
    "id": "creative-4",
    "title": "Mr.Jagan residence",
    "group": "Branding & Creative",
    "categories": [
      "Architectural Photography"
    ],
    "image": mediaUrl('/img4.jpg'),
    "kind": "image"
  },
  {
    "id": "creative-5",
    "title": "Nethra Scans",
    "group": "Branding & Creative",
    "categories": [
      "Architectural Photography"
    ],
    "image": mediaUrl('/img5.jpg'),
    "kind": "image"
  },
  {
    "id": "creative-6",
    "title": "Project film",
    "group": "Branding & Creative",
    "categories": [
      "Videography"
    ],
    "image": mediaUrl('/media-previews/product-photography.jpg'),
    "kind": "video",
    "src": mediaUrl('/product-photography.mp4')
  },
  {
    "id": "creative-7",
    "title": "Temple City — Team 3 Associates",
    "group": "Branding & Creative",
    "categories": [
      "Videography"
    ],
    "image": mediaUrl('/media-previews/temple-city.jpg'),
    "kind": "video",
    "src": mediaUrl('/temple-city.mp4')
  },
  {
    "id": "creative-8",
    "title": "Promotional film one",
    "group": "Branding & Creative",
    "categories": [
      "Videography"
    ],
    "image": mediaUrl('/media-previews/promotional-video1.jpg'),
    "kind": "video",
    "src": mediaUrl('/promotional-video1.mp4')
  },
  {
    "id": "creative-9",
    "title": "Promotional film two",
    "group": "Branding & Creative",
    "categories": [
      "Videography"
    ],
    "image": mediaUrl('/media-previews/promotional-video2.jpg'),
    "kind": "video",
    "src": mediaUrl('/promotional-video2.mp4')
  },
  {
    "id": "creative-10",
    "title": "Team 3 Associates",
    "group": "Branding & Creative",
    "categories": [
      "Social Media Marketing",
      "Videography"
    ],
    "image": mediaUrl('/media-previews/reel.jpg'),
    "kind": "video",
    "src": mediaUrl('/reel.mp4')
  },
  {
    "id": "creative-12",
    "title": "SugarStar",
    "group": "Branding & Creative",
    "categories": [
      "Social Media Marketing"
    ],
    "image": "https://www.hynox.in/performance-marketing-hero.png",
    "kind": "image"
  }
]
