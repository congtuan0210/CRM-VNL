/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F9F5EE", // Vàng kem nhạt
        primary: {
          DEFAULT: "#C89A3D", // Vàng Gold ấm
          hover: "#B68A35",
          light: "rgba(200, 154, 61, 0.12)",
        },
        text: {
          primary: "#3F3A33", // Nâu đậm
          secondary: "#8B8375", // Nâu xám nhạt
        },
        border: {
          light: "#E3D7C8",
        },
        warning: "#D96C3F", // Cam đất
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
