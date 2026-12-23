import * as React from 'react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCogs, faLayerGroup, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { useStoreState } from 'easy-peasy';
import { ApplicationStore } from '@/state';
import SearchContainer from '@/components/dashboard/search/SearchContainer';
import tw from 'twin.macro';
import styled from 'styled-components/macro';
import http from '@/api/http';
import SpinnerOverlay from '@/components/elements/SpinnerOverlay';
import Tooltip from '@/components/elements/tooltip/Tooltip';
import Avatar from '@/components/Avatar';
import { grass, lapis, stone } from '@/assets/css/blocks';

const RightNavigation = styled.div`
    & > a,
    & > button,
    & > .navigation-link {
        ${tw`flex items-center justify-center w-10 h-10 no-underline border shadow cursor-pointer`};
        ${stone};

        &:hover {
            ${lapis};
            ${tw`border-white`};
        }

        &.active {
            ${grass};
            ${tw`border-white`};
        }
    }
`;

export default () => {
    const name = useStoreState((state: ApplicationStore) => state.settings.data!.name);
    const rootAdmin = useStoreState((state: ApplicationStore) => state.user.data!.rootAdmin);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const onTriggerLogout = () => {
        setIsLoggingOut(true);
        http.post('/auth/logout').finally(() => {
            // @ts-expect-error this is valid
            window.location = '/';
        });
    };

    return (
        <div className={'hiyoka-grass w-full border-b'}>
            <SpinnerOverlay visible={isLoggingOut} fixed />
            <div className={'mx-auto w-full flex items-center h-16 px-4 max-w-[1232px]'}>
                <div id={'logo'} className={'flex-1 min-w-0 flex items-center'}>
                    <Link
                        to={'/'}
                        className={
                            'inline-flex items-center max-w-full text-xl font-header font-extrabold no-underline text-white'
                        }
                    >
                        <img
                            src={'/hiyoka/logo-round.png'}
                            alt={''}
                            className={'w-11 h-11 p-1 flex-shrink-0 bg-slot shadow-inner'}
                        />
                        <span className={'ml-3 truncate hidden sm:block'}>{name}</span>
                    </Link>
                </div>
                <RightNavigation className={'flex items-center space-x-1 sm:space-x-2'}>
                    <SearchContainer />
                    <Tooltip placement={'bottom'} content={'Dashboard'}>
                        <NavLink to={'/'} exact aria-label={'Dashboard'}>
                            <FontAwesomeIcon icon={faLayerGroup} />
                        </NavLink>
                    </Tooltip>
                    {rootAdmin && (
                        <Tooltip placement={'bottom'} content={'Admin'}>
                            <a href={'/admin'} rel={'noreferrer'} aria-label={'Admin'}>
                                <FontAwesomeIcon icon={faCogs} />
                            </a>
                        </Tooltip>
                    )}
                    <Tooltip placement={'bottom'} content={'Account Settings'}>
                        <NavLink to={'/account'} aria-label={'Account Settings'}>
                            <span className={'flex items-center w-6 h-6 border overflow-hidden'}>
                                <Avatar.User />
                            </span>
                        </NavLink>
                    </Tooltip>
                    <Tooltip placement={'bottom'} content={'Sign Out'}>
                        <button onClick={onTriggerLogout} aria-label={'Sign Out'}>
                            <FontAwesomeIcon icon={faSignOutAlt} />
                        </button>
                    </Tooltip>
                </RightNavigation>
            </div>
        </div>
    );
};
