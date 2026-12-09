const env = import.meta.env
export type SocialKey = 'instagram' | 'linkedin' | 'x' | 'fiverr' | 'github'
// Empty url => icon is shown but is NOT a link. Set in .env or edit here.
export const socialLinks: { key: SocialKey; label: string; glyph: string; url: string }[] = [
  { key: 'instagram', label: 'Instagram', glyph: 'IG', url: env.VITE_INSTAGRAM_URL ?? '' },
  { key: 'linkedin', label: 'LinkedIn', glyph: 'in', url: env.VITE_LINKEDIN_URL ?? '' },
  { key: 'x', label: 'X', glyph: '𝕏', url: env.VITE_X_URL ?? '' },
  { key: 'fiverr', label: 'Fiverr', glyph: 'fi', url: env.VITE_FIVERR_URL ?? '' },
  { key: 'github', label: 'GitHub', glyph: 'GH', url: env.VITE_GITHUB_URL ?? '' },
]
