/** The download metadata for each resume variant, kept tiny so the site shell does not bundle the resume content. */
export const resumeVariantOptions = {
  fullstack: {
    id: 'fullstack',
    label: 'Full-Stack Software Developer',
    filename: 'Shervin-Babaei-Full-Stack-Developer.pdf',
    href: '/Shervin-Babaei-Full-Stack-Developer.pdf',
  },
  backend: {
    id: 'backend',
    label: 'Backend Software Developer',
    filename: 'Shervin-Babaei-Backend-Developer.pdf',
    href: '/Shervin-Babaei-Backend-Developer.pdf',
  },
  frontend: {
    id: 'frontend',
    label: 'Frontend Software Developer',
    filename: 'Shervin-Babaei-Frontend-Developer.pdf',
    href: '/Shervin-Babaei-Frontend-Developer.pdf',
  },
} as const

export type ResumeVariantId = keyof typeof resumeVariantOptions
