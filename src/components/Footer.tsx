import React from 'react';
import { DeveloperProfile } from '../types';
import { Github, Linkedin, Mail, Heart, Sparkles, ArrowUp } from 'lucide-react';

interface FooterProps {
  profile: DeveloperProfile;
  onOpenDonation: () => void;
}

export const Footer: React.FC<FooterProps> = ({ profile, onOpenDonation }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="main-footer"
      className="mt-20 border-t py-12 transition-colors"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-500">
        <div className="space-y-1 text-center md:text-left">
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            {profile.name} — Open Source & Software Portfolio
          </p>
          <p className="text-slate-400">
            @2026 - ViTec - Nedeljko Pejasinovic
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            id="footer-github"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            id="footer-linkedin"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <button
            id="footer-sponsor-btn"
            onClick={onOpenDonation}
            className="text-rose-600 dark:text-rose-400 hover:underline flex items-center gap-1 cursor-pointer font-medium"
          >
            <Heart className="w-3 h-3 fill-rose-500/20" />
            <span>Support</span>
          </button>
          <button
            id="footer-scroll-top-btn"
            onClick={scrollToTop}
            className="p-2 rounded-lg border app-card hover:border-slate-400 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
            title="Scroll to top"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
