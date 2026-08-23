import React, { useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { initialPortfolioData } from './data/portfolioData';
import { PortfolioData, Product } from './types';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProductCard } from './components/ProductCard';
import { ProductShowcase } from './components/ProductShowcase';
import { DonationSection } from './components/DonationSection';
import { DonationModal } from './components/DonationModal';
import { CustomizerModal } from './components/CustomizerModal';
import { Footer } from './components/Footer';
import { PackageOpen, Sparkles, PlusCircle } from 'lucide-react';

const DATA_STORAGE_KEY = 'static_portfolio_custom_data_v1';

export function AppContent() {
  const [data, setData] = useState<PortfolioData>(initialPortfolioData);

  // Keep data in sync with portfolioData.ts updates
  useEffect(() => {
    setData(initialPortfolioData);
  }, []);

  const [activeProductId, setActiveProductId] = useState<string | null>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      if (hash.startsWith('#/product/')) {
        return hash.replace('#/product/', '');
      }
    }
    return null;
  });

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isDonationModalOpen, setIsDonationModalOpen] = useState<boolean>(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState<boolean>(false);

  // Synchronize hash routing with active product view
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/product/')) {
        const id = hash.replace('#/product/', '');
        setActiveProductId(id);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setActiveProductId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToProduct = (productId: string) => {
    window.location.hash = `#/product/${productId}`;
    setActiveProductId(productId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    window.location.hash = '#/';
    setActiveProductId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveData = (newData: PortfolioData) => {
    setData(newData);
    try {
      localStorage.setItem(DATA_STORAGE_KEY, JSON.stringify(newData));
    } catch {
      // Ignore
    }
  };

  const handleResetData = () => {
    setData(initialPortfolioData);
    try {
      localStorage.removeItem(DATA_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setIsCustomizerOpen(false);
  };

  // Extract unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    set.add('All');
    data.products.forEach((p) => set.add(p.category));
    return Array.from(set);
  }, [data.products]);

  // Filter products by search and category
  const filteredProducts = useMemo(() => {
    return data.products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchTerm.trim()) return true;

      const q = searchTerm.toLowerCase();
      const matchTitle = product.title.toLowerCase().includes(q);
      const matchTagline = product.tagline.toLowerCase().includes(q);
      const matchDesc = product.shortDescription.toLowerCase().includes(q);
      const matchTech = product.techStack.some((t) => t.toLowerCase().includes(q));

      return matchTitle || matchTagline || matchDesc || matchTech;
    });
  }, [data.products, selectedCategory, searchTerm]);

  const activeProduct = useMemo(() => {
    if (!activeProductId) return null;
    return data.products.find((p) => p.id === activeProductId) || null;
  }, [data.products, activeProductId]);

  return (
    <div className="min-h-screen flex flex-col app-bg app-text">
      {/* Top Header */}
      <Header
        profile={data.profile}
        activeProductId={activeProductId}
        onNavigateHome={navigateHome}
        onOpenDonation={() => setIsDonationModalOpen(true)}
        onOpenCustomizer={() => setIsCustomizerOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6">
        {activeProduct ? (
          /* Single Product Presentation View */
          <ProductShowcase
            product={activeProduct}
            donation={data.donation}
            onBack={navigateHome}
            onOpenDonation={() => setIsDonationModalOpen(true)}
          />
        ) : (
          /* Main Portfolio View */
          <>
            {/* Developer Bio & Info Section */}
            <HeroSection
              profile={data.profile}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              categories={categories}
            />

            {/* Products Grid */}
            <section id="products-catalog-section" className="py-6">
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onSelect={navigateToProduct}
                      onOpenDonation={() => setIsDonationModalOpen(true)}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="p-12 text-center rounded-2xl border app-card"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border-color)',
                  }}
                >
                  <PackageOpen className="w-12 h-12 mx-auto text-slate-400 mb-3" />
                  <h3 className="font-bold text-base mb-1">No software found</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                    No products matched your search "{searchTerm}". Try clearing your filter or searching for another term.
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('All');
                    }}
                    className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </section>

            {/* Financial Support / Donation Banner */}
            <DonationSection
              donation={data.donation}
              onOpenModal={() => setIsDonationModalOpen(true)}
            />
          </>
        )}
      </main>

      {/* Global Footer */}
      <Footer profile={data.profile} onOpenDonation={() => setIsDonationModalOpen(true)} />

      {/* Financial Support & Donation Modal */}
      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        donation={data.donation}
      />

      {/* Portfolio Config / Exporter Modal */}
      <CustomizerModal
        isOpen={isCustomizerOpen}
        onClose={() => setIsCustomizerOpen(false)}
        data={data}
        onSave={handleSaveData}
        onReset={handleResetData}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
