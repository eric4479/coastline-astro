/***********************************************************
 * Tailwind Config (base) - extend design tokens later
 ***********************************************************/
module.exports = {
  content: [
    './src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Orbitron"','"Azonix"','system-ui','sans-serif'], // Orbitron loaded; Azonix placeholder if later self-hosted
        script: ['"Permanent Marker"','cursive'],
        sans: ['Inter','system-ui','-apple-system','Segoe UI','Roboto','Ubuntu','Cantarell','Noto Sans','sans-serif']
      },
      colors: {
        brand: {
          // Legacy placeholders (kept for backward compatibility / can deprecate later)
          primary: '#0d5c63',
          accent: '#f59e0b',
          dark: '#083b40',
          // New palette derived from SVG + site audit
          cream: '#FDF7EA', // light background / section alt
          teal: '#9BBFC4',  // mid teal (cards / subtle accents)
          tealMuted: '#9DBABD', // alternate desaturated teal
            sky: '#5AC1DA', // bright call-to-action / interactive
          grayBlue: '#A2B8B9', // neutral text on cream
          aqua: '#8BB2B8', // secondary buttons / hovers
          aquaMuted: '#92B9BF', // subtle borders / dividers
          ocean: '#7AB0BB', // headings alt
          deep: '#6BA6B3' // darker contrast band / footer
        }
      }
    }
  },
  plugins: [require('@tailwindcss/typography')]
};
