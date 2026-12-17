export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        burg: { DEFAULT: '#5D0E1D', dark: '#440915', deep: '#2B050D', soft: '#7A192B' },
        beige: { light: '#F4EAE0', warm: '#E8D5C4', card: '#F7EFE7' },
        cream: '#FBF5EF',
        ink: '#2C1A1D',
        muted: '#7E6A63',
        line: '#EADCD0',
        ok: '#2E7D54',
        sale: '#B83A3A'
      },
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
        serif: ['Playfair Display', 'serif']
      },
      boxShadow: {
        soft: '0 6px 24px -8px rgba(44, 26, 29, 0.08)',
        card: '0 10px 30px -12px rgba(93, 14, 29, 0.14)'
      }
    }
  }
};
