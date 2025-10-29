import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(240, 10%, 4%)',
        surface: 'hsl(240, 10%, 8%)',
        primary: 'hsl(43, 96%, 50%)',
        accent: 'hsl(43, 96%, 60%)',
        success: 'hsl(120, 70%, 45%)',
        error: 'hsl(0, 70%, 55%)',
        'text-light': 'hsl(240, 5%, 90%)',
        'text-dark': 'hsl(240, 5%, 50%)',
      },
      borderRadius: {
        sm: '6px',
        md: '10px',
        lg: '16px',
      },
      boxShadow: {
        sm: '0 1px 3px rgba(0, 0, 0, 0.1)',
        md: '0 4px 6px rgba(0, 0, 0, 0.1)',
        card: '0 8px 24px hsla(43, 96%, 50%, 0.12)',
      },
      spacing: {
        xs: '4px',
        sm: '8px',
        md: '12px',
        lg: '20px',
        xl: '32px',
        '2xl': '48px',
      },
    },
  },
  plugins: [],
};

export default config;
