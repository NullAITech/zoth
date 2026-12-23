export const PRODUCTS = [
  {
    id: 'studio',
    anchor: 'studio',
    index: '01',
    kicker: 'Workspace',
    title: 'Zoth Studio',
    line: 'Projects, tools, agents, and the workstations. Open the part you need.',
    difference: {
      claim: 'One catalog on this site. Studio installs with one command.',
      rows: [
        { usual: 'A separate app, and a separate login, for every job.', here: 'Eighty-eight tools in one index. Install Studio and they run on your machine.' },
        { usual: 'A chat that keeps the thread on someone else’s server.', here: 'Chronicle and Neuro-Memory keep the thread on your machine.' },
        { usual: 'A manual you read before you are allowed to try the tool.', here: 'The tool page says what it does, then lists the jobs it is for.' },
      ],
    },
    parts: [
      {
        index: '01',
        title: 'Projects',
        body: 'Start a project in this browser. Check contrast, then take the manifest with you.',
        to: '/projects',
        action: 'Open projects',
      },
      {
        index: '02',
        title: 'Tools',
        body: 'Eighty-eight local tools in one catalog. Each page says what the tool does and the jobs it is for.',
        to: '/tools',
        action: 'Browse tools',
      },
      {
        index: '03',
        title: 'Agents',
        body: 'AutoBot routes the work. Chronicle and Neuro-Memory keep the thread on your machine.',
        to: '/agents',
        action: 'Meet the agents',
      },
      {
        index: '04',
        title: 'Workstations',
        body: 'Build, memory, security, and voice ship inside Studio. Install Studio and open them on your machine.',
      },
    ],
    install: {
      title: 'Install Zoth Studio',
      lead: 'One command on the computer you already have. This site is the map. Studio is the program.',
      href: 'https://github.com/NullAITech/zoth-studio-v2',
      action: 'Studio source',
      steps: [
        {
          label: 'Start',
          code: 'npx @nullaitech/zoth studio',
          note: 'Needs Node 18 or newer. It clones Studio and opens http://127.0.0.1:3000.',
        },
        {
          label: 'From the repo',
          code: 'git clone https://github.com/1nc0gn30/zoth-studio-v2.git',
          note: 'Then, in that directory: npm install, npm run build, and node server/serve.mjs --port 3000.',
        },
      ],
    },
  },
  {
    id: 'os',
    anchor: 'zothos',
    index: '02',
    kicker: 'Workstation',
    title: 'ZothOS',
    line: 'Debian 13 and KDE Plasma, version 3.4.0. Eight desktops, one image.',
    difference: {
      claim: 'The desktop is arranged as the work. The extra tools stay off until you ask.',
      rows: [
        { usual: 'A general desktop and a folder full of apps.', here: 'Eight named desks. Meta+F1 through Meta+F8 move the whole workspace.' },
        { usual: 'A security image that starts every tool it ships.', here: 'Kali and Parrot parity, with 163 MCP servers off until you turn one on.' },
        { usual: 'A model you reach through an account.', here: 'Ollama on 127.0.0.1, on the Debian 13 image.' },
      ],
    },
    desktops: [
      { key: 'Meta+F1', name: 'Cockpit', apps: 'Civilization · Bot · Studio' },
      { key: 'Meta+F2', name: 'AI studio', apps: 'Bolt · Azoth · Memory' },
      { key: 'Meta+F3', name: 'Recon', apps: 'OSINT · Surface · Subsweep' },
      { key: 'Meta+F4', name: 'Security', apps: 'HexStrike · Ghidra · YARA' },
      { key: 'Meta+F5', name: 'Enclave', apps: 'Jail · Egress · Firewall' },
      { key: 'Meta+F6', name: 'Swarm', apps: 'Multiplexer · Relay · MCP' },
      { key: 'Meta+F7', name: 'Media', apps: 'Shaders · Scenes · ASCII' },
      { key: 'Meta+F8', name: 'Commerce', apps: 'Vault · Etsy · Router' },
    ],
    parts: [
      {
        index: '01',
        title: 'Eight desktops',
        body: 'Cockpit through commerce. One key moves the whole workspace.',
        bandOnly: true,
      },
      {
        index: '02',
        title: 'The image',
        body: 'A reproducible Debian 13 live image. Kernel 6.12, KDE Plasma 6.3. The release page has the checksums. The image is built below.',
        href: 'https://github.com/NullAITech/zoth-os/releases/tag/v3.4.0',
        action: 'v3.4.0 checksums',
      },
      {
        index: '03',
        title: 'The cockpit',
        body: 'The machine reports its kernel, desktops, and arsenal from a local daemon.',
      },
      {
        index: '04',
        title: 'On the image',
        body: 'Seventy-two tools and 163 MCP definitions ship with it, off until you turn them on.',
      },
      {
        index: '05',
        title: 'Eight realities',
        body: 'Orrery, eclipse, vault, marble, comet, temple, abyss, and zodiac. Each one changes the desktop, the type, the cursor, and a short cue. zoth-reality ask takes a sentence and applies one.',
      },
    ],
    install: {
      title: 'Build the ZothOS image',
      lead: 'Version 3.4.0 is Debian 13 and KDE Plasma 6.3. The release has checksums, the join script, and the upgrade script. The image is built from the source.',
      href: 'https://github.com/NullAITech/zoth-os',
      action: 'ZothOS source',
      more: { href: 'https://github.com/NullAITech/zoth-os/releases/tag/v3.4.0', label: 'v3.4.0 checksums' },
      steps: [
        {
          label: 'Clone',
          code: 'git clone https://github.com/1nc0gn30/zoth-os.git',
          note: 'Debian 13 host, about 30 GB free.',
        },
        {
          label: 'Build',
          code: 'sudo bash build/build-iso.sh',
          note: 'Writes zothos-3.4-amd64.iso and a matching .sha256 file. Check it with sha256sum -c zothos-3.4-amd64.iso.sha256.',
        },
        {
          label: 'Name the USB',
          code: 'lsblk -d -o NAME,MODEL,SIZE,TRAN',
          note: 'Use the USB disk this prints. Do not guess the device name.',
        },
        {
          label: 'Flash',
          code: 'sudo dd if=zothos-3.4-amd64.iso of=/dev/sdX bs=4M status=progress oflag=sync',
          note: 'Replace sdX with that USB. This writes the whole device. Boot UEFI. The live desktop is ready, or choose Install ZothOS.',
        },
      ],
    },
  },
  {
    id: 'lite',
    anchor: 'lite',
    index: '03',
    kicker: 'Portable',
    title: 'ZothOS Lite',
    line: 'The same product on a RAM-only USB, version 1.3.0. Shutdown clears it.',
    difference: {
      claim: 'The session lives in RAM. Shutdown clears it.',
      rows: [
        { usual: 'A portable system that still writes the session onto the computer.', here: 'It boots toram, with no swap. Power off and the host disk was never the session.' },
        { usual: 'An amnesic stick with nothing to think with.', here: 'Fifty-six models across eight providers, and the mesh, on the stick.' },
        { usual: 'Files that linger where you did not put them.', here: 'A file survives only on a USB you plug in for that purpose.' },
      ],
    },

    chips: ['net', 'welcome', 'models', 'storage', 'pkg'],
    chipLabel: 'On the stick',
    parts: [
      {
        index: '01',
        title: 'The stick',
        body: 'Boots into RAM with no swap. Power off and the host disk stays untouched.',
        href: 'https://github.com/NullAITech/zothos-lite',
        action: 'Lite source',
      },
      {
        index: '02',
        title: 'AZOTH',
        body: 'The agent on the stick. Idle, think, or guard. Fifty-six models, eight providers.',
      },
      {
        index: '03',
        title: 'The enclave',
        body: 'A new identity lives in RAM. Three hops, or five, then it is gone.',
      },
      {
        index: '04',
        title: 'Five commands',
        body: 'net, welcome, models, storage, and pkg. That is the whole portable kit.',
      },
    ],
    install: {
      title: 'Install ZothOS Lite',
      lead: 'Version 1.3.0 runs from the source. The desktop is a local page. The USB image is built on Debian 13.',
      href: 'https://github.com/NullAITech/zothos-lite',
      action: 'Lite source',
      steps: [
        {
          label: 'Clone',
          code: 'git clone https://github.com/1nc0gn30/zothos-lite.git',
          note: 'Needs Node.js 20 or newer, and Python 3.10 or newer.',
        },
        {
          label: 'Run',
          code: 'node server.js',
          note: 'The desktop is http://127.0.0.1:8145.',
        },
        {
          label: 'USB image',
          code: './build/build-zothos-lite-iso.sh',
          note: 'Debian 13. Run the same script with --dry-run before the real build. The image boots toram, with no swap.',
        },
      ],
    },
  },
  {
    id: 'net',
    anchor: 'zothnet',
    index: '04',
    kicker: 'Network',
    title: 'ZothNet',
    line: 'Opt-in mesh, version 1.7.0. The machines you authorize, and nothing else.',
    difference: {
      claim: 'A mesh of the machines you authorize.',
      rows: [
        { usual: 'A VPN account and someone else’s exit node.', here: 'Nodes you bring up. Three hops, five hops, or direct.' },
        { usual: 'A network that has to publish a public name.', here: 'No public DNS. The machines you authorized find each other.' },
        { usual: 'A fee to settle with a peer.', here: 'Vaelor pays between peers on the mesh. No fee.' },
      ],
    },

    chips: ['Chat', 'Wallet', 'Vault', 'Pub', 'Drive', 'ZNS', 'Board', 'Radio', 'Storefront', 'Ghost Notes', 'Welcome'],
    chipLabel: 'Eleven apps',
    parts: [
      {
        index: '01',
        title: 'The mesh',
        body: 'Nodes find each other nearby when the wider network does not answer.',
      },
      {
        index: '02',
        title: 'The mix',
        body: 'Three hops, five hops, or direct. Every packet is 1,280 bytes.',
      },
      {
        index: '03',
        title: 'Vaelor',
        body: 'Payments between peers on the mesh. No fee.',
      },
      {
        index: '04',
        title: 'ZML',
        body: 'A short markup for a mesh page. After ZothNet is running, zothnet apps compile turns a .zml file into HTML.',
      },
    ],
    install: {
      title: 'Install ZothNet',
      lead: 'Version 1.7.0 is a Go program. There is no separate download. Build it, then open the workstation on this machine.',
      href: 'https://github.com/1nc0gn30/zothnet',
      action: 'ZothNet source',
      steps: [
        {
          label: 'Clone',
          code: 'git clone https://github.com/1nc0gn30/zothnet.git',
          note: 'Needs Go 1.26 or newer.',
        },
        {
          label: 'Build',
          code: 'make build',
          note: 'Writes ./bin/zothnet.',
        },
        {
          label: 'Run',
          code: './bin/zothnet run --port 42069 --web 127.0.0.1:9900 --socks5 127.0.0.1:19281',
          note: 'The workstation is http://127.0.0.1:9900. Compile a mesh page with zothnet apps compile file.zml.',
        },
      ],
    },
  },
];

export function productById(id) {
  return PRODUCTS.find((product) => product.id === id);
}
