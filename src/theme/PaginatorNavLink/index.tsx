import React from 'react';
import PaginatorNavLink from '@theme-original/PaginatorNavLink';
import type { Props } from '@theme/PaginatorNavLink';
import useBoardLink from '@site/src/hooks/useBoardLink';

export default function PaginatorNavLinkWrapper(props: Props) {
    const link = useBoardLink();
    return <PaginatorNavLink {...props} permalink={link ? link(props.permalink) : props.permalink} />;
}
