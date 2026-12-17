// Configuração de tema, fontes e paleta usada pelo Tailwind CDN
tailwind.config = {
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
