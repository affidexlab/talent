import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        navy: '#08223D',
        navyDeep: '#051629',
      },
    },
  },
  plugins: [],
};

export default config;
