import { ExclamationIcon, ShieldExclamationIcon } from '@heroicons/react/outline';
import React from 'react';
import classNames from 'classnames';

interface AlertProps {
    type: 'warning' | 'danger';
    className?: string;
    children: React.ReactNode;
}

export default ({ type, className, children }: AlertProps) => {
    return (
        <div
            className={classNames(
                'flex items-center border text-ink font-medium rounded shadow px-4 py-3',
                {
                    ['bg-[#f0b8b1]']: type === 'danger',
                    ['bg-yellow-400']: type === 'warning',
                },
                className
            )}
        >
            {type === 'danger' ? (
                <ShieldExclamationIcon className={'w-6 h-6 flex-shrink-0 text-red-600 mr-2'} />
            ) : (
                <ExclamationIcon className={'w-6 h-6 flex-shrink-0 text-ink mr-2'} />
            )}
            {children}
        </div>
    );
};
