import React, { useState } from 'react';
import { DonationConfig } from '../types';
import {
  X,
  Heart,
  Coffee,
  DollarSign,
  CreditCard,
  Github,
  Check,
  Copy,
  ExternalLink,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  donation: DonationConfig;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  donation,
}) => {
  const [selectedService, setSelectedService] = useState<'bmac' | 'paypal' | 'stripe' | 'github' | 'crypto'>('bmac');
  const [selectedAmount, setSelectedAmount] = useState<number>(5);
  const [copiedCrypto, setCopiedCrypto] = useState<string | null>(null);

  if (!isOpen) return null;

  const cryptoAddresses = {
    ETH: '0x71C...4982aF9c8e1',
    BTC: 'bc1q9...83klj234m',
    SOL: '4k3Dy...83Jkwlq',
  };

  const handleCopyCrypto = (coin: string, addr: string) => {
    navigator.clipboard.writeText(addr);
    setCopiedCrypto(coin);
    setTimeout(() => setCopiedCrypto(null), 2000);
  };

  return (
    <div
      id="donation-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="donation-modal-dialog"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-2xl p-6 sm:p-7 shadow-2xl border app-card max-h-[90vh] overflow-y-auto"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-color)',
        }}
      >
        {/* Close Button */}
        <button
          id="close-donation-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <Heart className="w-5 h-5 fill-rose-500/20" />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">Support My Work</h2>
            <p className="text-xs text-slate-500">
              Open source software fueled by coffee & community backing
            </p>
          </div>
        </div>

        {/* Custom Message */}
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
          {donation.customMessage ||
            'All products and tools are 100% free and open-source. Your contribution keeps them independent, maintained, and ad-free.'}
        </p>

        {/* Preset Support Tiers */}
        <div className="mb-6">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
            Select a Support Tier
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {donation.tiers.map((tier) => {
              const isSelected = selectedAmount === tier.amount;
              return (
                <button
                  key={tier.amount}
                  id={`tier-select-${tier.amount}`}
                  onClick={() => setSelectedAmount(tier.amount)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/50 dark:bg-blue-950/40 ring-2 ring-blue-500/20'
                      : 'hover:border-slate-300 dark:hover:border-slate-700 app-card'
                  }`}
                >
                  {tier.popular && (
                    <span className="absolute -top-2 right-2 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded-full bg-rose-500 text-white">
                      Popular
                    </span>
                  )}
                  <div className="text-base font-extrabold">${tier.amount}</div>
                  <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {tier.title}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Payment / Donation Methods Tabs */}
        <div className="space-y-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Choose Payment Method
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <button
              id="method-bmac-btn"
              onClick={() => setSelectedService('bmac')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedService === 'bmac'
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                  : 'app-card hover:border-slate-400'
              }`}
            >
              <Coffee className="w-4 h-4 text-amber-500" />
              <span>BuyMeACoffee</span>
            </button>

            <button
              id="method-paypal-btn"
              onClick={() => setSelectedService('paypal')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedService === 'paypal'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30 text-blue-800 dark:text-blue-300'
                  : 'app-card hover:border-slate-400'
              }`}
            >
              <DollarSign className="w-4 h-4 text-blue-500" />
              <span>PayPal</span>
            </button>

            <button
              id="method-stripe-btn"
              onClick={() => setSelectedService('stripe')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedService === 'stripe'
                  ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300'
                  : 'app-card hover:border-slate-400'
              }`}
            >
              <CreditCard className="w-4 h-4 text-indigo-500" />
              <span>Stripe</span>
            </button>

            <button
              id="method-github-btn"
              onClick={() => setSelectedService('github')}
              className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 text-xs font-semibold transition-all cursor-pointer ${
                selectedService === 'github'
                  ? 'border-slate-500 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white'
                  : 'app-card hover:border-slate-400'
              }`}
            >
              <Github className="w-4 h-4" />
              <span>Sponsors</span>
            </button>
          </div>

          {/* Action container depending on selected service */}
          <div
            className="p-4 rounded-xl border mt-3"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-color)',
            }}
          >
            {selectedService === 'bmac' && (
              <div className="space-y-3 text-center">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Quickly tip ${selectedAmount} via Buy Me a Coffee (Supports Apple Pay, Google Pay, Cards).
                </p>
                <a
                  id="bmac-checkout-link"
                  href={donation.buyMeACoffeeUrl || 'https://buymeacoffee.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-sm shadow transition-transform hover:scale-[1.02]"
                >
                  <Coffee className="w-4 h-4" />
                  <span>Support ${selectedAmount} on Buy Me a Coffee</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {selectedService === 'paypal' && (
              <div className="space-y-3 text-center">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Send a one-time donation of ${selectedAmount} via PayPal.me or PayPal balance.
                </p>
                <a
                  id="paypal-checkout-link"
                  href={donation.paypalUrl || 'https://paypal.me'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow transition-transform hover:scale-[1.02]"
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Donate ${selectedAmount} via PayPal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {selectedService === 'stripe' && (
              <div className="space-y-3 text-center">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Direct credit/debit card donation securely handled by Stripe.
                </p>
                <a
                  id="stripe-checkout-link"
                  href={donation.stripePaymentUrl || 'https://stripe.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow transition-transform hover:scale-[1.02]"
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Tip via Stripe Checkout</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            {selectedService === 'github' && (
              <div className="space-y-3 text-center">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Support monthly or one-time through GitHub Sponsors with 0% payment fees.
                </p>
                <a
                  id="github-checkout-link"
                  href={donation.githubSponsorsUrl || 'https://github.com/sponsors'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-black text-white font-bold text-sm shadow transition-transform hover:scale-[1.02]"
                >
                  <Github className="w-4 h-4" />
                  <span>Sponsor on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Security & Gratitude Note */}
        <div className="mt-6 pt-4 border-t flex items-center justify-between text-[11px] text-slate-400" style={{ borderColor: 'var(--border-color)' }}>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Secure 256-bit payment redirection</span>
          </div>
          <span>Thank you for your support!</span>
        </div>
      </div>
    </div>
  );
};
