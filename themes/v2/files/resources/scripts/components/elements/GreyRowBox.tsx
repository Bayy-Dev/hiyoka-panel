import styled from 'styled-components/macro';
import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded-lg no-underline text-neutral-200 items-center bg-white p-4 border shadow-md overflow-hidden`};

    &:hover {
        ${(props) => props.$hoverable !== false && tw`border-white`};
    }

    & .icon {
        ${tw`rounded shadow-inner w-12 h-12 flex-shrink-0 flex items-center justify-center bg-slot text-white p-3`};
    }
`;
