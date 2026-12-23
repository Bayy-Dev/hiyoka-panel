import styled from 'styled-components/macro';
import tw from 'twin.macro';
import { grass, lapis, stone } from '@/assets/css/blocks';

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
            ${tw`inline-block py-2 px-4 border shadow font-semibold no-underline whitespace-nowrap`};
            ${stone};

            &:hover {
                ${lapis};
                ${tw`border-white`};
            }

            &:active,
            &.active {
                ${grass};
                ${tw`border-white`};
            }
        }
    }
`;

export default SubNavigation;
