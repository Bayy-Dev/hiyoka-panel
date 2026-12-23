import React, { memo } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconProp } from '@fortawesome/fontawesome-svg-core';
import tw from 'twin.macro';
import isEqual from 'react-fast-compare';

interface Props {
    icon?: IconProp;
    title: string | React.ReactNode;
    className?: string;
    children: React.ReactNode;
}

const TitledGreyBox = ({ icon, title, children, className }: Props) => (
    <div css={tw`rounded-lg border shadow-md bg-white`} className={className}>
        <div css={[tw`bg-yellow-400 py-3 px-4 border-b`, { borderRadius: '17px 17px 0 0' }]}>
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
