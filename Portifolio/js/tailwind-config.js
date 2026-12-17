/**
 * Tailwind CSS Play CDN runtime configuration.
 * Loaded synchronously right after the Tailwind CDN script in index.html.
 */
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          bg: '#09090b',
          surface: '#121217',
          elevated: '#18181f',
          border: '#27272a',
        },
        accent: {
          violet: '#7c3aed',
          indigo: '#6366f1',
        },
      },
    },
  },
};
