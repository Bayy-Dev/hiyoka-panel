import tw from 'twin.macro';
import { createGlobalStyle } from 'styled-components/macro';
// @ts-expect-error untyped font file
import font from '@fontsource-variable/rubik/files/rubik-latin-wght-normal.woff2';

export default createGlobalStyle`
    @font-face {
        font-family: 'Rubik';
        font-style: normal;
        font-display: swap;
        font-weight: 300 900;
        src: url(${font}) format('woff2-variations');
        unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }

    body {
        ${tw`font-sans text-neutral-200`};
        background-color: #cfe3ff;
        background-image: radial-gradient(rgba(42, 98, 245, 0.2) 1.5px, transparent 1.6px);
        background-size: 20px 20px;
        min-height: 100vh;
    }

    h1, h2, h3, h4, h5, h6 {
        ${tw`font-bold tracking-normal font-header text-ink`};
    }

    p {
        ${tw`text-neutral-200 leading-snug font-sans`};
    }

    form {
        ${tw`m-0`};
    }

    textarea, select, input, button, button:focus, button:focus-visible {
        ${tw`outline-none`};
    }

    a:focus-visible, button:focus-visible {
        outline: 3px solid #2a62f5 !important;
        outline-offset: 3px;
    }

    ::selection {
        background: #ffd43b;
        color: #0b1437;
    }

    input[type=number]::-webkit-outer-spin-button,
    input[type=number]::-webkit-inner-spin-button {
        -webkit-appearance: none !important;
        margin: 0;
    }

    input[type=number] {
        -moz-appearance: textfield !important;
    }

    ::-webkit-scrollbar {
        background: transparent;
        width: 14px;
        height: 14px;
    }

    ::-webkit-scrollbar-thumb {
        background: #2a62f5;
        background-clip: padding-box;
        border: 4px solid transparent;
        border-radius: 14px;
    }

    ::-webkit-scrollbar-corner {
        background: transparent;
    }

    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            transition-duration: 0.01ms !important;
        }
    }
`;
