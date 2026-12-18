import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

import {default as custom_code_themes} from './src/theme/prism-custom-code-themes';
import docRedirects from './src/data/docRedirects.json';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const productNames = new Intl.Collator('en', {numeric: true, sensitivity: 'base'});

const config: Config = {
  title: 'BIGTREETECH WiKi NEO',
  tagline: 'WiKi 试运行中...',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
    faster: true,
  },

  // Set the production url of your site here
  url: 'https://neo.bttwiki.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: true,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'bigtreetech', // Usually your GitHub org/user name.
  projectName: 'wiki', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans', 'en'],
    localeConfigs: {
      "zh-Hans": {
        label: '简体中文',
        baseUrl: '/zh',
      },
      "en": {
        label: 'English',
        baseUrl: '/en',
        htmlLang: 'en',
      },
    }
  },

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
    format: 'mdx',
    mdx1Compat: {
        comments: false,
        admonitions: false,
        headingIds: false,
    }
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          async sidebarItemsGenerator({defaultSidebarItemsGenerator, ...args}) {
            const sidebar = await defaultSidebarItemsGenerator(args);

            function sortProductLists(items: typeof sidebar, sortHere: boolean) {
              const slots: number[] = [];
              const products = [];
              for (const [index, item] of items.entries()) {
                if (item.type !== 'category') continue;
                sortProductLists(item.items, item.link?.type === 'generated-index');

                // Product folders link to their overview, even for single-page guides.
                // Leave subcategories, shared reference pages and chapters in place.
                if (sortHere && item.link?.type === 'doc') {
                  slots.push(index);
                  products.push(item);
                }
              }
              products.sort((a, b) => productNames.compare(a.label, b.label));
              products.forEach((product, i) => {
                items[slots[i]] = product;
              });
            }

            // Pop lists products directly. Other series start with ordered categories.
            sortProductLists(sidebar, args.item.dirName === 'pop-series');
            return sidebar;
          },

          // math
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //   'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themes: [
    // ... Your other themes.
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
      /** @type {import("@easyops-cn/docusaurus-search-local").PluginOptions} */
      ({
        // ... Your options.
        // `hashed` is recommended as long-term-cache of index file is possible.
        hashed: true,

        // For Docs using Chinese, it is recomended to set:
        language: ["en", "zh"],

        // If you're using `noIndex: true`, set `forceIgnoreNoIndex` to enable local index:
        // forceIgnoreNoIndex: true,
      }),
    ],
  ],

  plugins: [
    ['@docusaurus/plugin-client-redirects', {redirects: docRedirects}],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/social-card.webp',
    colorMode: {
      respectPrefersColorScheme: true,
      defaultMode: 'dark',
    },
    navbar: {
      title: 'BIGTREETECH Wiki',
      logo: {
        alt: 'BIGTREETECH logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'boardSidebar',
          position: 'left',
          label: 'Board',
        },

        {
          type: 'docSidebar',
          sidebarId: 'accessoriesSidebar',
          position: 'left',
          label: 'Accessories',
        },

        {
          type: 'docSidebar',
          sidebarId: 'filamentSidebar',
          position: 'left',
          label: 'Filament',
        },

        {
          type: 'doc',
          docId: 'panda-series',
          position: 'left',
          label: 'Panda Series',
        },

        {
          type: 'doc',
          docId: 'pop-series',
          position: 'left',
          label: 'Pop Series',
        },
        {
          type: 'doc',
          docId: 'more-series',
          position: 'left',
          label: 'More Series',
        },

        { to: '/blog', label: 'Blog', position: 'left' },

        {
          type: 'localeDropdown',
          position: 'right',
        }

        // {
        //   href: 'https://github.com/bigtreetech-beta/bigtreetech-wiki-neo',
        //   label: 'GitHub',
        //   position: 'right',
        // },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Board',
              to: '/docs/intro',
            },
            {
              label: 'Accessories',
              to: '/docs/accessories',
            },

          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'BIGTREETECH Official Group',
              href: 'https://www.facebook.com/groups/bigtreetech',
            },
            {
              label: 'Discord',
              href: 'https://discord.gg/hhZsV7zk',
            },
            {
              label: 'Reddit',
              href: 'https://www.reddit.com/r/BIGTREETECH/',
            },
          ],
        },
        {
          title: 'Support',
          items: [
            {
            label: 'Submit Support Ticket',
            href: 'https://biqu3d.com/pages/submit-a-ticket',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/bigtreetech',
            }
          ]
        },
        {
          title: 'More',
          items: [
            {
              label: 'BIGTREETECH Official Website',
              href: 'https://bigtree-tech.com/',
            },
            {
              label: 'BIQU Official Website',
              href: 'https://biqu3d.com/',
            },
            {
              label: 'Online Store',
              href: 'https://biqu.equipment',
            }
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} 必趣创新科技(深圳)有限公司 <br> <a href="https://beian.miit.gov.cn/" target="_blank">粤ICP备2024178516号</a>`,
    },
    prism: {
      theme: custom_code_themes,
      darkTheme: custom_code_themes,
      additionalLanguages: ['bash','systemd'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
