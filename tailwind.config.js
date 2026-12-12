
/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index-garage4-updated.html",
        "./*.html"
    ],
    theme: {
        extend: {
            colors: {
                garage: {
                    red: "#E32420",
                    dark: "#2A2A2A",
                    black: "#101010",
                    light: "#F3F4F6",
                },
            },
        },
    },
    plugins: [],
};
