import React from 'react';
import { ArrowRight, Printer, Cpu, Scan, Zap, Cog, Disc, Cable, Monitor, Droplet, Wrench, Box } from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { useLanguage } from '../../contexts/LanguageContext';
import { Product } from '../../types';

interface CategoryGridProps {
  products?: Product[];
  onSelectCategory: (catId: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ products = [], onSelectCategory }) => {
  const { t } = useLanguage();

  const getFallbackCategoryImage = (id: string) => {
    switch (id) {
      case 'printheads':
        return 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&q=80&w=800';
      case 'mainboards':
        return 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800';
      case 'sensors':
        return 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800';
      case 'power-supplies':
        return 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&q=80&w=800';
      case 'control-boards':
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800';
      case 'motors':
        return 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=800';
      case 'rollers':
        return 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800';
      case 'cables':
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800';
      case 'display-panels':
        return 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800';
      case 'ink-systems':
        return 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&q=80&w=800';
      case 'maintenance-kits':
        return 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800';
      default:
        return 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800';
    }
  };

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'printheads':
        return <Printer className="w-5 h-5 text-amber-400" />;
      case 'mainboards':
        return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'sensors':
        return <Scan className="w-5 h-5 text-amber-400" />;
      case 'power-supplies':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'control-boards':
        return <Cpu className="w-5 h-5 text-amber-400" />;
      case 'motors':
        return <Cog className="w-5 h-5 text-amber-400" />;
      case 'rollers':
        return <Disc className="w-5 h-5 text-amber-400" />;
      case 'cables':
        return <Cable className="w-5 h-5 text-amber-400" />;
      case 'display-panels':
        return <Monitor className="w-5 h-5 text-amber-400" />;
      case 'ink-systems':
        return <Droplet className="w-5 h-5 text-amber-400" />;
      case 'maintenance-kits':
        return <Wrench className="w-5 h-5 text-amber-400" />;
      default:
        return <Box className="w-5 h-5 text-amber-400" />;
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

            // Extract valid sample product image URLs from attached products
            const sampleProductImages = catProducts
              .flatMap((p) => p.images || [])
              .filter((url) => typeof url === 'string' && url.trim().length > 0);

            // Deduplicate sample image URLs
            const uniqueSampleImages = Array.from(new Set(sampleProductImages));

            // Determine main display image: attached product image if available, else fallback
            const displayImage =
              uniqueSampleImages.length > 0
                ? uniqueSampleImages[0]
                : getFallbackCategoryImage(cat.id);

            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group relative rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500/80 transition-all cursor-pointer shadow-xs hover:shadow-xl flex flex-col justify-between"
              >
                {/* Bright, Clear Top Image Container displaying attached product samples */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
                  <img
                    src={displayImage}
                    alt={cat.name}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = getFallbackCategoryImage(cat.id);
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>

                  <div className="absolute top-2.5 left-2.5 p-2 rounded-lg bg-slate-950/80 border border-amber-500/30 backdrop-blur-xs shadow-xs">
                    {getCategoryIcon(cat.id)}
                  </div>

                  {/* Attached Products Count Badge */}
                  <span className="absolute top-2.5 right-2.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500 text-slate-950 px-2 py-0.5 rounded shadow-xs">
                    {catProducts.length > 0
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
                            key={idx}
                            src={imgUrl}
                            alt={`Sample ${idx + 1}`}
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

