import * as React from 'react';
import tw, { TwStyle } from 'twin.macro';
import styled, { css } from 'styled-components/macro';
import { grass, lapis, redstone } from '@/assets/css/blocks';

export type FlashMessageType = 'success' | 'info' | 'warning' | 'error';

interface Props {
    title?: string;
    children: string;
    type?: FlashMessageType;
}

const styling = (type?: FlashMessageType): TwStyle | string | ReturnType<typeof css> => {
    switch (type) {
        case 'error':
            return redstone;
        case 'info':
            return lapis;
        case 'success':
            return grass;
        case 'warning':
            return tw`bg-yellow-400 text-ink`;
        default:
            return '';
    }
};

const getBackground = (type?: FlashMessageType): TwStyle | string => {
    switch (type) {
        case 'error':
            return tw`bg-white text-red-600`;
        case 'info':
            return tw`bg-white text-blue-500`;
        case 'success':
            return tw`bg-white text-green-600`;
        case 'warning':
            return tw`bg-white text-ink`;
        default:
            return '';
    }
};

const Container = styled.div<{ $type?: FlashMessageType }>`
    ${tw`py-3 px-3 border shadow items-center leading-normal rounded flex w-full text-sm font-medium`};
    ${(props) => styling(props.$type)};
`;
Container.displayName = 'MessageBox.Container';

const MessageBox = ({ title, children, type }: Props) => (
    <Container css={tw`lg:inline-flex`} $type={type} role={'alert'}>
        {title && (
            <span
                className={'title'}
                css={[
                    tw`flex rounded-full border border-ink px-2 py-1 text-xs font-bold mr-3 leading-none`,
                    { textShadow: 'none' },
                    getBackground(type),
                ]}
            >
                {title}
            </span>
        )}
        <span css={tw`mr-2 text-left flex-auto`}>{children}</span>
    </Container>
);
MessageBox.displayName = 'MessageBox';

export default MessageBox;
