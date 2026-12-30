import { useMemo } from 'react';
import { useLocation } from '@docusaurus/router';
import { useQueryString } from '@docusaurus/theme-common';

// Valid board selections shared by each product and its hardware and firmware pages.
const boardVersions = new Map([
    ['skr-mini-e3', ['v3-0', 'v3-0-1']],
    ['octopus-pro', ['v1-0', 'v1-1']],
    ['manta-m8p-v1', ['v1-0', 'v1-1']],
    ['kraken', ['v1-0', 'v1-1']],
    ['iot-cb2', ['standard', 'lite']],
    ['iot-pi-2', ['standard', 'lite']],
    ['iot-pad7', ['cb1', 'cm4']],
]);

export default function useBoardLink({ includeCurrent = false } = {}) {
    const { pathname } = useLocation();
    const [board] = useQueryString('board');

    return useMemo(() => {
        if (!board) return null;
        const current = pathname.replace(/\/$/, '');
        const root = current.replace(/\/[^/]+-(hardware|firmware)$/, '');
        const product = root.slice(root.lastIndexOf('/') + 1);
        if (!boardVersions.get(product)?.includes(board)) return null;

        const pages = new Set([root, `${root}/${product}-hardware`, `${root}/${product}-firmware`]);
        if (!pages.has(current)) return null;
        // Breadcrumbs and sidebar discovery match the current page by pathname.
        if (!includeCurrent) pages.delete(current);

        return (href: string): string => {
            if (!href.startsWith(root)) return href;
            const target = new URL(href, window.location.origin);
            if (!pages.has(target.pathname.replace(/\/$/, '')) || target.searchParams.has('board')) {
                return href;
            }
            target.searchParams.set('board', board);
            return target.pathname + target.search + target.hash;
        };
    }, [pathname, board, includeCurrent]);
}
