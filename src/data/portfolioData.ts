import { PortfolioData } from '../types';

export const initialPortfolioData: PortfolioData = {
  profile: {
    name: 'Nedeljko Pejašinović',
    tagline: 'Full-Stack Software Engineer with 12 years of professional experience',
    role: 'Developed and published 50+ conventional/comercial projects, worked as freelancer and full-time employed.',
    location: 'Serbia, Novi Sad & Vršac & Remote',
    bio: 'Experienced with all popular platforms & technologies. Worked with many cutting-edge technologies. Created ~100 prototypes and experimental projects.',
    email: 'nedeljkopejasinovic@icloud.com',
    github: 'https://github.com/Nedja995',
    linkedin: 'https://rs.linkedin.com/in/nedeljko-pejasinovic',
    twitter: 'https://twitter.com/vitec',
    statusBadge: {
      text: 'Available for full-time work & freelance',
      available: true,
    },
    skills: [
      'Developer / Publisher / Team Manager',
      'MacOS, Windows, Linux, Android, iOS',
      'GoogleAI / GeminiAPI / Google AI Studio / Claude',
      'Cyber-Security',
      'Docker, LXC',
      'Proxmox',
      'Python',
      'C',
      'C++',
      'Swift / Objective-C / Java / React-Native',
      'React / Next.js',
      'NodeJS',
      'TypeScript',
      'SQLite / PostgreSQL / MSSQL / Firebase',
      'Embedded Programming',
      'Basic Hardware Engineering'
    ],
  },
  donation: {
    buyMeACoffeeUsername: 'nedeljkopejasinovic',
    buyMeACoffeeUrl: 'https://buymeacoffee.com/nedeljkopejasinovic',
    paypalUsername: 'nedeljkopejasinovic',
    paypalUrl: 'https://paypal.me/nedeljkopejasinovic',
    stripePaymentUrl: 'https://buy.stripe.com/demo_checkout_link',
    githubSponsorsUrl: 'https://github.com/sponsors/nedeljkopejasinovic',
    kofiUrl: 'https://ko-fi.com/nedeljkopejasinovic',
    customMessage:
      'All my projects are developed with focus on best practice and rarely depending of time, which also was not strange for me, but i would rathen spend my own time for quality code then do it on bad way. If any of these applications saved you time or improved your workflow, your support helps cover server costs, code signing certificates, and continuous development!',
    tiers: [
      {
        amount: 5,
        title: 'Espresso Shot',
        description: 'Fuel a late-night debugging session and maintain server health.',
      },
      {
        amount: 15,
        title: 'Tool Sponsor',
        description: 'Covers domain & build runner costs for 1 month.',
        popular: true,
      },
      {
        amount: 50,
        title: 'Open Source Patron',
        description: 'Priority feature requests, direct acknowledgment in GitHub release notes.',
      },
    ],
  },
  products: [
    {
      id: 'dockpulse',
      title: 'DockPulse',
      tagline: 'Lightweight container & microservices monitor for your menu bar.',
      category: 'Desktop App',
      featured: true,
      badge: 'v2.4 Latest',
      version: 'v2.4.2',
      releaseDate: 'August 2026',
      license: 'MIT License',
      starsCount: 1420,
      downloadCount: '38.5k+',
      iconName: 'Cpu',
      accentColor: 'blue',
      shortDescription:
        'A native, memory-efficient status bar app to monitor Docker, Podman, and local dev servers with real-time logs and 1-click restarts.',
      fullOverview:
        'DockPulse is built for developers who run multiple local containers and services. Unlike heavy dashboards that consume gigabytes of RAM, DockPulse idles under 24MB memory usage and sits quietly in your macOS or Windows system tray. Get instant crash notifications, inspect container logs in real time, and restart rogue processes without leaving your code editor.',
      problemStatement:
        'Developers often lose track of dead local containers, runaway RAM leaks, and stalled background processes, forcing frequent command-line troubleshooting.',
      solutionStatement:
        'A lightning-fast native tray companion that delivers instant health diagnostics, CPU/memory gauges, and streamable logs directly from the menu bar.',
      techStack: ['Rust', 'Tauri', 'TypeScript', 'Tailwind CSS', 'Docker Engine API'],
      installCommand: 'brew install --cask vitec-dev/tap/dockpulse',
      features: [
        {
          title: 'Sub-25MB Memory Footprint',
          description:
            'Engineered in Rust & Tauri to ensure zero lag, minimal CPU overhead, and instantaneous startup.',
          iconName: 'Zap',
        },
        {
          title: 'Live Container Log Streamer',
          description:
            'Search, filter, and tail stdout/stderr logs across all active containers with syntax colorization.',
          iconName: 'Terminal',
        },
        {
          title: 'One-Click Process Lifecycle',
          description:
            'Start, stop, restart, or prune containers, volumes, and dangling images with safety confirmations.',
          iconName: 'Play',
        },
        {
          title: 'Smart Health Alerts',
          description:
            'Native OS push notifications whenever a service crashes, exceeds memory limits, or fails healthchecks.',
          iconName: 'Bell',
        },
      ],
      previewType: 'ui',
      previewDetails: {
        heading: 'DockPulse Tray Dashboard',
        subheading: 'Live telemetry across 6 active microservices',
        sampleOutput: [
          'CONTAINER ID   NAME               STATUS          CPU%    MEM USAGE',
          '7f3a9e1201ab   api-gateway:v2     Up 4 hours      1.2%    42.1 MB / 8 GB',
          '8c90334fa12b   postgres-primary   Up 12 hours     0.8%    114.6 MB / 8 GB',
          '99a12c8e3100   redis-cache        Up 12 hours     0.1%    18.4 MB / 8 GB',
          'd412e8b10091   auth-service       Up 45 mins      0.4%    36.2 MB / 8 GB',
          'b284e311f621   worker-queue       Up 3 hours      3.8%    88.0 MB / 8 GB',
        ],
      },
      downloadOptions: [
        {
          platform: 'macOS (Apple Silicon)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/dockpulse/releases/download/v2.4.2/DockPulse-2.4.2-arm64.dmg',
          filename: 'DockPulse-2.4.2-arm64.dmg',
          size: '8.4 MB',
          version: 'v2.4.2',
          isPrimary: true,
          sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        },
        {
          platform: 'macOS (Intel)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/dockpulse/releases/download/v2.4.2/DockPulse-2.4.2-x64.dmg',
          filename: 'DockPulse-2.4.2-x64.dmg',
          size: '9.1 MB',
          version: 'v2.4.2',
          sha256: '9a5c88b201a084c8a221f5be4f16955d81b8538202511413a2a62ff444cfa0f2',
        },
        {
          platform: 'Windows (x64 Installer)',
          type: 'installer',
          url: 'https://github.com/vitec-dev/dockpulse/releases/download/v2.4.2/DockPulse-Setup-2.4.2.exe',
          filename: 'DockPulse-Setup-2.4.2.exe',
          size: '7.8 MB',
          version: 'v2.4.2',
          sha256: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
        },
        {
          platform: 'Linux (.AppImage)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/dockpulse/releases/download/v2.4.2/DockPulse-2.4.2.AppImage',
          filename: 'DockPulse-2.4.2.AppImage',
          size: '11.2 MB',
          version: 'v2.4.2',
          sha256: '7d793037a0760186574b0282f2f435e7b1eef5774832a58a326f1b643153033f',
        },
        {
          platform: 'CLI / Homebrew',
          type: 'package',
          url: 'https://github.com/vitec-dev/dockpulse',
          command: 'brew install --cask vitec-dev/tap/dockpulse',
          version: 'v2.4.2',
        },
      ],
      githubUrl: 'https://github.com/vitec-dev/dockpulse',
      demoUrl: 'https://dockpulse.dev/demo',
      docsUrl: 'https://github.com/vitec-dev/dockpulse/wiki',
      changelog: [
        {
          version: 'v2.4.2',
          date: 'August 14, 2026',
          highlights: [
            'Added native Podman socket auto-detection on macOS Sequoia & Linux.',
            'Reduced idle polling wakeups by 40% with event-driven socket stream.',
            'Fixed log viewer auto-scroll behavior when selecting past text blocks.',
          ],
        },
        {
          version: 'v2.4.0',
          date: 'July 28, 2026',
          highlights: [
            'Multi-container batch pause & restart shortcuts.',
            'Customizable color tags for critical database services.',
          ],
        },
      ],
    },
    {
      id: 'git-peek',
      title: 'git-peek',
      tagline: 'Open any GitHub, GitLab, or remote git branch instantly in local VS Code.',
      category: 'CLI Tool',
      featured: true,
      badge: 'Trending CLI',
      version: 'v1.8.0',
      releaseDate: 'July 2026',
      license: 'Apache 2.0',
      starsCount: 3290,
      downloadCount: '92.1k+',
      iconName: 'Terminal',
      accentColor: 'emerald',
      shortDescription:
        'Fetch and explore any remote GitHub repository, pull request, or commit in your favorite local editor within 3 seconds, without polluting your workspace directory.',
      fullOverview:
        'git-peek uses an ephemeral sparse-clone mechanism and RAM disk caching to download only what you need to read the code. It boots your default editor (VS Code, Cursor, Zed, Sublime, Neovim) in a sandboxed temporary directory, and automatically cleans up upon exit.',
      problemStatement:
        'Cloning large repositories just to review a 10-line PR or inspect an open-source library clutters your hard drive and wastes gigabytes of bandwidth.',
      solutionStatement:
        'A single command `git-peek <repo-or-pr-url>` streams the files into a temporary sandbox and launches your IDE in seconds.',
      techStack: ['Node.js', 'TypeScript', 'Go CLI helper', 'Git API'],
      installCommand: 'npm install -g @vitec/git-peek',
      features: [
        {
          title: '3-Second Instant Launch',
          description:
            'Uses shallow sparse checkout to stream code directly into your editor without waiting for deep git histories.',
          iconName: 'Zap',
        },
        {
          title: 'Zero Workspace Clutter',
          description:
            'Automatically runs in OS temporary storage and safely cleans up cached artifacts when your editor window closes.',
          iconName: 'Trash2',
        },
        {
          title: 'Pull Request & Branch Aware',
          description:
            'Accepts full GitHub PR URLs, branch names, commit hashes, or shorthand `owner/repo` syntax.',
          iconName: 'GitPullRequest',
        },
        {
          title: 'Universal Editor Support',
          description:
            'Seamless integration with VS Code, Cursor, Zed, Neovim, IntelliJ, and Sublime Text.',
          iconName: 'Code2',
        },
      ],
      previewType: 'terminal',
      previewDetails: {
        heading: 'Interactive Terminal Session',
        subheading: 'Opening a pull request from a remote repo',
        codeSnippet: '$ git-peek https://github.com/vercel/next.js/pull/68420\n\n[1/3] ⚡ Fetching PR diff metadata...\n[2/3] 📦 Streaming sparse tree (14 files changed, 280 KB)...\n[3/3] 🚀 Launching Cursor IDE in sandbox (/tmp/git-peek-68420)... Done in 1.4s!\n\n✨ Press Ctrl+C in this terminal when finished to auto-clean temporary files.',
      },
      downloadOptions: [
        {
          platform: 'npm Package',
          type: 'package',
          url: 'https://www.npmjs.com/package/@vitec/git-peek',
          command: 'npm install -g @vitec/git-peek',
          version: 'v1.8.0',
          isPrimary: true,
        },
        {
          platform: 'CLI / Homebrew',
          type: 'package',
          url: 'https://github.com/vitec-dev/git-peek',
          command: 'brew install vitec-dev/tap/git-peek',
          version: 'v1.8.0',
        },
        {
          platform: 'macOS (Apple Silicon)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/git-peek/releases/download/v1.8.0/git-peek-darwin-arm64.tar.gz',
          filename: 'git-peek-darwin-arm64.tar.gz',
          size: '4.2 MB',
          version: 'v1.8.0',
          sha256: 'f87b1c3125e98192080a718b52fae0050800b73c4155a8a478148b598b0fef8b',
        },
        {
          platform: 'Linux (.deb)',
          type: 'installer',
          url: 'https://github.com/vitec-dev/git-peek/releases/download/v1.8.0/git-peek_1.8.0_amd64.deb',
          filename: 'git-peek_1.8.0_amd64.deb',
          size: '4.8 MB',
          version: 'v1.8.0',
          sha256: '2a49b6b84bb87265a6e60b1cfecf0d0e704db35fa9e0b82f059ab69c9ff99a9b',
        },
      ],
      githubUrl: 'https://github.com/vitec-dev/git-peek',
      changelog: [
        {
          version: 'v1.8.0',
          date: 'July 19, 2026',
          highlights: [
            'Native support for Zed and Cursor IDE auto-detection.',
            'Support for private GitHub Enterprise repositories using SSH Agent credentials.',
          ],
        },
      ],
    },
    {
      id: 'palettecraft',
      title: 'PaletteCraft',
      tagline: 'Accessible color system generator & WCAG APCA contrast validator for web designers.',
      category: 'Web App',
      featured: true,
      badge: 'Web Utility',
      version: 'v3.1.0',
      releaseDate: 'June 2026',
      license: 'MIT License',
      starsCount: 890,
      downloadCount: '45k users/mo',
      iconName: 'Palette',
      accentColor: 'indigo',
      shortDescription:
        'A browser-based color palette studio that exports mathematically calibrated Tailwind CSS v4 variables, OKLCH scales, and accessible color pairings in 1 click.',
      fullOverview:
        'PaletteCraft generates perceptually uniform color palettes based on modern OKLCH color spaces. It automatically checks WCAG 2.1 AA/AAA and APCA contrast ratios for text and background combinations, exports production-ready CSS custom properties and Tailwind tokens, and simulates 8 color vision deficiency modes.',
      problemStatement:
        'Traditional HSL and RGB color pickers produce uneven perceived brightness across hues, making accessible dark and light UI palettes tedious to build.',
      solutionStatement:
        'Perceptual OKLCH lightness curves paired with live UI components and instant multi-format token export.',
      techStack: ['React', 'Vite', 'OKLCH Color Math', 'Tailwind CSS', 'TypeScript'],
      features: [
        {
          title: 'Perceptually Uniform OKLCH',
          description:
            'Generates consistent lightness steps across yellow, blue, red, and cyan without dark mud or blinding peaks.',
          iconName: 'Sliders',
        },
        {
          title: 'WCAG & APCA Contrast Matrix',
          description:
            'Calculates exact contrast ratings across all foreground/background shades simultaneously with instant pass/fail chips.',
          iconName: 'ShieldCheck',
        },
        {
          title: 'Instant Code Export',
          description:
            'Export to Tailwind v4 @theme, CSS variables, CSS-in-JS tokens, or Figma Design Tokens JSON.',
          iconName: 'Download',
        },
        {
          title: 'Live UI Preview Testing',
          description:
            'Test your generated palette on realistic buttons, inputs, alerts, badges, and full dashboard mockups in real-time.',
          iconName: 'Eye',
        },
      ],
      previewType: 'ui',
      previewDetails: {
        heading: 'PaletteCraft Token Generator',
        subheading: 'Generating 50-950 scale with APCA contrast guarantees',
        sampleOutput: [
          '50:  oklch(0.98 0.012 245.2)  /* AA Pass on Dark */',
          '100: oklch(0.94 0.035 246.8)  /* AA Pass on Dark */',
          '500: oklch(0.58 0.198 252.1)  /* Brand Primary */',
          '600: oklch(0.49 0.215 253.4)  /* Hover State */',
          '900: oklch(0.24 0.082 254.8)  /* AAA Pass on Light */',
          '950: oklch(0.16 0.054 255.1)  /* Ultra Dark Surface */',
        ],
      },
      downloadOptions: [
        {
          platform: 'Live Web App',
          type: 'web',
          url: 'https://palettecraft.vitec.dev',
          version: 'v3.1.0',
          isPrimary: true,
        },
        {
          platform: 'npm Package',
          type: 'package',
          url: 'https://www.npmjs.com/package/@vitec/palettecraft-core',
          command: 'npm install @vitec/palettecraft-core',
          version: 'v3.1.0',
        },
      ],
      githubUrl: 'https://github.com/vitec-dev/palettecraft',
      demoUrl: 'https://palettecraft.vitec.dev',
      changelog: [
        {
          version: 'v3.1.0',
          date: 'June 30, 2026',
          highlights: [
            'Added Tailwind CSS v4 CSS-first theme configuration export.',
            'Added Color Blindness simulation filters for Deuteranopia and Protanopia.',
          ],
        },
      ],
    },
    {
      id: 'fast-diff-ts',
      title: 'fast-diff-ts',
      tagline: 'Ultra-fast Myers & patience diff engine with line-level tokenization for TypeScript.',
      category: 'Developer Library',
      featured: false,
      badge: 'Zero-Dependency Lib',
      version: 'v1.4.3',
      releaseDate: 'May 2026',
      license: 'MIT License',
      starsCount: 650,
      downloadCount: '180k/mo',
      iconName: 'Layers',
      accentColor: 'amber',
      shortDescription:
        'Zero-dependency diffing algorithm for text, markdown, JSON, and AST trees. 4x faster than standard diff implementations with sub-millisecond AST comparing.',
      fullOverview:
        'fast-diff-ts is an optimized implementation of the Myers and Patience diff algorithms written in clean, modern TypeScript. Designed specifically for browser and server runtimes where large textual diffs need to be calculated without freezing the main event loop.',
      problemStatement:
        'Most JavaScript diff libraries date back to 2015, allocate millions of intermediate objects, and cause noticeable UI stutter during real-time typing.',
      solutionStatement:
        'Typed Array memory buffers and bitmask optimizations that compute text diffs in under 2 milliseconds for 10,000-line files.',
      techStack: ['TypeScript', 'Node.js', 'WASM Option', 'Benchmarked with Vitest'],
      installCommand: 'npm install fast-diff-ts',
      features: [
        {
          title: 'Zero Dependencies & Tree-Shakeable',
          description:
            'Compressed bundle size of only 1.8 KB minified and gzipped, with 100% test coverage.',
          iconName: 'Package',
        },
        {
          title: 'Sub-Millisecond Execution',
          description:
            'Utilizes Int32Array vector buffers for linear space complexity during edit distance graphs.',
          iconName: 'Cpu',
        },
        {
          title: 'Semantic Word & Character Tokens',
          description:
            'Generates clean inline change highlights without jagged character-level splits.',
          iconName: 'FileText',
        },
      ],
      previewType: 'code',
      previewDetails: {
        heading: 'Quick Usage Example',
        subheading: 'Compute line and inline token diffs in TypeScript',
        codeSnippet: `import { diffLines, diffWords } from 'fast-diff-ts';

const oldText = 'const timeout = 3000;\\nfetchData();';
const newText = 'const timeout = 5000;\\nawait fetchData();';

// Compute differences with sub-millisecond performance
const result = diffLines(oldText, newText, {
  ignoreWhitespace: false,
  wordLevelRefinement: true,
});

console.log(result.summary);
// => { additions: 2, deletions: 2, durationMs: 0.18 }`,
      },
      downloadOptions: [
        {
          platform: 'npm Package',
          type: 'package',
          url: 'https://www.npmjs.com/package/fast-diff-ts',
          command: 'npm install fast-diff-ts',
          version: 'v1.4.3',
          isPrimary: true,
        },
        {
          platform: 'GitHub Release',
          type: 'package',
          url: 'https://github.com/vitec-dev/fast-diff-ts/releases/tag/v1.4.3',
          version: 'v1.4.3',
        },
      ],
      githubUrl: 'https://github.com/vitec-dev/fast-diff-ts',
      changelog: [
        {
          version: 'v1.4.3',
          date: 'May 12, 2026',
          highlights: [
            'Added optional web-worker wrapper for non-blocking UI background threads.',
            'Improved patience diff heuristic for large structured JSON objects.',
          ],
        },
      ],
    },
    {
      id: 'keyvault-cli',
      title: 'KeyVault CLI',
      tagline: 'End-to-end encrypted local secret manager for development .env files.',
      category: 'CLI Tool',
      featured: false,
      badge: 'Security',
      version: 'v1.1.2',
      releaseDate: 'April 2026',
      license: 'GPL-3.0',
      starsCount: 420,
      downloadCount: '14.2k+',
      iconName: 'KeyRound',
      accentColor: 'rose',
      shortDescription:
        'Encrypt, sync, and inject environment variables across your team using age/AES-256-GCM without exposing raw secrets to cloud SaaS vendors.',
      fullOverview:
        'KeyVault CLI enables developer teams to store encrypted `.env.vault` files right in git repositories. Secrets can only be decrypted locally with team member age public keys or master hardware YubiKeys.',
      problemStatement:
        'Sharing `.env` files over Slack or relying on expensive cloud secret managers adds security vulnerabilities and deployment friction.',
      solutionStatement:
        'Zero-trust encryption directly in your repo: `keyvault run -- npm start` decrypts secrets in-memory only.',
      techStack: ['Go', 'age encryption', 'AES-256-GCM', 'Cross-Platform'],
      installCommand: 'curl -fsSL https://keyvault.dev/install.sh | bash',
      features: [
        {
          title: 'Memory-Only Secret Injection',
          description:
            'Executes child processes with injected environment variables without writing unencrypted files to disk.',
          iconName: 'Lock',
        },
        {
          title: 'Git-Safe Encrypted Vaults',
          description:
            'Commit `.env.vault` safely to public or private git repositories using asymmetric age cryptography.',
          iconName: 'Shield',
        },
      ],
      previewType: 'terminal',
      previewDetails: {
        heading: 'KeyVault Secret Injection',
        subheading: 'Run commands with encrypted secrets in-memory',
        codeSnippet: `$ keyvault set STRIPE_SECRET_KEY sk_live_...\n[ok] Encrypted with 3 team recipient keys.\n\n$ keyvault run -- npm run dev\n[keyvault] Decrypting 12 secrets in-memory...\n[app] Server started on http://localhost:3000 (0 disk writes)`,
      },
      downloadOptions: [
        {
          platform: 'CLI / Homebrew',
          type: 'package',
          url: 'https://github.com/vitec-dev/keyvault-cli',
          command: 'brew install vitec-dev/tap/keyvault',
          version: 'v1.1.2',
          isPrimary: true,
        },
        {
          platform: 'macOS (Apple Silicon)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/keyvault-cli/releases/download/v1.1.2/keyvault-darwin-arm64.tar.gz',
          filename: 'keyvault-darwin-arm64.tar.gz',
          size: '3.6 MB',
          version: 'v1.1.2',
          sha256: '918fae1208cc5a9e334a1005fa9191d84bca1184a7e93010b42f654210984812',
        },
        {
          platform: 'Linux (.deb)',
          type: 'installer',
          url: 'https://github.com/vitec-dev/keyvault-cli/releases/download/v1.1.2/keyvault_1.1.2_amd64.deb',
          filename: 'keyvault_1.1.2_amd64.deb',
          size: '3.9 MB',
          version: 'v1.1.2',
          sha256: '8872bcae9910a76201b2289410ea89b41a7e2891901198541a87b54210abcf91',
        },
        {
          platform: 'Windows (Portable)',
          type: 'binary',
          url: 'https://github.com/vitec-dev/keyvault-cli/releases/download/v1.1.2/keyvault-windows-amd64.zip',
          filename: 'keyvault-windows-amd64.zip',
          size: '4.1 MB',
          version: 'v1.1.2',
          sha256: '109ba418ca8018e47b201a0984ba10245a6c8e310084711823901a8764201099',
        },
      ],
      githubUrl: 'https://github.com/vitec-dev/keyvault-cli',
      changelog: [
        {
          version: 'v1.1.2',
          date: 'April 22, 2026',
          highlights: [
            'Added YubiKey hardware token PIV unlock support.',
            'Added diff command to check differences between encrypted environments.',
          ],
        },
      ],
    },
  ],
};
