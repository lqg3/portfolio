
/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1e40af',
          light: '#3b82f6',
          dark: '#1e293b',
        },
        secondary: {
          DEFAULT: '#f59e42',
          light: '#fbbf24',
          dark: '#b45309',
        },
        foreground: {
          DEFAULT: '#222222',
          light: '#444444',
          dark: '#111111',
        },
        background: {
          DEFAULT: '#ffffff',
          light: '#f4f4f5',
          dark: '#18181b',
        },
      },
    },
  },
  plugins: [],
};

export default config;
