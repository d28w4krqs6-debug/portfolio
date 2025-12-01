// tailwind.config.js
module.exports = {
    theme: {
      extend: {
        keyframes: {
          slideRight: {
            '0%': { transform: 'translateX(-100%)' },
            '100%': { transform: 'translateX(100%)' },
          },
        },
        animation: {
          slideRight: 'slideRight 20s linear infinite',
        },
      },
    },
  };