import React, { useState } from 'react';
import { Product, DonationConfig } from '../types';
import { IconRenderer } from './IconRenderer';
import {
  ArrowLeft,
  Download,
  Github,
  ExternalLink,
  Star,
  Tag,
  Calendar,
  Shield,
  Copy,
  Check,
  Terminal,
  Heart,
  Sparkles,
  Share2,
  FileDown,
  Layers,
  Zap,
  Coffee,
  DollarSign,
  CreditCard,
  ChevronDown,
  Info,
} from 'lucide-react';

interface ProductShowcaseProps {
  product: Product;
  donation: DonationConfig;
  onBack: () => void;
  onOpenDonation: () => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  product,
  donation,
  onBack,
  onOpenDonation,
}) => {
  const [copiedInstall, setCopiedInstall] = useState(false);
  const [copiedSha256, setCopiedSha256] = useState<string | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [selectedDownloadPlatform, setSelectedDownloadPlatform] = useState<string>(() => {
    const primary = product.downloadOptions.find((d) => d.isPrimary) || product.downloadOptions[0];
    return primary ? primary.platform : '';
  });

  const selectedDownload =
    product.downloadOptions.find((d) => d.platform === selectedDownloadPlatform) ||
    product.downloadOptions[0];

  const handleCopyInstall = () => {
    const cmd = selectedDownload?.command || product.installCommand;
    if (cmd) {
      navigator.clipboard.writeText(cmd);
      setCopiedInstall(true);
      setTimeout(() => setCopiedInstall(false), 2000);
    }
  };

  const handleCopySha = (sha: string) => {
    navigator.clipboard.writeText(sha);
    setCopiedSha256(sha);
    setTimeout(() => setCopiedSha256(null), 2000);
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  return (
    <article id={`product-showcase-${product.id}`} className="py-8 max-w-5xl mx-auto px-4 sm:px-6">
      {/* Top Breadcrumbs & Back bar */}
      <div className="flex items-center justify-between gap-4 mb-8 pb-4 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <button
          id="product-back-btn"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all products</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            id="product-share-btn"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors app-card hover:border-slate-400 cursor-pointer"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copiedShare ? 'Link Copied' : 'Share'}</span>
          </button>

          <a
            id="product-github-top-btn"
            href={product.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors app-card hover:border-slate-400"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>

      {/* Hero Header Section */}
      <section id="product-hero-header" className="mb-10">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-color)',
              }}
            >
              <IconRenderer name={product.iconName} className="w-8 h-8 sm:w-10 sm:h-10 text-blue-600 dark:text-blue-400" />
            </div>

            <div>
              <div className="flex items-center gap-2.5 flex-wrap mb-1.5">
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  {product.title}
                </h1>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  {product.version}
                </span>
                {product.badge && (
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {product.badge}
                  </span>
                )}
              </div>

              <p className="text-base sm:text-lg font-medium text-slate-700 dark:text-slate-200 mb-3 max-w-2xl">
                {product.tagline}
              </p>

              {/* Metadata chips */}
              <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                <span className="flex items-center gap-1.5">
                  <Tag className="w-3.5 h-3.5 text-slate-400" />
                  {product.category}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  Released {product.releaseDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-slate-400" />
                  {product.license}
                </span>
                {product.starsCount > 0 && (
                  <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    {product.starsCount.toLocaleString()} Stars
                  </span>
                )}
                <span className="text-slate-600 dark:text-slate-300 font-medium">
                  {product.downloadCount} downloads
                </span>
              </div>
            </div>
          </div>

          {/* Quick Action CTA Card */}
          <div
            className="flex flex-col gap-2.5 p-4 rounded-xl border shrink-0 sm:min-w-[260px] app-card shadow-sm"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-color)',
            }}
          >
            {selectedDownload && (
              <a
                id="hero-primary-download-btn"
                href={selectedDownload.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                <span>
                  Download for {selectedDownload.platform.split(' ')[0]}
                </span>
              </a>
            )}

            {product.demoUrl && (
              <a
                id="hero-live-demo-btn"
                href={product.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg border font-medium text-xs transition-colors app-card hover:border-slate-400"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open Live Demo</span>
              </a>
            )}

            <button
              id="hero-donate-trigger-btn"
              onClick={onOpenDonation}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 font-medium text-xs hover:bg-rose-100 dark:hover:bg-rose-900/50 transition-colors cursor-pointer"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-500/30" />
              <span>Sponsor this Project</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quick Terminal / Install Command Strip if available */}
      {(selectedDownload?.command || product.installCommand) && (
        <section id="product-quick-install-banner" className="mb-10">
          <div
            className="p-4 rounded-xl border font-mono text-xs sm:text-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-inner"
            style={{
              backgroundColor: 'var(--terminal-bg)',
              color: 'var(--terminal-text)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-center gap-2 overflow-hidden w-full">
              <span className="text-emerald-400 font-bold select-none">$</span>
              <span className="truncate text-slate-200">
                {selectedDownload?.command || product.installCommand}
              </span>
            </div>
            <button
              id="copy-install-command-btn"
              onClick={handleCopyInstall}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-sans text-xs font-semibold shrink-0 transition-colors cursor-pointer border border-slate-700"
              title="Copy installation command"
            >
              {copiedInstall ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Command</span>
                </>
              )}
            </button>
          </div>
        </section>
      )}

      {/* Interactive Simulated Preview / Terminal Showcase */}
      <section id="product-preview-sandbox" className="mb-12">
        <div
          className="rounded-2xl border overflow-hidden shadow-lg"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
          }}
        >
          {/* Mock Window Top Bar */}
          <div
            className="px-4 py-3 border-b flex items-center justify-between gap-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs font-mono text-slate-500 font-medium ml-2">
                {product.previewDetails.heading}
              </span>
            </div>
            <span className="text-[11px] text-slate-400 hidden sm:inline-block">
              {product.previewDetails.subheading}
            </span>
          </div>

          {/* Body Content */}
          <div className="p-5 sm:p-6 font-mono text-xs sm:text-sm overflow-x-auto bg-slate-950 text-slate-100">
            {product.previewType === 'code' && product.previewDetails.codeSnippet && (
              <pre className="text-emerald-300 leading-relaxed whitespace-pre-wrap">
                <code>{product.previewDetails.codeSnippet}</code>
              </pre>
            )}

            {product.previewType === 'terminal' && (
              <div className="space-y-2">
                {product.previewDetails.codeSnippet ? (
                  <pre className="text-sky-300 leading-relaxed whitespace-pre-wrap">
                    <code>{product.previewDetails.codeSnippet}</code>
                  </pre>
                ) : (
                  product.previewDetails.sampleOutput?.map((line, idx) => (
                    <div key={idx} className="text-slate-300 font-mono text-xs">
                      {line}
                    </div>
                  ))
                )}
              </div>
            )}

            {product.previewType === 'ui' && (
              <div className="space-y-2">
                {product.previewDetails.sampleOutput?.map((line, idx) => (
                  <div
                    key={idx}
                    className={`font-mono text-xs sm:text-sm py-1 border-b border-slate-800/80 ${
                      idx === 0 ? 'text-slate-400 font-bold uppercase tracking-wider' : 'text-slate-200'
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Overview & Problem/Solution Grid */}
      <section id="product-overview-narrative" className="mb-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight mb-3">About {product.title}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              {product.fullOverview}
            </p>
          </div>

          {(product.problemStatement || product.solutionStatement) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.problemStatement && (
                <div
                  className="p-4 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">
                    The Problem
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {product.problemStatement}
                  </p>
                </div>
              )}

              {product.solutionStatement && (
                <div
                  className="p-4 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                    The Solution
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {product.solutionStatement}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sidebar: Tech Stack & Details */}
        <div
          className="p-5 rounded-2xl border space-y-5 h-fit app-card"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
          }}
        >
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Technologies & Architecture
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {product.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t space-y-2.5 text-xs" style={{ borderColor: 'var(--border-color)' }}>
            <div className="flex justify-between">
              <span className="text-slate-400">License</span>
              <span className="font-semibold">{product.license}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Latest Release</span>
              <span className="font-semibold">{product.version}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Source Code</span>
              <a
                href={product.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 font-semibold hover:underline inline-flex items-center gap-1"
              >
                <span>GitHub Repo</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section id="product-key-features" className="mb-12">
        <h2 className="text-xl font-bold tracking-tight mb-6">Key Features & Architecture</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {product.features.map((feat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl border transition-all app-card"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-color)',
              }}
            >
              <div className="flex items-center gap-3 mb-2.5">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                  }}
                >
                  <IconRenderer name={feat.iconName || 'Zap'} className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="font-bold text-sm">{feat.title}</h3>
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {feat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Downloads & Release Artifacts Matrix */}
      <section id="product-downloads-matrix" className="mb-12">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Downloads & Release Artifacts</h2>
            <p className="text-xs text-slate-500">
              Direct GitHub release binaries and package manager instructions.
            </p>
          </div>
          <a
            id="view-all-github-releases-btn"
            href={`${product.githubUrl}/releases`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
          >
            <span>All GitHub Releases</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div
          className="rounded-2xl border overflow-hidden divide-y app-card"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-color)',
          }}
        >
          {product.downloadOptions.map((opt, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-bold text-sm">{opt.platform}</span>
                  {opt.isPrimary && (
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">
                      Recommended
                    </span>
                  )}
                  {opt.size && (
                    <span className="text-xs font-mono text-slate-400">({opt.size})</span>
                  )}
                </div>

                {opt.filename && (
                  <p className="text-xs font-mono text-slate-500 truncate max-w-md">
                    {opt.filename}
                  </p>
                )}

                {opt.command && (
                  <div className="flex items-center gap-2 pt-1 font-mono text-xs text-slate-600 dark:text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{opt.command}</span>
                  </div>
                )}

                {opt.sha256 && (
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span>SHA-256: {opt.sha256.substring(0, 16)}...</span>
                    <button
                      onClick={() => handleCopySha(opt.sha256!)}
                      className="text-blue-500 hover:underline cursor-pointer"
                      title="Copy full SHA256"
                    >
                      {copiedSha256 === opt.sha256 ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {opt.command ? (
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(opt.command!);
                      setCopiedInstall(true);
                      setTimeout(() => setCopiedInstall(false), 2000);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold transition-colors app-card hover:border-slate-400 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>Copy Command</span>
                  </button>
                ) : (
                  <a
                    id={`download-artifact-${idx}`}
                    href={opt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Changelog & Release Notes */}
      {product.changelog && product.changelog.length > 0 && (
        <section id="product-changelog-section" className="mb-12">
          <h2 className="text-xl font-bold tracking-tight mb-4">Changelog & Updates</h2>
          <div className="space-y-4">
            {product.changelog.map((log, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl border app-card"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-color)',
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sm px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800">
                      {log.version}
                    </span>
                    <span className="text-xs text-slate-400">{log.date}</span>
                  </div>
                </div>
                <ul className="space-y-1.5 list-disc list-inside text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {log.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="pl-1">
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Product-Level Donation & Sponsorship Callout */}
      <section
        id="product-donation-callout"
        className="p-6 sm:p-8 rounded-2xl border text-center relative overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <div className="max-w-xl mx-auto space-y-4">
          <div className="w-12 h-12 rounded-full mx-auto flex items-center justify-center bg-rose-100 dark:bg-rose-950 text-rose-600 dark:text-rose-400">
            <Heart className="w-6 h-6 fill-rose-500/20" />
          </div>

          <h3 className="text-xl font-bold tracking-tight">
            Support the Development of {product.title}
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {product.title} is free and open source. Your contributions fund code signing certificates, continuous testing runners, and ongoing maintenance.
          </p>

          {/* Quick 1-click donation buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
            {donation.buyMeACoffeeUrl && (
              <a
                id="product-donate-bmac"
                href={donation.buyMeACoffeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs shadow-sm transition-all hover:scale-105"
              >
                <Coffee className="w-4 h-4" />
                <span>Buy Me a Coffee</span>
              </a>
            )}

            {donation.paypalUrl && (
              <a
                id="product-donate-paypal"
                href={donation.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all hover:scale-105"
              >
                <DollarSign className="w-4 h-4" />
                <span>PayPal Donation</span>
              </a>
            )}

            {donation.stripePaymentUrl && (
              <a
                id="product-donate-stripe"
                href={donation.stripePaymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-all hover:scale-105"
              >
                <CreditCard className="w-4 h-4" />
                <span>Stripe Tip Jar</span>
              </a>
            )}

            {donation.githubSponsorsUrl && (
              <a
                id="product-donate-github"
                href={donation.githubSponsorsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border bg-slate-900 text-white font-bold text-xs shadow-sm transition-all hover:scale-105"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Sponsors</span>
              </a>
            )}
          </div>
        </div>
      </section>
    </article>
  );
};
