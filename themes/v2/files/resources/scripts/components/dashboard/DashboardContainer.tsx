import React, { useEffect, useState } from 'react';
import { Server } from '@/api/server/getServer';
import getServers from '@/api/getServers';
import ServerRow from '@/components/dashboard/ServerRow';
import Spinner from '@/components/elements/Spinner';
import PageContentBlock from '@/components/elements/PageContentBlock';
import useFlash from '@/plugins/useFlash';
import { useStoreState } from 'easy-peasy';
import { usePersistedState } from '@/plugins/usePersistedState';
import Switch from '@/components/elements/Switch';
import { LinkButton } from '@/components/elements/Button';
import tw from 'twin.macro';
import useSWR from 'swr';
import { PaginatedResult } from '@/api/http';
import Pagination from '@/components/elements/Pagination';
import { useLocation } from 'react-router-dom';
import { onDirt } from '@/assets/css/blocks';

export default () => {
    const { search } = useLocation();
    const defaultPage = Number(new URLSearchParams(search).get('page') || '1');

    const [page, setPage] = useState(!isNaN(defaultPage) && defaultPage > 0 ? defaultPage : 1);
    const { clearFlashes, clearAndAddHttpError } = useFlash();
    const uuid = useStoreState((state) => state.user.data!.uuid);
    const rootAdmin = useStoreState((state) => state.user.data!.rootAdmin);
    const [showOnlyAdmin, setShowOnlyAdmin] = usePersistedState(`${uuid}:show_all_servers`, false);

    const { data: servers, error } = useSWR<PaginatedResult<Server>>(
        ['/api/client/servers', showOnlyAdmin && rootAdmin, page],
        () => getServers({ page, type: showOnlyAdmin && rootAdmin ? 'admin' : undefined })
    );

    useEffect(() => {
        setPage(1);
    }, [showOnlyAdmin]);

    useEffect(() => {
        if (!servers) return;
        if (servers.pagination.currentPage > 1 && !servers.items.length) {
            setPage(1);
        }
    }, [servers?.pagination.currentPage]);

    useEffect(() => {
        // Don't use react-router to handle changing this part of the URL, otherwise it
        // triggers a needless re-render. We just want to track this in the URL incase the
        // user refreshes the page.
        window.history.replaceState(null, document.title, `/${page <= 1 ? '' : `?page=${page}`}`);
    }, [page]);

    useEffect(() => {
        if (error) clearAndAddHttpError({ key: 'dashboard', error });
        if (!error) clearFlashes('dashboard');
    }, [error]);

    return (
        <PageContentBlock title={'Dashboard'} showFlashKey={'dashboard'}>
            <div css={tw`mb-6 flex flex-wrap items-center justify-between gap-4`}>
                <h1 css={[tw`text-2xl font-extrabold`, onDirt]}>
                    {showOnlyAdmin && rootAdmin ? 'All servers' : 'Your servers'}
                </h1>
                {rootAdmin && (
                    <div css={tw`flex items-center bg-white border shadow-md py-2 pl-4 pr-3`}>
                        <p css={tw`text-sm font-semibold text-ink mr-3`}>Show others&apos; servers</p>
                        <Switch
                            name={'show_all_servers'}
                            defaultChecked={showOnlyAdmin}
                            onChange={() => setShowOnlyAdmin((s) => !s)}
                        />
                    </div>
                )}
            </div>
            {!servers ? (
                <Spinner centered size={'large'} />
            ) : (
                <Pagination data={servers} onPageSelect={setPage}>
                    {({ items }) =>
                        items.length > 0 ? (
                            items.map((server, index) => (
                                <ServerRow key={server.uuid} server={server} css={index > 0 ? tw`mt-4` : undefined} />
                            ))
                        ) : (
                            <div css={tw`bg-white border rounded-xl shadow-lg p-8 md:p-12 text-center`}>
                                <img
                                    src={'/hiyoka/block-chest.png'}
                                    alt={''}
                                    css={[tw`w-32 h-32 mx-auto`, { imageRendering: 'pixelated' }]}
                                />
                                <h2 css={tw`text-2xl font-extrabold mt-8`}>No servers yet</h2>
                                <p css={tw`text-neutral-400 mt-2`}>
                                    {showOnlyAdmin
                                        ? 'There are no other servers to display.'
                                        : 'There are no servers associated with your account.'}
                                </p>
                                {rootAdmin && (
                                    <div css={tw`mt-6`}>
                                        <LinkButton href={'/admin/servers/new'}>Create a server</LinkButton>
                                    </div>
                                )}
                            </div>
                        )
                    }
                </Pagination>
            )}
        </PageContentBlock>
    );
};
