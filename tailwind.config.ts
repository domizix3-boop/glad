import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        osso: '#F8F5EF', // fundo da página (branco-osso)
        linho: '#EDE6DB', // superfícies e parede do armário
        areia: '#DDD1BF',
        bege: '#C6B49B',
        cafe: '#2D2722', // texto
        terra: '#685D52', // texto secundário
        salvia: { DEFAULT: '#A9B39D', clara: '#DDE2D5', escura: '#4D5A45' }, // destaque
      },
      fontFamily: {
        titulo: ['Trirong', 'Georgia', 'serif'],
        corpo: ['"Albert Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { pagina: '84rem' },
      transitionTimingFunction: { saida: 'cubic-bezier(0.23, 1, 0.32, 1)', troca: 'cubic-bezier(0.77, 0, 0.175, 1)' },
    },
  },
  plugins: [],
} satisfies Config;
