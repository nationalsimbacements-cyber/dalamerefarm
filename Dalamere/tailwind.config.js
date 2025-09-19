/** @type {import('tailwindcss').Config} */
export default {
	content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
	theme: {
		extend: {
			colors: {
				"farm-green": {
					light: "#6dbd92",
					DEFAULT: "#4d9c7a",
					dark: "#3a7a5e",
				},
				"farm-brown": {
					light: "#a67c52",
					DEFAULT: "#8c6239",
					dark: "#6b4c2c",
				},
				"farm-beige": "#f5f1e8",
			},
			fontFamily: {
				sans: ["Manrope", "sans-serif"],
				display: ["Manrope", "sans-serif"],
			},
		},
	},
	plugins: [],
}
