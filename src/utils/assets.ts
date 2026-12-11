import { profile } from '../data/portfolio'

/** Resolves a path inside `public/` against Vite's configured `BASE_URL`. */
export const asset = (path: string): string => `${import.meta.env.BASE_URL}${path}`

export const resumeUrl = asset(profile.resume)

