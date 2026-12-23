import { css } from 'styled-components/macro';

/**
 * Textured block surfaces. The images live in public/hiyoka and are drawn for this
 * theme, each one comes with a matching solid colour for when it has not loaded yet.
 */
const textured = (name: string, color: string) => css`
    background-color: ${color};
    background-image: url('/hiyoka/${name}.png');
`;

const lightText = css`
    color: #ffffff;
    text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.55);
`;

export const stone = css`
    ${textured('stone', '#707070')};
    ${lightText};
`;

export const grass = css`
    ${textured('grass', '#3d7f23')};
    ${lightText};
`;

export const redstone = css`
    ${textured('redstone', '#ae2e24')};
    ${lightText};
`;

export const lapis = css`
    ${textured('lapis', '#445bab')};
    ${lightText};
`;

export const planks = css`
    ${textured('planks', '#b8945f')};
    color: #262626;
    text-shadow: 1px 1px 0 rgba(255, 255, 255, 0.35);
`;

// Text that sits straight on the dirt background instead of on a panel.
export const onDirt = css`
    color: #ffffff;
    text-shadow: 2px 2px 0 #000000;
`;

export const pressed = 'inset 3px 3px 0 rgba(0, 0, 0, 0.4), inset -2px -2px 0 rgba(255, 255, 255, 0.25)';
