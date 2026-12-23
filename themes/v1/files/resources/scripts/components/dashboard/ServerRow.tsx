import React, { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { faEthernet, faHdd, faMemory, faMicrochip, faServer } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import { Server } from '@/api/server/getServer';
import getServerResourceUsage, { ServerPowerState, ServerStats } from '@/api/server/getServerResourceUsage';
import { bytesToString, ip, mbToBytes } from '@/lib/formatters';
import tw from 'twin.macro';
import GreyRowBox from '@/components/elements/GreyRowBox';
import Spinner from '@/components/elements/Spinner';
import styled from 'styled-components/macro';
import { capitalize } from '@/lib/strings';

// Determines if the current value is in an alarm threshold so we can show it in red rather
// than the more faded default style.
const isAlarmState = (current: number, limit: number): boolean => limit > 0 && current / (limit * 1024 * 1024) >= 0.9;

interface MeterProps {
    icon: IconDefinition;
    label: string;
    value: string;
    limit: string;
    percent: number;
    alarm: boolean;
}

const Meter = ({ icon, label, value, limit, percent, alarm }: MeterProps) => (
    <div css={tw`flex-1 min-w-0`}>
        <p css={tw`flex items-center text-xs font-medium text-neutral-400`}>
            <FontAwesomeIcon icon={icon} css={tw`mr-1`} fixedWidth />
            {label}
        </p>
        <p css={[tw`text-sm font-bold truncate mt-1`, alarm ? tw`text-red-600` : tw`text-ink`]}>{value}</p>
        <div css={tw`h-3 mt-1 border rounded-full bg-white overflow-hidden`}>
            <div
                css={[tw`h-full transition-all duration-250`, alarm ? tw`bg-red-500` : tw`bg-blue-500`]}
                style={{ width: `${Math.max(0, Math.min(100, percent))}%` }}
            />
        </div>
        <p css={tw`text-xs text-neutral-500 mt-1 truncate`}>of {limit}</p>
    </div>
);

const Badge = styled.span<{ $tone: 'green' | 'red' | 'yellow' | 'plain' }>`
    ${tw`inline-block border rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap`};
    ${({ $tone }) =>
        $tone === 'green'
            ? tw`bg-green-500 text-white`
            : $tone === 'red'
            ? tw`bg-red-500 text-white`
            : $tone === 'yellow'
            ? tw`bg-yellow-400 text-ink`
            : tw`bg-white text-ink`};
`;

const toPercent = (current: number, limit: number): number => (limit > 0 ? (current / limit) * 100 : 0);

const getBadge = (
    server: Server,
    stats: ServerStats | null,
    isSuspended: boolean
): { tone: 'green' | 'red' | 'yellow' | 'plain'; text: string } | null => {
    if (isSuspended) {
        return { tone: 'red', text: server.status === 'suspended' ? 'Suspended' : 'Connection Error' };
    }

    if (server.isNodeUnderMaintenance) {
        return { tone: 'yellow', text: 'Under Maintenance' };
    }

    if (stats) {
        const state: ServerPowerState = stats.status;

        return {
            tone: state === 'running' ? 'green' : !state || state === 'offline' ? 'red' : 'yellow',
            text: capitalize(state || 'offline'),
        };
    }

    if (server.isTransferring || server.status) {
        return {
            tone: 'yellow',
            text: server.isTransferring
                ? 'Transferring'
                : server.status === 'installing'
                ? 'Installing'
                : server.status === 'restoring_backup'
                ? 'Restoring Backup'
                : 'Unavailable',
        };
    }

    return null;
};

type Timer = ReturnType<typeof setInterval>;

export default ({ server, className }: { server: Server; className?: string }) => {
    const interval = useRef<Timer>(null) as React.MutableRefObject<Timer>;
    const [isSuspended, setIsSuspended] = useState(server.status === 'suspended');
    const [stats, setStats] = useState<ServerStats | null>(null);

    const getStats = () =>
        getServerResourceUsage(server.uuid)
            .then((data) => setStats(data))
            .catch((error) => console.error(error));

    useEffect(() => {
        setIsSuspended(stats?.isSuspended || server.status === 'suspended');
    }, [stats?.isSuspended, server.status]);

    useEffect(() => {
        // Don't waste a HTTP request if there is nothing important to show to the user because
        // the server is suspended.
        if (isSuspended || server.isNodeUnderMaintenance) return;

        getStats().then(() => {
            interval.current = setInterval(() => getStats(), 30000);
        });

        return () => {
            interval.current && clearInterval(interval.current);
        };
    }, [isSuspended, server.isNodeUnderMaintenance]);

    const alarms = { cpu: false, memory: false, disk: false };
    if (stats) {
        alarms.cpu = server.limits.cpu === 0 ? false : stats.cpuUsagePercent >= server.limits.cpu * 0.9;
        alarms.memory = isAlarmState(stats.memoryUsageInBytes, server.limits.memory);
        alarms.disk = server.limits.disk === 0 ? false : isAlarmState(stats.diskUsageInBytes, server.limits.disk);
    }

    const diskLimit = server.limits.disk !== 0 ? bytesToString(mbToBytes(server.limits.disk)) : 'Unlimited';
    const memoryLimit = server.limits.memory !== 0 ? bytesToString(mbToBytes(server.limits.memory)) : 'Unlimited';
    const cpuLimit = server.limits.cpu !== 0 ? server.limits.cpu + ' %' : 'Unlimited';

    const badge = getBadge(server, stats, isSuspended);

    return (
        <GreyRowBox
            as={Link}
            to={`/server/${server.id}`}
            className={className}
            css={tw`flex-wrap lg:flex-nowrap gap-4`}
        >
            <div css={tw`flex items-center w-full lg:w-1/2 min-w-0`}>
                <div className={'icon mr-4'}>
                    <FontAwesomeIcon icon={faServer} />
                </div>
                <div css={tw`flex-1 min-w-0`}>
                    <p css={tw`text-lg font-bold text-ink break-words`}>{server.name}</p>
                    {!!server.description && (
                        <p css={tw`text-sm text-neutral-300 break-words line-clamp-2`}>{server.description}</p>
                    )}
                    <p css={tw`text-sm text-neutral-400 mt-1 truncate`}>
                        <FontAwesomeIcon icon={faEthernet} css={tw`mr-2`} />
                        {server.allocations
                            .filter((alloc) => alloc.isDefault)
                            .map((allocation) => (
                                <React.Fragment key={allocation.ip + allocation.port.toString()}>
                                    {allocation.alias || ip(allocation.ip)}:{allocation.port}
                                </React.Fragment>
                            ))}
                    </p>
                </div>
                <div css={tw`ml-3 flex-shrink-0`}>
                    {badge ? <Badge $tone={badge.tone}>{badge.text}</Badge> : <Spinner size={'small'} />}
                </div>
            </div>
            {stats && !isSuspended && !server.isNodeUnderMaintenance && (
                <div css={tw`flex w-full lg:w-1/2 gap-4`}>
                    <Meter
                        icon={faMicrochip}
                        label={'CPU'}
                        value={`${stats.cpuUsagePercent.toFixed(2)} %`}
                        limit={cpuLimit}
                        percent={toPercent(stats.cpuUsagePercent, server.limits.cpu)}
                        alarm={alarms.cpu}
                    />
                    <Meter
                        icon={faMemory}
                        label={'Memory'}
                        value={bytesToString(stats.memoryUsageInBytes)}
                        limit={memoryLimit}
                        percent={toPercent(stats.memoryUsageInBytes, mbToBytes(server.limits.memory))}
                        alarm={alarms.memory}
                    />
                    <Meter
                        icon={faHdd}
                        label={'Disk'}
                        value={bytesToString(stats.diskUsageInBytes)}
                        limit={diskLimit}
                        percent={toPercent(stats.diskUsageInBytes, mbToBytes(server.limits.disk))}
                        alarm={alarms.disk}
                    />
                </div>
            )}
        </GreyRowBox>
    );
};
