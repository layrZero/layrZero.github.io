import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { micromark } from 'micromark';


// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Layr0 Product Documentation',
  // Mermaid flowchart tooltips call selection.transition() on mouseout.
  // Load the D3 prototype extension before the first lazy diagram chunk.
  clientModules: [require.resolve('d3-transition')],
  markdown: {mermaid: true},
  themes: ['@docusaurus/theme-mermaid'],
  tagline: 'Company-wide documentation for Layr0 products',
  favicon: 'img/logo.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.layr0.org',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',
  trailingSlash: false,

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'layrZero', // Usually your GitHub org/user name.
  projectName: 'layrZero.github.io', // Usually your repo name.
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  plugins: [
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          {from: '/docs/connect-brokers/brokers', to: '/docs/products/imc/connect-brokers/brokers'},
          {from: '/docs/symbol-format', to: '/docs/products/imc/symbol-format'},
          {from: '/docs/SUMMARY', to: '/docs/products/imc/SUMMARY'},
          {from: '/docs/api-documentation/v1/api-collections', to: '/docs/products/imc/api-documentation/v1/api-collections'},
          {from: '/docs/api-documentation/v1/order-constants', to: '/docs/products/imc/api-documentation/v1/orders-api/order-constants'},
          {from: ['/docs/connect-brokers/dhan', '/docs/connect-brokers/brokers/dhan'], to: '/docs/products/imc/connect-brokers/brokers/dhan'},
          {
            from: [
              '/docs/products/imc/connect-brokers/brokers/angelone',
              '/docs/connect-brokers/angel',
              '/docs/connect-brokers/brokers/angel',
              '/docs/connect-brokers/angelone',
              '/docs/connect-brokers/brokers/angelone',
            ],
            to: '/docs/products/imc/releases/protected-order-release',
          },
          {
            from: [
              '/docs/connect-brokers/fyers',
              '/docs/connect-brokers/brokers/fyers',
            ],
            to: '/docs/products/imc/connect-brokers/brokers/fyers',
          },
          {
            from: [
              '/docs/connect-brokers/upstox',
              '/docs/connect-brokers/brokers/upstox',
            ],
            to: '/docs/products/imc/connect-brokers/brokers/upstox',
          },
          {
            from: [
              '/docs/connect-brokers/zerodha',
              '/docs/connect-brokers/brokers/zerodha',
            ],
            to: '/docs/products/imc/connect-brokers/brokers/zerodha',
          },
        ],
      },
    ],
  ],

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex, micromark],
          editUrl:
            'https://github.com/layrZero/layrZero.github.io/tree/main/',
        },
        // blog: {
        //   showReadingTime: true,
        //   feedOptions: {
        //     type: ['rss', 'atom'],
        //     xslt: true,
        //   },
        //   // Please change this to your repo.
        //   // Remove this to remove the "edit this page" links.
        //   editUrl:
        //     'https://github.com/layrZero/layrZero.github.io/tree/main/',
        //   // Useful options to enforce blogging best practices
        //   onInlineTags: 'warn',
        //   onInlineAuthors: 'warn',
        //   onUntruncatedBlogPosts: 'warn',
        // },
        theme: {
          customCss: './src/css/custom.css',
        },
                sitemap: {
          lastmod: 'date',
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: ['/tags/**'],
          filename: 'sitemap.xml',
          createSitemapItems: async (params) => {
            const {defaultCreateSitemapItems, ...rest} = params;
            const items = await defaultCreateSitemapItems(rest);
            return items.filter((item) => !item.url.includes('/page/'));
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'Layr0 Docs',
      logo: {
        alt: 'Layr Zero Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'productSidebar',
          position: 'left',
          label: 'Products',
        },
        // {to: '/blog', label: 'Blog', position: 'left'},
        { href: 'https://github.com/layrZero/layrZero.github.io', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Products',
              to: '/docs/products',
            },
            {
              label: 'Registered RA',
              to: '/docs/products/registered-ra',
            },
            {
              label: 'Vyapar Sanket',
              to: '/docs/products/vyapar-sanket',
            },
            {
              label: 'IMC Documentation',
              to: '/docs/products/imc',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Layr0 Org',
              href: 'https://layr0.org',
            },
            {
              label: 'Discord',
              href: 'https://community.layr0.org',
            },
            {
              label: 'X',
              href: 'https://x.com/Layr0org',
            },
          ],
        },
        {
          title: 'More',
          items: [
            // {
            //   label: 'Blog',
            //   to: '/blog',
            // },
            {
              label: 'GitHub',
              href: 'https://github.com/layrZero',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Radii Lab. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
