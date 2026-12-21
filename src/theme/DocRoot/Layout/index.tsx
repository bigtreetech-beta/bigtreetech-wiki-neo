import React, { useMemo } from 'react';
import type { PropSidebar } from '@docusaurus/plugin-content-docs';
import { DocsSidebarProvider, useDocsSidebar } from '@docusaurus/plugin-content-docs/client';
import Layout from '@theme-original/DocRoot/Layout';
import type { Props } from '@theme/DocRoot/Layout';
import useBoardLink from '@site/src/hooks/useBoardLink';

// The sidebar, breadcrumbs and overview cards all read these items.
function withBoardLinks(items: PropSidebar, link: (href: string) => string): PropSidebar {
    return items.map(item => {
        if (item.type === 'html') return item;
        if (item.type === 'category') {
            const href = item.href && link(item.href);
            return { ...item, href, items: withBoardLinks(item.items, link) };
        }
        const href = link(item.href);
        return href === item.href ? item : { ...item, href };
    });
}

export default function DocRootLayout(props: Props) {
    const sidebar = useDocsSidebar();
    const link = useBoardLink();
    const items = useMemo(() => sidebar && link
        ? withBoardLinks(sidebar.items, link)
        : sidebar?.items, [sidebar, link]);

    return (
        <DocsSidebarProvider name={sidebar?.name} items={items}>
            <Layout {...props} />
        </DocsSidebarProvider>
    );
}
