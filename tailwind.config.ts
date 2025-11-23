import daisyui from 'daisyui';
import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        'yieldz-0': '#d9d0ea',
        'yieldz-100': '#bdace0',
        'yieldz-200': '#aa8ee2',
        'yieldz-300': '#966de8',
        'yieldz-400': '#7c45eb',
        'yieldz-500': '#5d23d1',
        'yieldz-600': '#5116c9',
        'yieldz-700': '#4412a8',
        'yieldz-800': '#370e8a',
        'yieldz-900': '#300c77',

        'yieldz-contrast-500': '#ecc48c',

        'yieldz-light-500': '#eaeaf1',

        'yieldz-dark-300': '#574f75',
        'yieldz-dark-400': '#3f3c55',
        'yieldz-dark-500': '#34343c',
        'yieldz-dark-600': '#323242',
      },
      fontFamily: {
        default: 'var(--font-ubuntu)',
        mono: 'var(--font-ubuntu-mono)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    darkTheme: 'dark',
  },
} satisfies Config;
