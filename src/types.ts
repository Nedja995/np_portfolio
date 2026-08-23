export type ThemeMode = 'system' | 'light' | 'dark' | 'lightblue' | 'lightgrey';

export interface DeveloperProfile {
  name: string;
  tagline: string;
  role: string;
  location: string;
  bio: string;
  avatarUrl?: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  website?: string;
  statusBadge: {
    text: string;
    available: boolean;
  };
  skills: string[];
}

export interface ProductFeature {
  title: string;
  description: string;
  iconName: string;
}

export interface DownloadOption {
  platform: 'macOS (Apple Silicon)' | 'macOS (Intel)' | 'Windows (x64 Installer)' | 'Windows (Portable)' | 'Linux (.deb)' | 'Linux (.AppImage)' | 'CLI / Homebrew' | 'npm Package' | 'Docker Image' | 'Live Web App';
  type: 'binary' | 'package' | 'web' | 'installer';
  url: string;
  filename?: string;
  size?: string;
  version?: string;
  isPrimary?: boolean;
  command?: string;
  sha256?: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  highlights: string[];
}

export interface Product {
  id: string;
  title: string;
  tagline: string;
  category: 'Desktop App' | 'CLI Tool' | 'Web App' | 'Developer Library' | 'System Utility';
  shortDescription: string;
  fullOverview: string;
  problemStatement?: string;
  solutionStatement?: string;
  featured: boolean;
  version: string;
  releaseDate: string;
  license: string;
  starsCount: number;
  downloadCount: string;
  badge?: string;
  iconName: string;
  accentColor: string;
  techStack: string[];
  features: ProductFeature[];
  installCommand?: string;
  downloadOptions: DownloadOption[];
  githubUrl: string;
  demoUrl?: string;
  docsUrl?: string;
  changelog: ChangelogItem[];
  previewType: 'terminal' | 'ui' | 'code';
  previewDetails: {
    heading: string;
    subheading: string;
    codeSnippet?: string;
    sampleOutput?: string[];
  };
}

export interface DonationConfig {
  buyMeACoffeeUsername?: string;
  buyMeACoffeeUrl?: string;
  paypalUsername?: string;
  paypalUrl?: string;
  stripePaymentUrl?: string;
  githubSponsorsUrl?: string;
  kofiUrl?: string;
  customMessage?: string;
  tiers: {
    amount: number;
    title: string;
    description: string;
    popular?: boolean;
  }[];
}

export interface PortfolioData {
  profile: DeveloperProfile;
  products: Product[];
  donation: DonationConfig;
}
