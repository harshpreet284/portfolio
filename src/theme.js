/**
 * Design System — Developer Portfolio Color Palette
 *
 * Primary:   #3B82F6  (blue-500)
 * Secondary: #6366F1  (indigo-500)
 * Accent:    #06B6D4  (cyan-500)
 * BG Dark:   #0F172A  (slate-950)
 * Surface:   #1E293B  (slate-800)
 * Text:      #F8FAFC  (slate-50)
 */

export const palette = {
  primary: '#3B82F6',
  secondary: '#6366F1',
  accent: '#06B6D4',
  bgDark: '#0F172A',
  surfaceDark: '#1E293B',
  textLight: '#F8FAFC',
};

/**
 * Section background pattern (alternating for visual depth):
 *   A sections (Hero, Skills, GitHub, Certifications, Footer): bg-[#0F172A]
 *   B sections (About, Projects, Education, Contact):           bg-[#1E293B]
 *
 * Cards on A sections → bg-[#1E293B]
 * Cards on B sections → bg-slate-900 (≈ #0F172A for contrast inversion)
 *
 * Light mode:
 *   A sections → bg-slate-50
 *   B sections → bg-white
 *   Cards      → bg-white / bg-slate-50
 */
