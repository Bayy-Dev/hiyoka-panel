import styled from 'styled-components/macro';
import tw from 'twin.macro';

const SubNavigation = styled.div`
    ${tw`w-full overflow-x-auto pt-4`};
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    & > div {
        ${tw`flex items-center text-sm mx-auto px-4 pb-2 gap-2`};
        max-width: 1232px;

        @media (min-width: 640px) {
            flex-wrap: wrap;
        }

        & > a,
        & > div {
            ${tw`inline-block py-2 px-4 bg-white text-ink border rounded-full font-semibold no-underline whitespace-nowrap transition-all duration-100`};

            &:hover {
                ${tw`bg-yellow-400 shadow-sm`};
            }

            &:active,
            &.active {
                ${tw`bg-blue-500 text-white shadow`};
            }
        }
    }
`;

export default SubNavigation;
