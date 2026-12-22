import React, { forwardRef } from 'react';
import { Form } from 'formik';
import styled from 'styled-components/macro';
import { breakpoint } from '@/theme';
import FlashMessageRender from '@/components/FlashMessageRender';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import tw from 'twin.macro';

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

export default forwardRef<HTMLFormElement, Props>(({ title, ...props }, ref) => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);

    return (
        <Container>
            <FlashMessageRender css={tw`mb-5`} />
            <Form {...props} ref={ref}>
                <div css={tw`md:flex w-full bg-white border-[3px] rounded-xl shadow-xl overflow-hidden`}>
                    <div
                        css={tw`select-none flex flex-col items-center justify-center bg-blue-500 p-6 md:p-10 md:w-1/2 border-b-[3px] md:border-b-0 md:border-r-[3px]`}
                    >
                        <img
                            src={'/hiyoka/logo.webp'}
                            alt={name}
                            css={tw`block w-40 md:w-full h-auto border-[3px] rounded-xl shadow-lg`}
                        />
                    </div>
                    <div css={tw`flex-1 p-6 md:p-10 self-center`}>
                        <p
                            css={tw`inline-block bg-yellow-400 border rounded-full px-3 py-1 text-sm font-bold text-ink`}
                        >
                            {name}
                        </p>
                        {title && <h2 css={tw`text-3xl font-extrabold mt-4 mb-6`}>{title}</h2>}
                        {props.children}
                    </div>
                </div>
            </Form>
            <p css={tw`text-center text-neutral-500 text-xs font-medium mt-8`}>
                Powered by{' '}
                <a
                    rel={'noopener nofollow noreferrer'}
                    href={'https://pterodactyl.io'}
                    target={'_blank'}
                    css={tw`text-neutral-500 underline hover:text-ink`}
                >
                    Pterodactyl&reg;
                </a>
            </p>
        </Container>
    );
});
