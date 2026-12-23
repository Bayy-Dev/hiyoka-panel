const colors = require('tailwindcss/colors');

/**
 * Hiyoka Panel theme.
 *
 * The upstream panel is a dark theme that uses "neutral"/"gray" for text, surfaces and borders
 * alike. Here each of those roles gets its own scale, so every existing component ends up with
 * dark ink text on light surfaces with dark outlines.
 */
const ink = '#0B1437';
const blue = {
    50: '#FFFFFF',
    100: '#E3ECFF',
    200: '#C2D5FF',
    300: '#8FB2FF',
    400: '#5A8BFF',
    500: '#2A62F5',
    600: '#2A62F5',
    700: '#1D4AC9',
    800: '#17399C',
    900: '#122B73',
};

// Mid-range fallback for anything that reads the raw palette.
const gray = {
    50: '#FFFFFF',
    100: '#F2F7FF',
    200: '#E1ECFF',
    300: '#C9DCFB',
    400: '#8E9BC0',
    500: '#5A6794',
    600: '#3F4C7A',
    700: '#25315F',
    800: '#141F4A',
    900: ink,
};

const surface = {
    50: '#FFFFFF',
    100: '#F2F7FF',
    200: '#E1ECFF',
    300: '#D3E3FF',
    400: '#C3D5F7',
    500: '#DCE9FF',
    600: '#FFFFFF',
    700: '#FFFFFF',
    800: '#E4EEFF',
    900: '#FFE680',
};

const text = {
    50: ink,
    100: ink,
    200: '#1A2553',
    300: '#2E3A69',
    400: '#465382',
    500: '#4F5C8B',
    600: '#4F5C8B',
    700: ink,
    800: ink,
    900: ink,
};

const outline = Object.fromEntries(Object.keys(gray).map((key) => [key, ink]));

module.exports = {
    content: ['./resources/scripts/**/*.{js,ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Rubik"', 'system-ui', 'sans-serif'],
                header: ['"Rubik"', 'system-ui', 'sans-serif'],
            },
            colors: {
                ink,
                sun: '#FFD43B',
                sky: '#CFE3FF',
                black: ink,
                // "primary" and "neutral" are deprecated, prefer the use of "blue" and "gray"
                // in new code.
                primary: blue,
                blue,
                gray,
                neutral: gray,
                cyan: { ...colors.cyan, 400: '#2A62F5', 500: '#2A62F5', 600: '#2A62F5', 700: '#2A62F5', 800: '#17399C' },
                red: { ...colors.red, 50: '#FFFFFF', 400: '#D42340', 500: '#DF2E4A', 600: '#DF2E4A', 700: '#B81C36' },
                green: { ...colors.green, 50: '#FFFFFF', 400: '#12813F', 500: '#12813F', 600: '#12813F', 700: '#0D6631' },
                yellow: { ...colors.yellow, 400: '#FFD43B', 500: '#FFC629', 600: '#FFC629', 700: '#E0A100' },
            },
            backgroundColor: { gray: surface, neutral: surface },
            textColor: {
                gray: text,
                neutral: text,
                yellow: { 50: ink, 100: ink, 400: '#8A5A00', 500: '#8A5A00' },
                cyan: { 100: '#FFFFFF', 200: '#1D4AC9', 400: '#1D4AC9' },
                red: { 100: '#FFFFFF', 200: '#B81C36' },
                green: { 100: '#FFFFFF' },
            },
            borderColor: { DEFAULT: ink, default: ink, gray: outline, neutral: outline },
            borderWidth: { DEFAULT: '2px' },
            borderRadius: {
                sm: '7px',
                DEFAULT: '14px',
                md: '14px',
                lg: '20px',
                xl: '24px',
            },
            boxShadow: {
                sm: `2px 2px 0 ${ink}`,
                DEFAULT: `3px 3px 0 ${ink}`,
                md: `4px 4px 0 ${ink}`,
                lg: `5px 5px 0 ${ink}`,
                xl: `8px 8px 0 ${ink}`,
                inner: 'none',
            },
            fontSize: {
                '2xs': '0.625rem',
            },
            transitionDuration: {
                250: '250ms',
            },
        },
    },
    plugins: [
        require('@tailwindcss/line-clamp'),
        require('@tailwindcss/forms')({
            strategy: 'class',
        }),
    ],
};
