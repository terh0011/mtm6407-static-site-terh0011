import { defineConfig } from 'vitepress'

// GitHub Pages serves the site from /<repo-name>/.
// If your GitHub username is different, change it here.
const repo = 'mtm6407-static-site-skybird-droid'

export default defineConfig({
  base: `/${repo}/`,
  lang: 'en-CA',
  title: 'Pete Builds the Galaxy',
  description:
    'Peter Terhune’s hobby site about building fan-made Star Wars games, mods and web projects.',
  cleanUrls: true,
  lastUpdated: true,

  head: [
    ['link', { rel: 'icon', href: `/${repo}/favicon.svg`, type: 'image/svg+xml' }],
    ['meta', { name: 'theme-color', content: '#e0a526' }]
  ],

  themeConfig: {
    logo: '/favicon.svg',
    siteTitle: 'Pete Builds the Galaxy',

    // Site-wide navigation (top bar, collapses to a menu on small screens)
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Projects', link: '/projects/' },
      { text: 'Classic Games', link: '/classic-games' },
      { text: 'Modding Guide', link: '/modding' },
      { text: 'About', link: '/about' }
    ],

    // Sidebar shown on every documentation-style page
    sidebar: [
      {
        text: 'Start Here',
        items: [
          { text: 'Home', link: '/' },
          { text: 'About Me', link: '/about' }
        ]
      },
      {
        text: 'My Projects',
        items: [
          { text: 'All Projects', link: '/projects/' },
          { text: 'Force Battles', link: '/projects/force-battles' },
          { text: 'Star Wars Miniatures Online', link: '/projects/miniatures-online' },
          { text: 'Mod Experiments', link: '/projects/mod-experiments' }
        ]
      },
      {
        text: 'The Games Behind It',
        items: [
          { text: 'Classic Star Wars PC Games', link: '/classic-games' },
          { text: 'Getting Into Modding', link: '/modding' }
        ]
      }
    ],

    outline: { level: [2, 3], label: 'On this page' },

    footer: {
      message:
        'A non-commercial fan site. Star Wars and all related names are trademarks of Lucasfilm Ltd.; this site is not affiliated with or endorsed by Lucasfilm or Disney.',
      copyright: `© ${new Date().getFullYear()} Peter Terhune`
    },

    search: { provider: 'local' }
  }
})
