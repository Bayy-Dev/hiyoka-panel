import styled from 'styled-components/macro';
import tw from 'twin.macro';

export default styled.div<{ $hoverable?: boolean }>`
    ${tw`flex rounded-lg no-underline text-neutral-200 items-center bg-white p-4 border shadow transition-all duration-100 overflow-hidden`};

    &:hover {
        ${(props) => props.$hoverable !== false && tw`shadow-lg`};
        ${(props) => props.$hoverable !== false && 'transform: translate(-2px, -2px);'};
    }

    & .icon {
        ${tw`rounded border w-12 h-12 flex-shrink-0 flex items-center justify-center bg-yellow-400 text-ink p-3`};
    }
`;
