import React from 'react';
import { isActiveSidebarItem } from '@docusaurus/plugin-content-docs/client';
import Link from '@theme-original/DocSidebarItem/Link';
import type { Props } from '@theme/DocSidebarItem/Link';
import useBoardLink from '@site/src/hooks/useBoardLink';

function CurrentPageLink(props: Props) {
    const link = useBoardLink({ includeCurrent: true });
    if (!link) return <Link {...props} />;

    // Keep the sidebar data unchanged. Only the rendered link and its active
    // comparison need the same versioned URL.
    const href = link(props.item.href);
    return <Link {...props} item={{ ...props.item, href }} activePath={href} />;
}

export default function DocSidebarItemLink(props: Props) {
    return isActiveSidebarItem(props.item, props.activePath)
        ? <CurrentPageLink {...props} />
        : <Link {...props} />;
}
