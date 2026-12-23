import styled, { css } from 'styled-components/macro';
import tw from 'twin.macro';

interface Props {
    hideDropdownArrow?: boolean;
}

const Select = styled.select<Props>`
    ${tw`shadow-none block p-3 pr-8 rounded border w-full text-sm font-medium`};

    &,
    &:hover:not(:disabled),
    &:focus {
        ${tw`outline-none`};
    }

    -webkit-appearance: none;
    -moz-appearance: none;
    background-size: 1rem;
    background-repeat: no-repeat;
    background-position-x: calc(100% - 0.75rem);
    background-position-y: center;

    &::-ms-expand {
        display: none;
    }

    ${(props) =>
        !props.hideDropdownArrow &&
        css`
            ${tw`text-white shadow`};
            background-color: #707070;
            text-shadow: 2px 2px 0 rgba(0, 0, 0, 0.55);

            & > option,
            & > optgroup {
                background: #2e2e2e;
                text-shadow: none;
            }

            background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3e%3cpath fill='%23ffffff' shape-rendering='crispEdges' d='M2 6h4v3h3v3h2V9h3V6h4v3h-3v3h-3v3H8v-3H5V9H2z'/%3e%3c/svg%3e ");

            &:hover:not(:disabled),
            &:focus {
                ${tw`border-white`};
                background-color: #7c7c7c;
            }
        `};
`;

export default Select;
