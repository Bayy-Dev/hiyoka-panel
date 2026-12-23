import React, { forwardRef, useState } from 'react';
import { Form } from 'formik';
import styled, { keyframes } from 'styled-components/macro';
import { breakpoint } from '@/theme';
import FlashMessageRender from '@/components/FlashMessageRender';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import tw from 'twin.macro';
import { onDirt, planks } from '@/assets/css/blocks';

type Props = React.DetailedHTMLProps<React.FormHTMLAttributes<HTMLFormElement>, HTMLFormElement> & {
    title?: string;
};

const Container = styled.div`
    ${tw`w-full mx-auto px-4 pb-10`};
    max-width: 440px;

    ${breakpoint('md')`
        max-width: 860px;
    `};
`;

const World = styled.div`
    ${tw`fixed inset-0`};
    z-index: -1;
    background: #6fa8f5 url('/hiyoka/world.png') center bottom / cover;
    image-rendering: pixelated;
`;

// Chunky stone lettering, like the title of a game's start screen.
const Wordmark = styled.h1`
    ${tw`font-extrabold text-center leading-none`};
    font-size: clamp(2rem, 9vw, 4.25rem);
    color: #d2d2d2;
    text-shadow: -3px -3px 0 #000, 3px -3px 0 #000, -3px 3px 0 #000, 3px 3px 0 #000, 0 -3px 0 #000, -3px 0 0 #000,
        3px 0 0 #000, 0 3px 0 #6b6b6b, 0 6px 0 #5a5a5a, -3px 6px 0 #000, 3px 6px 0 #000, 0 9px 0 #000, -3px 9px 0 #000,
        3px 9px 0 #000;
`;

const bounce = keyframes`
    from { transform: rotate(-8deg) scale(1); }
    to { transform: rotate(-8deg) scale(1.06); }
`;

const Splash = styled.p`
    ${tw`absolute right-0 font-bold whitespace-nowrap text-sm md:text-lg`};
    top: 100%;
    color: #ffff55;
    text-shadow: 2px 2px 0 #3f3f15;
    animation: ${bounce} 0.5s ease-in-out infinite alternate;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        transform: rotate(-8deg);
    }
`;

const splashes = [
    '100% blocky!',
    'Now with grass!',
    'Watch out for lava!',
    'Keep your servers fed!',
    'Punch a tree first!',
];

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);
    const [splash] = useState(() => splashes[Math.floor(Math.random() * splashes.length)]);

    return (
        <Container>
            <World />
            <div css={tw`relative mx-auto mb-14 md:mb-16`} style={{ maxWidth: 720 }}>
                <Wordmark>{name}</Wordmark>
                <Splash aria-hidden>{splash}</Splash>
            </div>
            <FlashMessageRender css={tw`mb-5`} />
            <Form {...props} ref={ref}>
                <div css={tw`md:flex w-full bg-white border shadow-xl p-4 gap-6`}>
                    <div css={tw`select-none flex items-center justify-center md:w-1/2 mb-5 md:mb-0`}>
                        <div css={[planks, tw`border shadow p-3 md:p-4`]}>
                            <img
                                src={'/hiyoka/logo.webp'}
                                alt={name}
                                css={tw`block w-36 md:w-full h-auto border shadow-inner`}
                            />
                        </div>
                    </div>
                    <div css={tw`flex-1 p-1 md:p-4 self-center`}>
                        {title && <h2 css={tw`text-2xl font-extrabold mb-6`}>{title}</h2>}
                        {props.children}
                    </div>
                </div>
            </Form>
            <p css={[tw`text-center text-xs font-medium mt-8`, onDirt]}>
                Powered by{' '}
                <a
                    rel={'noopener nofollow noreferrer'}
                    href={'https://pterodactyl.io'}
                    target={'_blank'}
                    css={[tw`underline hover:text-white`, { color: 'inherit' }]}
                >
                    Pterodactyl&reg;
                </a>
            </p>
        </Container>
    );
});
