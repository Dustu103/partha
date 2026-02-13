
/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
                heading: ['"Raleway"', '"Poppins"', 'sans-serif'],
                body: ['"Open Sans"', 'sans-serif'],
            },
            colors: {
                primary: '#34b7a7',
                'primary-dark': '#2a9d8f',
            }
        },
    },
    plugins: [],
}
