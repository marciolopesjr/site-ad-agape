import defaultTheme from 'tailwindcss/defaultTheme'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Adiciona 'Poppins' como a fonte sans-serif principal
        'sans': ['Poppins', ...defaultTheme.fontFamily.sans],
      },
      colors: {
        // Criamos cores personalizadas baseadas na identidade da igreja
        'agape-amber': {
          '500': '#c2995e', // Tom principal dourado
          '600': '#b58a4f', // Um tom mais escuro para hovers
        },
        'agape-dark': '#35495E', // Um azul escuro/cinza do logo do Vue, para contraste
      }
    },
  },
  plugins: [],
}