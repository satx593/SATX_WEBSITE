export const SITE_CONFIG = {
  brandName: 'SATX ACADEMY',
  shortName: 'SATX',
  tagline: 'Practical IT Training for Career Development',
  slogan: 'Learn. Build. Grow.',
  logoPath: '/images/satx-logo.png',
  bannerPath: '/images/satx-banner.jpg',
  email: 'satx593@gmail.com',
  emailHref: 'mailto:satx593@gmail.com',
  contactNumberDisplay: '9043502053',
  contactNumberTel: 'tel:+919043502053',
  whatsappNumberDisplay: '8610085901',
  secondaryNumberTel: 'tel:+918610085901',
  whatsappBaseUrl: 'https://wa.me/919043502053',
  instagramHandle: '@satx_academy_',
  instagramUrl: 'https://www.instagram.com/satx_academy_/',
  copyright: 'Copyright © 2026 TEAM SATX. All Rights Reserved.',
} as const

export function getWhatsAppUrl(message: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(message)}`
}

export function getCourseWhatsAppUrl(courseTitle: string): string {
  return getWhatsAppUrl(
    `Hi SATX Academy, I am interested in joining the ${courseTitle} course. Please share the course details.`
  )
}
