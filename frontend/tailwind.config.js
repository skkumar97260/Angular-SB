/** @type {import('tailwindcss').Config} */
export default {
  content: [ "./src/**/*.{html,ts}" ],
  theme: {
    extend: {},
    screens: {
      sm: '640px',  // Define the minimum width for `sm`
      md: '768px',
      lg: '1024px',
      xl: '1280px',
    },

  },
  plugins: [],
};
