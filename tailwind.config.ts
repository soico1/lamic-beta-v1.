import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#0056B3", // Corporate Blue
                secondary: "#F8F9FA", // Light Gray Background
                "text-main": "#1D2534", // Dark Blue/Black
                accent: "#25D366", // WhatsApp Green
                white: "#FFFFFF",
            },
            fontFamily: {
                sans: ["var(--font-inter)", "sans-serif"], // Fallback to Inter
            },
        },
    },
    plugins: [],
};
export default config;
