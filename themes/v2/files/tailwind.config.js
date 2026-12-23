const colors = require('tailwindcss/colors');

/**
 * Hiyoka Panel v2 theme (blocky, Minecraft inspired).
 *
 * The upstream panel is a dark theme that uses "neutral"/"gray" for text, surfaces and borders
 * alike. Here each of those roles gets its own scale: dark ink text on light grey inventory
 * panels with black outlines. The page behind the panels is dark dirt, so text that sits
 * directly on it uses white instead.
 */
const ink = '#262626';
const panel = '#C6C6C6';

const grass = {
    50: '#F1FFE9',
    100: '#D9F7C6',
    200: '#B4E896',
    300: '#8BD564',
    400: '#5FB238',
    500: '#3D7F23',
    600: '#3D7F23',
    700: '#2F651A',
    800: '#234D13',
    900: '#18370D',
};

const lapis = {
    50: '#FFFFFF',
    100: '#DDE3FA',
    200: '#B9C4F0',
    300: '#8E9DE0',
    400: '#6577C9',
    500: '#445BAB',
    600: '#445BAB',
    700: '#33478F',
    800: '#263670',
    900: '#1B2752',
};

// Mid-range fallback for anything that reads the raw palette.
const gray = {
    50: '#FFFFFF',
    100: '#E8E8E8',
    200: '#D6D6D6',
    300: panel,
    400: '#A0A0A0',
    500: '#767676',
    600: '#555555',
    700: '#404040',
    800: '#2E2E2E',
    900: ink,
};

const surface = {
    50: panel,
    100: panel,
    200: '#BDBDBD',
    300: '#B8B8B8',
    400: '#B2B2B2',
    500: '#B2B2B2',
    600: panel,
    700: '#B8B8B8',
    800: '#B2B2B2',
    900: '#B2B2B2',
};

const text = {
    50: ink,
    100: ink,
    200: ink,
    300: '#333333',
    400: '#3C3C3C',
    500: '#404040',
    600: '#404040',
    700: ink,
    800: ink,
    900: ink,
};

const outline = Object.fromEntries(Object.keys(gray).map((key) => [key, '#000000']));

const bevel = 'inset 2px 2px 0 rgba(255, 255, 255, 0.45), inset -2px -2px 0 rgba(0, 0, 0, 0.35)';
const raised = 'inset 3px 3px 0 rgba(255, 255, 255, 0.8), inset -3px -3px 0 rgba(0, 0, 0, 0.42)';

module.exports = {
    content: ['./resources/scripts/**/*.{js,ts,tsx}'],
    theme: {
        extend: {
            fontFamily: {
                sans: ['"Monocraft"', 'ui-monospace', 'monospace'],
                header: ['"Monocraft"', 'ui-monospace', 'monospace'],
            },
            colors: {
                ink,
                panel,
                slot: '#8B8B8B',
                gold: '#F3C63F',
                black: '#000000',
                // "primary" and "neutral" are deprecated, prefer the use of "blue" and "gray"
                // in new code.
                primary: grass,
                blue: lapis,
                gray,
                neutral: gray,
                cyan: { ...colors.cyan, 400: lapis[500], 500: lapis[500], 600: lapis[500], 700: lapis[500], 800: lapis[800] },
                red: { ...colors.red, 50: '#FFFFFF', 400: '#C03A2D', 500: '#AE2E24', 600: '#AE2E24', 700: '#8A2018' },
                green: { ...colors.green, 50: '#FFFFFF', 400: grass[500], 500: grass[500], 600: grass[500], 700: grass[700] },
                yellow: { ...colors.yellow, 400: '#F3C63F', 500: '#F3C63F', 600: '#E0AE26', 700: '#B98709' },
            },
            backgroundColor: { white: panel, gray: surface, neutral: surface },
            textColor: {
                gray: text,
                neutral: text,
                blue: { 500: '#243A8C', 600: '#243A8C' },
                primary: { 500: '#24530F' },
                yellow: { 50: ink, 100: ink, 400: '#6B4700', 500: '#6B4700' },
                cyan: { 100: '#FFFFFF', 200: '#243A8C', 400: '#243A8C' },
                red: { 100: '#FFFFFF', 200: '#8E1A10', 400: '#8E1A10', 500: '#8E1A10', 600: '#8E1A10', 700: '#8E1A10' },
                green: { 100: '#FFFFFF', 500: '#24530F', 600: '#24530F' },
            },
            borderColor: { DEFAULT: '#000000', default: '#000000', ink: '#000000', gray: outline, neutral: outline },
            borderWidth: { DEFAULT: '2px' },
            // Everything is made of blocks.
            borderRadius: { sm: '0', DEFAULT: '0', md: '0', lg: '0', xl: '0', '2xl': '0', '3xl': '0', full: '0' },
            boxShadow: {
                sm: 'inset 1px 1px 0 rgba(255, 255, 255, 0.5), inset -1px -1px 0 rgba(0, 0, 0, 0.35)',
                DEFAULT: bevel,
                md: raised,
                lg: raised,
                xl: `${raised}, 0 8px 0 rgba(0, 0, 0, 0.35)`,
                inner: 'inset 2px 2px 0 rgba(0, 0, 0, 0.5), inset -2px -2px 0 rgba(255, 255, 255, 0.6)',
            },
            // The pixel font is wide, so the scale runs a little smaller than the default one.
            fontSize: {
                '2xs': ['0.625rem', '1rem'],
                xs: ['0.6875rem', '1rem'],
                sm: ['0.8125rem', '1.25rem'],
                base: ['0.875rem', '1.4rem'],
                lg: ['1rem', '1.5rem'],
                xl: ['1.125rem', '1.6rem'],
                '2xl': ['1.3125rem', '1.8rem'],
                '3xl': ['1.625rem', '2.1rem'],
                '4xl': ['2rem', '2.5rem'],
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
