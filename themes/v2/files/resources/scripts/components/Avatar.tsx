import React from 'react';
import BoringAvatar, { AvatarProps } from 'boring-avatars';
import { useStoreState } from '@/state/hooks';

const palette = ['#5FB238', '#866043', '#F3C63F', '#4FE0D6', '#262626'];

type Props = Omit<AvatarProps, 'colors'>;

const _Avatar = ({ variant = 'pixel', ...props }: AvatarProps) => (
    <BoringAvatar square colors={palette} variant={variant} {...props} />
);

const _UserAvatar = ({ variant = 'pixel', ...props }: Omit<Props, 'name'>) => {
    const uuid = useStoreState((state) => state.user.data?.uuid);

    return <BoringAvatar square colors={palette} name={uuid || 'system'} variant={variant} {...props} />;
};

_Avatar.displayName = 'Avatar';
_UserAvatar.displayName = 'Avatar.User';

const Avatar = Object.assign(_Avatar, {
    User: _UserAvatar,
});

export default Avatar;
