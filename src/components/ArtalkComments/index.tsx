import React, { useEffect } from 'react';
import { useLocation } from '@docusaurus/router';
import { useColorMode } from '@docusaurus/theme-common';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import docRedirects from '@site/src/data/docRedirects.json';

import MeowCommentsUI from '@neko_vecter/meow-comment-ui';
import '@neko_vecter/meow-comment-ui/MeowCommentUI.css'

export default function ArtalkComments() {
    const location = useLocation();
    const { colorMode } = useColorMode();
    const { i18n, siteConfig } = useDocusaurusContext();

    const localeMap: Record<string, string> = {
        'en': 'en-US',
        'zh-Hans': 'zh-CN',
    };

    const artalkLocale = localeMap[i18n.currentLocale] || 'en-US';

    useEffect(() => {
        if (typeof window === 'undefined') return;

        // Moved pages keep their original, locale-specific comment thread.
        const pathname = location.pathname.replace(/\/+$/, '') || '/';
        const localeBase = siteConfig.baseUrl.replace(/\/+$/, '');
        const redirect = docRedirects.find(({ to }) => localeBase + to === pathname);
        const artalk = MeowCommentsUI.init({
            el: '#artalk-container',
            pageKey: redirect ? localeBase + redirect.from : pathname,
            pageTitle: document.title,
            baseUrl: 'https://artcdn.bttwiki.com',
            darkMode: colorMode === 'dark',
            locale: artalkLocale,
        });

        return () => artalk.destroy();
    }, [location.pathname, colorMode, i18n.currentLocale, siteConfig.baseUrl]);

    return <div id="artalk-container" />;
}
