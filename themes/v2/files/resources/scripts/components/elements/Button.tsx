import React from 'react';
import styled, { css } from 'styled-components/macro';
import tw from 'twin.macro';
import Spinner from '@/components/elements/Spinner';
import { grass, lapis, pressed, redstone, stone } from '@/assets/css/blocks';

interface Props {
    isLoading?: boolean;
    size?: 'xsmall' | 'small' | 'large' | 'xlarge';
    color?: 'green' | 'red' | 'primary' | 'grey';
    isSecondary?: boolean;
}

const ButtonStyle = styled.button<Omit<Props, 'isLoading'>>`
    ${tw`relative inline-block rounded border text-sm font-semibold no-underline shadow`};

    &:hover:not(:disabled) {
        border-color: #ffffff;
        filter: brightness(1.12);
    }

    &:active:not(:disabled) {
        box-shadow: ${pressed};
    }

    ${(props) => (!props.color || props.color === 'primary') && grass};
    ${(props) => props.color === 'grey' && stone};
    ${(props) => props.color === 'green' && grass};
    ${(props) => props.color === 'red' && redstone};

    ${(props) => props.size === 'xsmall' && tw`px-2 py-1 text-xs`};
    ${(props) => (!props.size || props.size === 'small') && tw`px-4 py-2`};
    ${(props) => props.size === 'large' && tw`p-4 text-sm`};
    ${(props) => props.size === 'xlarge' && tw`p-4 w-full text-base`};

    ${(props) =>
        props.isSecondary &&
        css<Props>`
            ${stone};

            &:hover:not(:disabled) {
                ${lapis};
                ${(props) => props.color === 'red' && redstone};
                ${(props) => props.color === 'green' && grass};
            }
        `};

    &:disabled {
        ${tw`cursor-default`};
        filter: brightness(0.6);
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
