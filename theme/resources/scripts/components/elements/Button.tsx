import React from 'react';
import styled, { css } from 'styled-components/macro';
import tw from 'twin.macro';
import Spinner from '@/components/elements/Spinner';

interface Props {
    isLoading?: boolean;
    size?: 'xsmall' | 'small' | 'large' | 'xlarge';
    color?: 'green' | 'red' | 'primary' | 'grey';
    isSecondary?: boolean;
}

const ButtonStyle = styled.button<Omit<Props, 'isLoading'>>`
    ${tw`relative inline-block rounded border text-ink text-sm font-semibold no-underline shadow transition-all duration-100`};

    &:hover:not(:disabled) {
        ${tw`shadow-lg`};
        transform: translate(-2px, -2px);
    }

    &:active:not(:disabled) {
        box-shadow: 0 0 0 #0b1437;
        transform: translate(3px, 3px);
    }

    ${(props) => (!props.color || props.color === 'primary') && tw`bg-primary-500 text-white`};
    ${(props) => props.color === 'grey' && tw`bg-yellow-400 text-ink`};
    ${(props) => props.color === 'green' && tw`bg-green-500 text-white`};
    ${(props) => props.color === 'red' && tw`bg-red-500 text-white`};

    ${(props) => props.size === 'xsmall' && tw`px-2 py-1 text-xs`};
    ${(props) => (!props.size || props.size === 'small') && tw`px-4 py-2`};
    ${(props) => props.size === 'large' && tw`p-4 text-sm`};
    ${(props) => props.size === 'xlarge' && tw`p-4 w-full text-base`};

    ${(props) =>
        props.isSecondary &&
        css<Props>`
            ${tw`bg-white text-ink`};

            &:hover:not(:disabled) {
                ${tw`bg-yellow-400`};
                ${(props) => props.color === 'red' && tw`bg-red-500 text-white`};
                ${(props) => props.color === 'green' && tw`bg-green-500 text-white`};
            }
        `};

    &:disabled {
        ${tw`shadow-none cursor-default`};
        opacity: 0.6;
    }
`;

type ComponentProps = Omit<JSX.IntrinsicElements['button'], 'ref' | keyof Props> & Props;

const Button: React.FC<ComponentProps> = ({ children, isLoading, ...props }) => (
    <ButtonStyle {...props}>
        {isLoading && (
            <div css={tw`flex absolute justify-center items-center w-full h-full left-0 top-0`}>
                <Spinner size={'small'} />
            </div>
        )}
        <span css={isLoading ? tw`text-transparent` : undefined}>{children}</span>
    </ButtonStyle>
);

type LinkProps = Omit<JSX.IntrinsicElements['a'], 'ref' | keyof Props> & Props;

const LinkButton: React.FC<LinkProps> = (props) => <ButtonStyle as={'a'} {...props} />;

export { LinkButton, ButtonStyle };
export default Button;
