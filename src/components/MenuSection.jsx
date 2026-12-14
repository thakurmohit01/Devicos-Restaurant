import React, { useState, useMemo } from 'react';
import { FileDown, Leaf, Sparkles } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';

function DietaryBadge({ isVeg }) {
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      aria-label={isVeg ? 'Vegetarian dish' : 'Non-Vegetarian dish'}
      className={`inline-flex items-center justify-center w-4 h-4 rounded-[3px] border-[1.5px] shrink-0 mt-1 ${
        isVeg ? 'border-emerald-500 bg-emerald-500/10' : 'border-rose-500 bg-rose-500/10'
      }`}
    >
      <span
        className={`w-2 h-2 rounded-full ${isVeg ? 'bg-emerald-500' : 'bg-rose-500'}`}
      />
    </span>
  );
}

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);
  const [vegOnly, setVegOnly] = useState(false);
  const [pdfNotice, setPdfNotice] = useState(false);

  const filteredDishes = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = item.category === activeCategory;
      const matchesDiet = vegOnly ? item.isVeg : true;
      return matchesCategory && matchesDiet;
    });
  }, [activeCategory, vegOnly]);

  return (
    <section id="menu" className="py-20 sm:py-28 bg-[#0F0D0C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Veg Only Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.28em] text-[#C9A45C] font-semibold">
              Curated Flavors • Mall Road Kitchen &amp; Bar
            </span>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F5EFE6]">
              Interactive Dining &amp; Bar Menu
            </h2>
            <p className="mt-3 max-w-2xl text-[#B8AFA6] text-base">
              Explore signature highlights across our tandoor, multi-cuisine kitchen, and D Lounge Bar.
              Vegan &amp; mild-spice customizations are gladly prepared upon request.
            </p>
          </div>

          {/* Live Veg Only Toggle + Legend */}
          <div className="flex flex-wrap items-center gap-4 self-start lg:self-end">
            <div className="flex items-center gap-3 text-xs text-[#B8AFA6] bg-[#181412] border border-[#C9A45C]/15 px-3.5 py-2.5 rounded-xl">
              <span className="inline-flex items-center gap-1.5">
                <DietaryBadge isVeg={true} />
                <span className="mt-0.5">Veg</span>
              </span>
              <span className="text-[#C9A45C]/30">|</span>
              <span className="inline-flex items-center gap-1.5">
                <DietaryBadge isVeg={false} />
                <span className="mt-0.5">Non-Veg</span>
              </span>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={vegOnly}
              onClick={() => setVegOnly((prev) => !prev)}
              className={`inline-flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all duration-200 ${
                vegOnly
                  ? 'bg-emerald-950/60 border-emerald-500/60 text-emerald-300'
                  : 'bg-[#181412] border-[#C9A45C]/25 text-[#F5EFE6] hover:border-[#C9A45C]/50'
              }`}
            >
              <Leaf className={`w-4 h-4 ${vegOnly ? 'text-emerald-400' : 'text-[#B8AFA6]'}`} />
              <span className="text-sm font-medium">Veg Only</span>
              <span
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  vegOnly ? 'bg-emerald-500' : 'bg-[#2E2723]'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    vegOnly ? 'translate-x-4' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          className="mt-10 flex items-center gap-2.5 overflow-x-auto pb-3 no-scrollbar"
          role="tablist"
          aria-label="Menu Categories"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`whitespace-nowrap px-5 py-3 rounded-full text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#C9A45C] text-[#0F0D0C] border-[#C9A45C] shadow-gold'
                    : 'bg-[#181412] text-[#B8AFA6] border-[#C9A45C]/20 hover:text-[#F5EFE6] hover:border-[#C9A45C]/45'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Dish Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="p-5 sm:p-6 rounded-2xl bg-[#181412] border border-[#C9A45C]/15 hover:border-[#C9A45C]/40 transition-all duration-200 flex items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <DietaryBadge isVeg={dish.isVeg} />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F5EFE6]">
                      {dish.name}
                    </h3>
                    {dish.badge && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#C9A45C]/15 text-[#C9A45C] border border-[#C9A45C]/30">
                        <Sparkles className="w-2.5 h-2.5" />
                        {dish.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm text-[#B8AFA6] leading-relaxed">
                    {dish.description}
                  </p>
                </div>
              </div>

              <div className="text-right shrink-0 pl-2">
                <span className="font-serif text-lg sm:text-xl font-bold text-[#C9A45C]">
                  ₹{dish.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note + Secondary Download PDF Menu CTA */}
        <div className="mt-12 pt-8 border-t border-[#C9A45C]/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#B8AFA6] text-center sm:text-left">
            * Prices are in Indian Rupees (₹); government taxes applicable as per norms. Inform your
            server of any food allergies or vegan preferences.
          </p>

          <div className="flex flex-col items-center sm:items-end gap-2 shrink-0">
            <a
              href="#full-menu-pdf"
              onClick={(e) => {
                e.preventDefault();
                setPdfNotice(true);
                setTimeout(() => setPdfNotice(false), 4000);
              }}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#C9A45C]/45 hover:border-[#C9A45C] bg-[#181412] hover:bg-[#211C19] text-sm font-semibold text-[#F5EFE6] hover:text-[#C9A45C] transition-all"
            >
              <FileDown className="w-4 h-4 text-[#C9A45C]" />
              <span>Download Full PDF Menu</span>
            </a>
            {pdfNotice && (
              <span className="text-xs text-[#C9A45C]">
                PDF menu link placeholder — drop your print PDF into <code className="text-[#F5EFE6]">/public/menu.pdf</code> to activate.
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
