// Shared Tailwind CDN configuration for POCO LOCO
tailwind.config = {
  theme: {
    extend: {
      colors: {
        alabaster: '#F6F2EB',
        bone: '#EDE6DA',
        sand: '#E2D8C7',
        borderwarm: '#D5C9B6',
        ink: '#141311',
        espresso: '#2A241E',
        muted: '#665E54',
        terracotta: '#C84B31',
        'terracotta-dark': '#A83B24',
        olive: '#4A5440',
        sienna: '#9C4A2F',
      },
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        editorial: '0.18em',
      },
      boxShadow: {
        soft: '0 10px 30px -12px rgba(20, 19, 17, 0.12)',
        lift: '0 18px 40px -16px rgba(20, 19, 17, 0.18)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        'fade-in-up': 'fadeInUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both',
      },
    },
  },
};
