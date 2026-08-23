import React from 'react';
import { DonationConfig } from '../types';
import { Heart, Coffee, DollarSign, CreditCard, Github, Sparkles } from 'lucide-react';

interface DonationSectionProps {
  donation: DonationConfig;
  onOpenModal: () => void;
}

export const DonationSection: React.FC<DonationSectionProps> = ({
  donation,
  onOpenModal,
}) => {
  return (
    <section
      id="portfolio-donation-section"
      className="my-16 p-6 sm:p-8 rounded-3xl border relative overflow-hidden app-card"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border-color)',
      }}
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900/60">
            <Heart className="w-3.5 h-3.5 fill-rose-500/30" />
            <span>Open Source Financial Backing</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
            Support Independent Open-Source Software
          </h2>
          <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {donation.customMessage ||
              'Every tool showcased here is completely free. Backing through Stripe, PayPal, or Buy Me a Coffee funds server costs and continuous development.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
          {donation.buyMeACoffeeUrl && (
            <a
              id="donate-section-bmac"
              href={donation.buyMeACoffeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs shadow-sm transition-transform hover:scale-105"
            >
              <Coffee className="w-4 h-4" />
              <span>Buy Me a Coffee</span>
            </a>
          )}

          {donation.paypalUrl && (
            <a
              id="donate-section-paypal"
              href={donation.paypalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-transform hover:scale-105"
            >
              <DollarSign className="w-4 h-4" />
              <span>PayPal</span>
            </a>
          )}

          {donation.stripePaymentUrl && (
            <a
              id="donate-section-stripe"
              href={donation.stripePaymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-sm transition-transform hover:scale-105"
            >
              <CreditCard className="w-4 h-4" />
              <span>Stripe</span>
            </a>
          )}

          <button
            id="donate-section-modal-trigger"
            onClick={onOpenModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-bold text-xs transition-colors app-card hover:border-slate-400 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-rose-500" />
            <span>More Options</span>
          </button>
        </div>
      </div>
    </section>
  );
};
