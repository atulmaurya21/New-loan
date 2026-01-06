/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'poppins': ['var(--font-poppins)', 'sans-serif'],
        'open-sans': ['var(--font-open-sans)', 'sans-serif'],
        'sans': ['var(--font-poppins)', 'sans-serif'], // Default to Poppins
      },
      colors: {
        // MiFin Design System Colors
        'mifin-primary': '#2F4CDD',
        'mifin-primary-light': '#175cff',
        'mifin-heading-primary': '#435179',
        'mifin-heading-secondary': '#3E4954',
        'mifin-content': '#3E4954',
        'mifin-tab-active-bg': '#F3F5FF',
        'mifin-tab-border': '#E5EAF2',
        'mifin-input-border': '#D6D6D6',
        // Keep existing colors for compatibility
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: '#2F4CDD',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      fontSize: {
        // MiFin Typography System
        'mifin-h1': ['30px', { lineHeight: '1.2', fontWeight: '600' }],
        'mifin-h2': ['20px', { lineHeight: '1.2', fontWeight: '600' }],
        'mifin-content': ['14px', { lineHeight: '24px', fontWeight: '400' }],
        'mifin-button': ['16px', { lineHeight: '24px', fontWeight: '500' }],
        'mifin-form-button': ['15px', { lineHeight: '26px', fontWeight: '500' }],
        'mifin-tab': ['15px', { lineHeight: '1.2', fontWeight: '500' }],
        'mifin-input': ['15px', { lineHeight: '24px', fontWeight: '400' }],
        'mifin-label': ['14px', { lineHeight: '24px', fontWeight: '400' }],
      },
      borderRadius: {
        'mifin': '8px',
      },
      spacing: {
        'mifin-button-x': '20px',
        'mifin-button-y': '12px',
        'mifin-input-x': '16px',
        'mifin-input-y': '8px',
      },
    },
  },
  plugins: [],
}
