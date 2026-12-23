import styled, { css } from 'styled-components/macro';
import tw from 'twin.macro';

export interface Props {
    isLight?: boolean;
    hasError?: boolean;
}

const light = css<Props>`
    ${tw`text-white`};
    background-color: #000000;
`;

const checkboxStyle = css<Props>`
    ${tw`cursor-pointer appearance-none inline-block align-middle select-none flex-shrink-0 w-5 h-5 border shadow-inner`};
    background-color: #1c1c1c;
    color-adjust: exact;
    background-origin: border-box;
    transition: all 75ms linear, box-shadow 25ms linear;

    &:checked {
        ${tw`bg-no-repeat bg-center`};
        background-image: url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='%2380ff20' shape-rendering='crispEdges' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M2 7h2v2h2v2h2V9h2V7h2V5h2V3h-2v2h-2v2H8v2H6V7H4V5H2z'/%3e%3c/svg%3e");
        background-size: 100% 100%;
    }

    &:focus {
        ${tw`outline-none`};
        border-color: #ffffff;
    }
`;

const inputStyle = css<Props>`
    // Reset to normal styling.
    resize: none;
    ${tw`appearance-none outline-none w-full min-w-0`};
    ${tw`p-3 border-2 text-sm`};
    ${tw`text-white shadow-none focus:ring-0`};
    background-color: #000000;
    border-color: #7a7a7a;

    &::placeholder {
        color: #a8a8a8;
        opacity: 1;
    }

    & + .input-help {
        ${tw`mt-1 text-xs`};
        ${(props) => (props.hasError ? tw`text-red-200` : tw`text-neutral-200`)};
    }

    &:required,
    &:invalid {
        ${tw`shadow-none`};
    }

    &:not(:disabled):not(:read-only):focus {
        ${tw`ring-0`};
        border-color: #ffffff;
        ${(props) => props.hasError && 'border-color: #ff6b5c;'};
    }

    &:disabled {
        ${tw`opacity-60 cursor-not-allowed`};
    }

    ${(props) => props.isLight && light};
    ${(props) => props.hasError && 'color: #ff9d92; border-color: #ff5544;'};
`;

const Input = styled.input<Props>`
    &:not([type='checkbox']):not([type='radio']) {
        ${inputStyle};
    }

    &[type='checkbox'],
    &[type='radio'] {
        ${checkboxStyle};
    }
`;
const Textarea = styled.textarea<Props>`
    ${inputStyle}
`;

export { Textarea };
export default Input;
