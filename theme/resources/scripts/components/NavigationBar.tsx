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

const RightNavigation = styled.div`
    & > a,
    & > button,
    & > .navigation-link {
        ${tw`flex items-center justify-center w-10 h-10 no-underline text-ink border border-transparent cursor-pointer transition-all duration-100`};
        border-radius: 12px;

        &:hover {
            ${tw`bg-white border-ink shadow-sm`};
        }

        &.active {
            ${tw`bg-blue-500 text-white border-ink`};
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
        <div className={'w-full px-4 pt-4'}>
            <SpinnerOverlay visible={isLoggingOut} fixed />
            <div
                className={
                    'mx-auto w-full flex items-center h-16 px-3 max-w-[1200px] bg-sun border-[3px] rounded-lg shadow-md'
                }
            >
                <div id={'logo'} className={'flex-1 min-w-0'}>
                    <Link
                        to={'/'}
                        className={
                            'inline-flex items-center max-w-full text-xl font-header font-extrabold no-underline text-ink'
                        }
                    >
                        <img
                            src={'/hiyoka/logo-round.png'}
                            alt={''}
                            className={'w-11 h-11 flex-shrink-0 rounded-full border bg-white'}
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
                            <span
                                className={
                                    'flex items-center w-7 h-7 rounded-full border border-ink bg-white overflow-hidden'
                                }
                            >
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
