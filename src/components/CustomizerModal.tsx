import React, { useState } from 'react';
import { PortfolioData } from '../types';
import { X, Check, Copy, Settings, RefreshCw, Sparkles, Download } from 'lucide-react';

interface CustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: PortfolioData;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  isOpen,
  onClose,
  data,
  onSave,
  onReset,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'donation' | 'json'>('profile');
  const [formData, setFormData] = useState<PortfolioData>(data);
  const [copiedJson, setCopiedJson] = useState(false);

  if (!isOpen) return null;

  const handleProfileChange = (field: string, val: string) => {
    setFormData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: val,
      },
    }));
  };

  const handleDonationChange = (field: string, val: string) => {
    setFormData((prev) => ({
      ...prev,
      donation: {
        ...prev.donation,
        [field]: val,
      },
    }));
  };

  const handleSaveAndApply = () => {
    onSave(formData);
    onClose();
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(formData, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div
      id="customizer-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="customizer-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl rounded-2xl p-6 sm:p-7 shadow-2xl border app-card max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Portfolio Settings & Exporter</h2>
            <p className="text-xs text-slate-500">
              Customize your profile, contact links, and export for GitHub Pages hosting.
            </p>
          </div>
        </div>

        {/* Tab buttons */}
        <div className="flex items-center gap-2 border-b mb-6 pb-2" style={{ borderColor: 'var(--border-color)' }}>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Basic Profile & Socials
          </button>
          <button
            onClick={() => setActiveTab('donation')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'donation'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Donation & Payments
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              activeTab === 'json'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Export JSON
          </button>
        </div>

        {/* Tab 1: Profile */}
        {activeTab === 'profile' && (
          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold block mb-1">Your Full Name</label>
                <input
                  type="text"
                  value={formData.profile.name}
                  onChange={(e) => handleProfileChange('name', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Primary Email</label>
                <input
                  type="email"
                  value={formData.profile.email}
                  onChange={(e) => handleProfileChange('email', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="font-semibold block mb-1">GitHub URL</label>
                <input
                  type="text"
                  value={formData.profile.github}
                  onChange={(e) => handleProfileChange('github', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={formData.profile.linkedin}
                  onChange={(e) => handleProfileChange('linkedin', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="font-semibold block mb-1">Tagline</label>
              <input
                type="text"
                value={formData.profile.tagline}
                onChange={(e) => handleProfileChange('tagline', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">Role & Experience Summary</label>
              <input
                type="text"
                value={formData.profile.role || ''}
                onChange={(e) => handleProfileChange('role', e.target.value)}
                placeholder="e.g. Experienced with all popular platforms..."
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">Bio</label>
              <textarea
                rows={3}
                value={formData.profile.bio}
                onChange={(e) => handleProfileChange('bio', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* Tab 2: Donation */}
        {activeTab === 'donation' && (
          <div className="space-y-4 text-xs">
            <div>
              <label className="font-semibold block mb-1">Buy Me a Coffee Link / URL</label>
              <input
                type="text"
                value={formData.donation.buyMeACoffeeUrl || ''}
                onChange={(e) => handleDonationChange('buyMeACoffeeUrl', e.target.value)}
                placeholder="https://buymeacoffee.com/yourname"
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">PayPal.me Link / URL</label>
              <input
                type="text"
                value={formData.donation.paypalUrl || ''}
                onChange={(e) => handleDonationChange('paypalUrl', e.target.value)}
                placeholder="https://paypal.me/yourname"
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">Stripe Payment Link</label>
              <input
                type="text"
                value={formData.donation.stripePaymentUrl || ''}
                onChange={(e) => handleDonationChange('stripePaymentUrl', e.target.value)}
                placeholder="https://buy.stripe.com/..."
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="font-semibold block mb-1">GitHub Sponsors Link</label>
              <input
                type="text"
                value={formData.donation.githubSponsorsUrl || ''}
                onChange={(e) => handleDonationChange('githubSponsorsUrl', e.target.value)}
                placeholder="https://github.com/sponsors/yourname"
                className="w-full px-3 py-2 rounded-lg border app-card focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>
        )}

        {/* Tab 3: JSON Export */}
        {activeTab === 'json' && (
          <div className="space-y-3">
            <p className="text-xs text-slate-500">
              Copy this JSON configuration to easily paste it into `src/data/portfolioData.ts` or replace your static content when hosting on GitHub Pages.
            </p>
            <div className="relative">
              <pre className="p-4 rounded-xl font-mono text-[11px] max-h-60 overflow-y-auto bg-slate-950 text-slate-200 border border-slate-800">
                <code>{JSON.stringify(formData, null, 2)}</code>
              </pre>
              <button
                onClick={handleCopyJson}
                className="absolute top-2 right-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-sans text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow"
              >
                {copiedJson ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedJson ? 'Copied' : 'Copy JSON'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-8 pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border-color)' }}>
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-500 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset to Defaults</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl border text-xs font-semibold app-card hover:border-slate-400 cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveAndApply}
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow transition-colors cursor-pointer"
            >
              Apply Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
