import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// Datos reales del proyecto
const organizationName = 'nonsible';
const projectName = 'nonsible.github.io'; // si el repo es el de GitHub Pages de la organización

const config: Config = {
  title: 'Nonsible Docs',
  tagline: 'Automatización de servidores Linux por SSH',

  organizationName,
  projectName,

  url: 'https://nonsible.github.io',
  baseUrl: '/', // Si usas GitHub Pages en el repo llamado `nonsible.github.io`, esto debe ser '/'

  onBrokenLinks: 'throw',
  markdown: {hooks: {onBrokenMarkdownLinks: 'warn'}},

  i18n: {
    defaultLocale: 'es',
    locales: ['es'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.ts'),
          include: ['intro.md'],
          editUrl: `https://github.com/${organizationName}/${projectName}/edit/main/`,
        },
        blog: false,
        pages: {exclude: ['markdown-page.md']},
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    navbar: {
      title: 'Nonsible',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentación',
        },
        {
          href: 'https://github.com/nonsible/nonsible',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Docs',
          items: [
            {
              label: 'Introducción',
              to: '/docs/intro',
            },
          ],
        },
        {
          title: 'Comunidad',
          items: [
            {
              label: 'Código fuente',
              href: 'https://github.com/nonsible/nonsible',
            },
            {
              label: 'Reportar un problema',
              href: 'https://github.com/nonsible/nonsible/issues',
            },
          ],
        },
        {
          title: 'Proyecto',
          items: [
            {
              label: 'Última versión',
              href: 'https://github.com/nonsible/nonsible/releases/latest',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Nonsible. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
