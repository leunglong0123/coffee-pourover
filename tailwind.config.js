module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx}',
    './src/components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: 'oklch(97% 0.03 66.442)',
          100: 'oklch(93% 0.04 66.442)',
          200: 'oklch(89% 0.06 66.442)',
          300: 'oklch(83% 0.08 66.442)',
          400: 'oklch(76% 0.1 66.442)',
          500: 'oklch(70% 0.12 66.442)',
          600: 'oklch(62% 0.13 66.442)',
          700: 'oklch(55.4% 0.135 66.442)',
          800: 'oklch(48% 0.13 66.442)',
          900: 'oklch(40% 0.12 66.442)',
        },
        yellow: {
          50: 'oklch(97% 0.03 66.442)',
          100: 'oklch(93% 0.04 66.442)',
          200: 'oklch(89% 0.06 66.442)',
          300: 'oklch(83% 0.08 66.442)',
          400: 'oklch(76% 0.1 66.442)',
          500: 'oklch(70% 0.12 66.442)',
          600: 'oklch(62% 0.13 66.442)',
          700: 'oklch(55.4% 0.135 66.442)',
          800: 'oklch(48% 0.13 66.442)',
          900: 'oklch(40% 0.12 66.442)',
        }
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}; 