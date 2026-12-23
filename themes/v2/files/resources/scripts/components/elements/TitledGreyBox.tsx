import React, { memo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import tw from 'twin.macro';
import isEqual from 'react-fast-compare';
import { planks } from '@/assets/css/blocks';

interface Props {
    icon?: IconProp;
    title: string | React.ReactNode;
    className?: string;
    children: React.ReactNode;
}

const TitledGreyBox = ({ icon, title, children, className }: Props) => (
    <div css={tw`rounded-lg border shadow-md bg-white`} className={className}>
        <div css={[planks, tw`py-3 px-4 border-b shadow`]}>
            {typeof title === 'string' ? (
                <p css={tw`text-base font-bold text-ink`}>
                    {icon && <FontAwesomeIcon icon={icon} css={tw`mr-2 text-ink`} />}
                    {title}
                </p>
            ) : (
                title
            )}
        </div>
        <div css={tw`p-4`}>{children}</div>
    </div>
);

export default memo(TitledGreyBox, isEqual);
