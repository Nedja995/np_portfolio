import React, { useState } from 'react';
import { Product } from '../types';
import { IconRenderer } from './IconRenderer';
import {
  Download,
  ExternalLink,
  Github,
  Star,
  ArrowRight,
  Terminal,
  Copy,
  Check,
  Zap,
} from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (productId: string) => void;
  onOpenDonation: () => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelect }) => {
  const [copiedCommand, setCopiedCommand] = useState(false);
  const primaryDownload = product.downloadOptions.find((d) => d.isPrimary) || product.downloadOptions[0];

  const handleCopyCommand = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (primaryDownload?.command || product.installCommand) {
      const cmd = primaryDownload?.command || product.installCommand || '';
      navigator.clipboard.writeText(cmd);
      setCopiedCommand(true);
      setTimeout(() => setCopiedCommand(false), 2000);
    }
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'Desktop App':
        return 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-800/60';
      case 'CLI Tool':
        return 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
      case 'Web App':
        return 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 border-indigo-200 dark:border-indigo-800/60';
      case 'Developer Library':
        return 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
      default:
        return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div
      id={`product-card-${product.id}`}
      onClick={() => onSelect(product.id)}
      className="group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 cursor-pointer app-card app-card-hover"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
      }}
    >
      {/* Top row: Category, Badge, Stats */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[11px] font-semibold tracking-wide uppercase px-2.5 py-0.5 rounded-full border ${getCategoryColor(
                product.category
              )}`}
            >
              {product.category}
            </span>
            {product.badge && (
              <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-slate-500">
            {product.starsCount > 0 && (
              <span className="flex items-center gap-1 font-medium" title={`${product.starsCount} GitHub stars`}>
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                {product.starsCount.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Title & Icon */}
        <div className="flex items-start gap-3.5 mb-3">
          <div
            className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 border transition-transform group-hover:scale-105"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            <IconRenderer name={product.iconName} className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              {product.title}
            </h3>
            <span className="text-xs font-mono text-slate-500">{product.version}</span>
          </div>
        </div>

        {/* Short Tagline & Elevator Pitch */}
        <p className="text-sm font-medium leading-snug mb-2 text-slate-800 dark:text-slate-200">
          {product.tagline}
        </p>
        <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Install / Run snippet if available */}
        {(primaryDownload?.command || product.installCommand) && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="mb-4 flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-xs font-mono border"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            <div className="flex items-center gap-1.5 overflow-hidden text-slate-700 dark:text-slate-300">
              <Terminal className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{primaryDownload?.command || product.installCommand}</span>
            </div>
            <button
              onClick={handleCopyCommand}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 transition-colors shrink-0 cursor-pointer"
              title="Copy Command"
              aria-label="Copy Command"
            >
              {copiedCommand ? (
                <Check className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        )}

        {/* Tech stack chips */}
        <div className="flex items-center gap-1.5 flex-wrap mb-5">
          {product.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[11px] px-2 py-0.5 rounded-md font-mono text-slate-500 bg-slate-100/80 dark:bg-slate-800/80"
            >
              {tech}
            </span>
          ))}
          {product.techStack.length > 4 && (
            <span className="text-[10px] text-slate-400">+{product.techStack.length - 4} more</span>
          )}
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="pt-3 border-t flex items-center justify-between gap-2" style={{ borderColor: 'var(--border-color)' }}>
        <div className="flex items-center gap-1.5">
          {primaryDownload && primaryDownload.type !== 'package' && (
            <a
              id={`card-download-${product.id}`}
              href={primaryDownload.url}
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-sm"
              title={`Download for ${primaryDownload.platform}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Get {primaryDownload.platform.split(' ')[0]}</span>
            </a>
          )}

          <a
            id={`card-github-${product.id}`}
            href={product.githubUrl}
            onClick={(e) => e.stopPropagation()}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="GitHub Repository"
            aria-label="GitHub Repository"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>

        <button
          id={`card-view-btn-${product.id}`}
          onClick={() => onSelect(product.id)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform"
        >
          <span>Presentation</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
