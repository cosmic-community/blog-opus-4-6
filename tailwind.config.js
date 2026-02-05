/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f6f7f9',
          100: '#eceef2',
          200: '#d5d9e2',
          300: '#b0b8c9',
          400: '#8592ab',
          500: '#667591',
          600: '#515e78',
          700: '#434d62',
          800: '#3a4253',
          900: '#343a47',
          950: '#22262f',
        },
        accent: {
          50: '#fdf8f0',
          100: '#faecd8',
          200: '#f4d6b0',
          300: '#edba7e',
          400: '#e59a4f',
          500: '#df802f',
          600: '#d06824',
          700: '#ad5020',
          800: '#8b4121',
          900: '#71371e',
          950: '#3d1b0e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: 'none',
            color: '#343a47',
            h1: {
              color: '#22262f',
              fontWeight: '700',
            },
            h2: {
              color: '#22262f',
              fontWeight: '600',
            },
            h3: {
              color: '#343a47',
              fontWeight: '600',
            },
            a: {
              color: '#d06824',
              textDecoration: 'underline',
              '&:hover': {
                color: '#ad5020',
              },
            },
            strong: {
              color: '#22262f',
            },
          },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}