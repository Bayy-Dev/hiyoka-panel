import tw from 'twin.macro';
import { createGlobalStyle } from 'styled-components/macro';

export default createGlobalStyle`
    @font-face {
        font-family: 'Monocraft';
        font-display: swap;
        font-weight: 100 500;
        src: url('/hiyoka/monocraft-400.woff2') format('woff2');
    }

    @font-face {
        font-family: 'Monocraft';
        font-display: swap;
        font-weight: 600 900;
        src: url('/hiyoka/monocraft-700.woff2') format('woff2');
    }

    body {
        ${tw`font-sans text-neutral-200`};
        background: #2a1e16 url('/hiyoka/dirt.png') !important;
        font-variant-ligatures: none;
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
        outline: 2px solid #ffffff !important;
        outline-offset: 0;
    }

    ::selection {
        background: #445bab;
        color: #ffffff;
        text-shadow: none;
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
        background: #000000;
        width: 14px;
        height: 14px;
    }

    ::-webkit-scrollbar-thumb {
        background: #8b8b8b;
        box-shadow: inset 2px 2px 0 #c6c6c6, inset -2px -2px 0 #555555;
    }

    ::-webkit-scrollbar-corner {
        background: #000000;
    }

    .hiyoka-grass {
        background: #533b29 url('/hiyoka/grass-bar.png') repeat-x;
    }

    .hiyoka-grass #logo a {
        text-shadow: 3px 3px 0 #000000;
    }

    .hiyoka-on-dirt,
    .hiyoka-on-dirt * {
        color: #ffffff !important;
        text-shadow: 2px 2px 0 #000000;
    }

    .hiyoka-screen {
        background: #161616;
        box-shadow: inset 2px 2px 0 #000000, inset -2px -2px 0 rgba(255, 255, 255, 0.35);
    }

    .hiyoka-tooltip {
        background: #16081f;
        border: 2px solid #4b1f9c;
        box-shadow: 0 -2px 0 #16081f, 0 2px 0 #16081f, -2px 0 0 #16081f, 2px 0 0 #16081f;
        text-shadow: 2px 2px 0 #3f3f3f;
    }

    @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
            transition-duration: 0.01ms !important;
        }
    }
`;
