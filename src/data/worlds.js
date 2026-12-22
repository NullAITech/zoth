/** Live game sites. These are the current public URLs, not future domains. */
export const WORLDS = [
  {
    id: 'woz',
    index: '01',
    kicker: 'Lattice',
    title: 'World of Zoth',
    line: 'Walk twenty 3D districts with GhostByte beside you. The game runs in the browser, and the same build is an Android file.',
    image: 'https://world-of-zoth.netlify.app/assets/woz_v04_title.jpg',
    imageAlt: 'World of Zoth title scene on the 3D lattice',
    play: { href: 'https://world-of-zoth.netlify.app/play/', label: 'Play in the browser' },
    scenes: [
      {
        title: 'The lattice',
        body: 'The playable world. GhostByte stays with you across the districts.',
        href: 'https://world-of-zoth.netlify.app/play/',
      },
      {
        title: 'Twenty districts',
        body: 'The atlas warps you in. Relit City, the Hollow, the Foundry, the Dawn Horizon.',
        href: 'https://world-of-zoth.netlify.app/#atlas',
      },
      {
        title: 'Sovereign ops',
        body: 'Four live missions: Hermes intercept, a weight breach, the mixnet relay, the Archon duel.',
        href: 'https://world-of-zoth.netlify.app/play/?mode=ops',
      },
      {
        title: 'AI Academy',
        body: 'Offline voice chapters and the Null Academy labs. In the game, G opens GhostByte.',
        href: 'https://world-of-zoth.netlify.app/academy/',
      },
      {
        title: 'Android',
        body: 'The same game as a small APK you install yourself.',
        href: 'https://world-of-zoth.netlify.app/downloads/world-of-zoth.apk',
      },
      {
        title: 'Offline file',
        body: 'One HTML file. Open it with no account.',
        href: 'https://world-of-zoth.netlify.app/downloads/world-of-zoth.html',
      },
    ],
  },
  {
    id: 'civ',
    index: '02',
    kicker: 'Pantheon',
    title: 'Zoth Civilization',
    line: 'Twenty-three agents on the sphere of Zoth Prime. The site opens on the pixel world, with the Adytum and a gallery beside it.',
    image: 'https://zoth-civilization.netlify.app/og-banner.jpg',
    imageAlt: 'Zoth Civilization banner, a gold ring around a globe',
    play: { href: 'https://zoth-civilization.netlify.app/', label: 'Enter the civilization' },
    scenes: [
      {
        title: 'The living world',
        body: 'The simulation as it is running now. Pixel world first, sphere behind it.',
        href: 'https://zoth-civilization.netlify.app/',
      },
      {
        title: 'Gallery',
        body: 'Stills and motion from the civilization, on the same site.',
        href: 'https://zoth-civilization.netlify.app/gallery.html',
      },
      {
        title: 'Civics pulse',
        body: 'The public pulse of the world the agents are in.',
        href: 'https://zoth-civilization.netlify.app/civics-pulse.html',
      },
      {
        title: 'Civics analytics',
        body: 'The counts behind that same world.',
        href: 'https://zoth-civilization.netlify.app/civics-analytics.html',
      },
      {
        title: 'Studio dossier',
        body: 'The civilization as a tool in the catalog on this site.',
        to: '/tools/zoth-civilization',
      },
      {
        title: 'The source',
        body: 'The daemon, the pantheon, and the Adytum keys, on GitHub.',
        href: 'https://github.com/1nc0gn30/zoth-civilization',
      },
    ],
  },
];
