import React, { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { ThemeMode, DeveloperProfile } from '../types';
import {
  Sun,
  Moon,
  Laptop,
  Heart,
  Github,
  Linkedin,
  Mail,
  Check,
  Copy,
  ChevronDown,
  Sparkles,
  ArrowLeft,
  Settings,
} from 'lucide-react';

interface HeaderProps {
  profile: DeveloperProfile;
  activeProductId: string | null;
  onNavigateHome: () => void;
  onOpenDonation: () => void;
  onOpenCustomizer?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  profile,
  activeProductId,
  onNavigateHome,
  onOpenDonation,
  onOpenCustomizer,
}) => {
  const { themeMode, setThemeMode, resolvedTheme } = useTheme();
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  const themeOptions: { mode: ThemeMode; label: string; icon: React.ReactNode; colorPreview: string }[] = [
    {
      mode: 'system',
      label: 'System Auto',
      icon: <Laptop className="w-4 h-4" />,
      colorPreview: 'bg-slate-400',
    },
    {
      mode: 'light',
      label: 'Clean Light',
      icon: <Sun className="w-4 h-4 text-amber-500" />,
      colorPreview: 'bg-white border border-slate-300',
    },
    {
      mode: 'dark',
      label: 'Midnight Dark',
      icon: <Moon className="w-4 h-4 text-indigo-400" />,
      colorPreview: 'bg-slate-900 border border-slate-700',
    },
    {
      mode: 'lightblue',
      label: 'Nordic Light Blue',
      icon: <Sparkles className="w-4 h-4 text-sky-500" />,
      colorPreview: 'bg-sky-100 border border-sky-300',
    },
    {
      mode: 'lightgrey',
      label: 'Editorial Light Grey',
      icon: <span className="w-4 h-4 rounded-full bg-zinc-300 inline-block" />,
      colorPreview: 'bg-zinc-200 border border-zinc-400',
    },
  ];

  return (
    <header
      id="main-header"
      className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200 border-b"
      style={{
        backgroundColor: 'var(--bg-primary)',
        borderColor: 'var(--border-color)',
        opacity: 0.98,
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand / Back button */}
        <div className="flex items-center gap-3">
          {activeProductId ? (
            <button
              id="header-back-button"
              onClick={onNavigateHome}
              className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg transition-colors app-card hover:border-slate-400 cursor-pointer"
              aria-label="Back to all products"
            >
              <ArrowLeft className="w-4 h-4 text-slate-500" />
              <span>All Products</span>
            </button>
          ) : (
            <a
              id="header-brand-logo"
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome();
              }}
              className="flex items-center gap-2.5 font-bold tracking-tight text-base sm:text-lg group"
            >
              <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white shadow-sm bg-gradient-to-br from-blue-600 to-indigo-600 group-hover:scale-105 transition-transform">
                {profile.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <span className="leading-tight font-semibold tracking-tight">{profile.name}</span>
                <span className="text-[11px] leading-tight text-slate-500 font-normal hidden sm:inline-block">
                  Portfolio & Products
                </span>
              </div>
            </a>
          )}
        </div>

        {/* Right Actions: Socials, Theme Switcher, Support Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick social links */}
          <div className="hidden md:flex items-center gap-1 border-r pr-3" style={{ borderColor: 'var(--border-color)' }}>
            <a
              id="header-github-link"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              id="header-linkedin-link"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <button
              id="header-copy-email-btn"
              onClick={handleCopyEmail}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative cursor-pointer"
              title={copiedEmail ? 'Email Copied!' : `Copy Email: ${profile.email}`}
              aria-label="Copy Email"
            >
              {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Mail className="w-4 h-4" />}
            </button>
          </div>

          {/* Theme Dropdown Selector */}
          <div className="relative" ref={dropdownRef}>
            <button
              id="header-theme-selector-btn"
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer app-card hover:border-slate-400"
              aria-expanded={themeDropdownOpen}
              aria-label="Change theme"
            >
              {resolvedTheme === 'dark' && <Moon className="w-3.5 h-3.5 text-indigo-400" />}
              {resolvedTheme === 'light' && <Sun className="w-3.5 h-3.5 text-amber-500" />}
              {resolvedTheme === 'lightblue' && <Sparkles className="w-3.5 h-3.5 text-sky-500" />}
              {resolvedTheme === 'lightgrey' && <span className="w-3.5 h-3.5 rounded-full bg-zinc-400 inline-block" />}
              <span className="hidden sm:inline capitalize">
                {themeMode === 'system' ? 'Auto' : themeMode}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {themeDropdownOpen && (
              <div
                id="header-theme-dropdown-menu"
                className="absolute right-0 mt-2 w-52 rounded-xl shadow-xl border py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150 app-card"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="px-3 py-1 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                  Select Theme
                </div>
                {themeOptions.map((opt) => {
                  const isSelected = themeMode === opt.mode;
                  return (
                    <button
                      key={opt.mode}
                      id={`theme-opt-${opt.mode}`}
                      onClick={() => {
                        setThemeMode(opt.mode);
                        setThemeDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-medium transition-colors cursor-pointer text-left ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 font-semibold'
                          : 'hover:bg-slate-100 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`w-3.5 h-3.5 rounded-full ${opt.colorPreview}`} />
                        <span>{opt.label}</span>
                      </div>
                      {isSelected && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Support / Donate button */}
          <button
            id="header-support-btn"
            onClick={onOpenDonation}
            className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-sm transition-all hover:shadow cursor-pointer"
            aria-label="Support or Donate"
          >
            <Heart className="w-3.5 h-3.5 fill-white/80" />
            <span>Sponsor</span>
          </button>

          {/* Optional Profile Customizer / JSON Export button */}
          {onOpenCustomizer && (
            <button
              id="header-customizer-btn"
              onClick={onOpenCustomizer}
              className="p-1.5 rounded-lg border text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors app-card cursor-pointer"
              title="Edit Profile & Export JSON for GitHub Pages"
              aria-label="Customize Portfolio"
            >
              <Settings className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
