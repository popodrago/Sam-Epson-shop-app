import React, { useState } from 'react';
import { ArrowRight, Printer, Cpu, Scan, Zap, Cog, Disc, Cable, Monitor, Droplet, Wrench, Box } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useLanguage } from '../../contexts/LanguageContext';
import { Product } from '../../types';

interface CategoryGridProps {
  products?: Product[];
  isLoading?: boolean;
  onSelectCategory: (catId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({
  products = [],
  isLoading = false,
  onSelectCategory,
}) => {
  const { t } = useLanguage();
  const [failedUrls, setFailedUrls] = useState<Set<string>>(() => new Set());

  const handleImageError = (url: string) => {
    setFailedUrls((prev) => {
      if (prev.has(url)) return prev;
      const next = new Set(prev);
      next.add(url);
      return next;
    });
  };

  const getCategoryIcon = (id: string, sizeClass = 'w-5 h-5') => {
    switch (id) {
      case 'printheads':
        return <Printer className={`${sizeClass} text-amber-400`} />;
      case 'mainboards':
        return <Cpu className={`${sizeClass} text-amber-400`} />;
      case 'sensors':
        return <Scan className={`${sizeClass} text-amber-400`} />;
      case 'power-supplies':
        return <Zap className={`${sizeClass} text-amber-400`} />;
      case 'control-boards':
        return <Cpu className={`${sizeClass} text-amber-400`} />;
      case 'motors':
        return <Cog className={`${sizeClass} text-amber-400`} />;
      case 'rollers':
        return <Disc className={`${sizeClass} text-amber-400`} />;
      case 'cables':
        return <Cable className={`${sizeClass} text-amber-400`} />;
      case 'display-panels':
        return <Monitor className={`${sizeClass} text-amber-400`} />;
      case 'ink-systems':
        return <Droplet className={`${sizeClass} text-amber-400`} />;
      case 'maintenance-kits':
        return <Wrench className={`${sizeClass} text-amber-400`} />;
      default:
        return <Box className={`${sizeClass} text-amber-400`} />;
    }
  };

  return (
    <section className="bg-white dark:bg-slate-950 transition-colors py-12 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200 dark:border-slate-800 gap-2">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
              COMPONENTS CATALOGUE
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
              {t('section.popularCategories')}
            </h2>
          </div>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Click any component category to filter compatible parts
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {CATEGORIES.map((cat) => {
            // Find attached products matching this category
            const catProducts = products.filter((p) => {
              if (!p.categoryId) return false;
              const pCat = p.categoryId.toLowerCase().trim();
              const targetCat = cat.id.toLowerCase().trim();
              return pCat === targetCat || pCat.includes(targetCat) || targetCat.includes(pCat);
            });

            // Extract valid, non-failed sample product image URLs from attached products
            const sampleProductImages = catProducts
              .flatMap((p) => p.images || [])
              .filter(
                (url) =>
                  typeof url === 'string' &&
                  url.trim().length > 0 &&
                  !failedUrls.has(url)
              );

            // Deduplicate sample image URLs
            const uniqueSampleImages = Array.from(new Set(sampleProductImages));

            // Only display actual attached product images — never demo stock photos
            const displayImage = uniqueSampleImages.length > 0 ? uniqueSampleImages[0] : null;

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/80 transition-all cursor-pointer shadow-xs hover:shadow-xl flex flex-col justify-between"
              >
                {/* Top Image Container displaying real attached product samples only */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  {isLoading && products.length === 0 ? (
                    <div className="w-full h-full bg-slate-200 dark:bg-slate-800 animate-pulse flex items-center justify-center">
                      {getCategoryIcon(cat.id, 'w-8 h-8 opacity-40')}
                    </div>
                  ) : displayImage ? (
                    <img
                      src={displayImage}
                      alt={cat.name}
                      onError={() => handleImageError(displayImage)}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-950 flex flex-col items-center justify-center gap-2 text-slate-400">
                      {getCategoryIcon(cat.id, 'w-9 h-9 opacity-70')}
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        {catProducts.length > 0 ? 'No image attached' : 'No parts yet'}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none"></div>

                  <div className="absolute top-2.5 left-2.5 p-2 rounded-lg bg-slate-950/80 border border-amber-500/30 backdrop-blur-xs shadow-xs">
                    {getCategoryIcon(cat.id)}
                  </div>

                  {/* Attached Products Count Badge */}
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow-xs">
                    {isLoading && products.length === 0
                      ? '...'
                      : catProducts.length > 0
                        ? `${catProducts.length} ${catProducts.length === 1 ? 'Part' : 'Parts'}`
                        : `${cat.subcategories.length} Types`}
                  </span>

                  {/* Attached Product Image Samples Strip */}
                  {uniqueSampleImages.length > 0 && (
                    <div className="absolute bottom-2 left-2 flex items-center gap-1.5 z-10 bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg border border-amber-500/30 shadow-lg">
                      <span className="text-[9px] font-mono font-bold text-amber-400 uppercase tracking-wider mr-0.5">
                        Samples:
                      </span>
                      <div className="flex items-center -space-x-1">
                        {uniqueSampleImages.slice(0, 3).map((imgUrl, idx) => (
                          <img
                            key={imgUrl}
                            src={imgUrl}
                            alt={`Sample ${idx + 1}`}
                            onError={() => handleImageError(imgUrl)}
                            className="w-6 h-6 rounded-md object-cover border border-amber-400/60 shadow-xs bg-slate-900 shrink-0"
                          />
                        ))}
                      </div>
                      {uniqueSampleImages.length > 3 && (
                        <span className="text-[9px] font-mono font-bold text-amber-300 ml-0.5">
                          +{uniqueSampleImages.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                {/* Bottom Details Bar */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white group-hover:text-amber-500 transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-sans line-clamp-1 mt-0.5">
                      {cat.subcategories.map((s) => s.name).join(' • ')}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono font-bold text-amber-600 dark:text-amber-400">
                    <span>Explore {cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
