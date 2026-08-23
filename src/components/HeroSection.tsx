import React, { useState } from 'react';
import { DeveloperProfile } from '../types';
import {
  Github,
  Linkedin,
  Mail,
  Twitter,
  MapPin,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  Search,
  SlidersHorizontal,
} from 'lucide-react';

interface HeroSectionProps {
  profile: DeveloperProfile;
  searchTerm: string;
  onSearchChange: (val: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  categories: string[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  searchTerm,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  categories,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section id="portfolio-hero-section" className="pt-8 pb-10">
      {/* Profile Intro Card */}
      <div
        className="p-6 sm:p-8 rounded-3xl border mb-10 transition-all app-card shadow-sm"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            {/* Status availability badge */}
            {profile.statusBadge && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>{profile.statusBadge.text}</span>
              </div>
            )}

            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                {profile.name}
              </h1>
              <p className="text-base sm:text-lg font-medium text-blue-600 dark:text-blue-400">
                {profile.tagline}
              </p>
              {profile.role && (
                <p className="text-sm sm:text-base font-medium text-slate-700 dark:text-slate-300 mt-1">
                  {profile.role}
                </p>
              )}
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {profile.bio}
            </p>

            {/* Location & Skills list */}
            <div className="flex items-center gap-4 text-xs text-slate-500 flex-wrap">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {profile.location}
              </span>
            </div>

            {/* Tech tag pills */}
            <div className="flex items-center gap-1.5 flex-wrap pt-1">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="text-xs px-2.5 py-1 rounded-lg font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Direct Social & Connect Action Buttons */}
          <div className="flex flex-col gap-2.5 w-full md:w-auto shrink-0 pt-2 md:pt-0">
            <a
              id="hero-github-btn"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-xs transition-all app-card hover:border-slate-400 shadow-sm"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Profile</span>
              <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
            </a>

            <a
              id="hero-linkedin-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border font-semibold text-xs transition-all app-card hover:border-slate-400 shadow-sm"
            >
              <Linkedin className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span>LinkedIn Profile</span>
              <ExternalLink className="w-3 h-3 text-slate-400 ml-auto" />
            </a>

            <button
              id="hero-copy-email-action"
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs transition-colors shadow-sm cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Email Copied!</span>
                </>
              ) : (
                <>
                  <Mail className="w-4 h-4" />
                  <span>{profile.email}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar for Products */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Software & Products</h2>
            <p className="text-xs text-slate-500">
              Open source utilities, native apps, and developer toolkits.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="product-search-input"
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products, stack, features..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500/20 app-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`cat-filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => onSelectCategory(cat)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl border whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'app-card hover:border-slate-400 text-slate-600 dark:text-slate-400'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
