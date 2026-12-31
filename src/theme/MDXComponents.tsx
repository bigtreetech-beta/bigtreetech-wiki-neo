import React from 'react';
import MDXComponents from '@theme-original/MDXComponents';
import { ImageView } from '@site/src/components/ImageView';
import { PurchaseCard } from '@site/src/components/PurchaseCard';
import { ResourceCard } from '@site/src/components/ResourceCard';
import useBoardLink from '@site/src/hooks/useBoardLink';

const { a: MDXLink } = MDXComponents;

function BoardAwareLink({ href, ...props }: React.ComponentProps<typeof MDXLink>) {
    const link = useBoardLink();
    return <MDXLink {...props} href={href && link ? link(href) : href} />;
}

export default {
    ...MDXComponents,
    a: BoardAwareLink,
    ImageView,
    PurchaseCard,
    ResourceCard,
};
