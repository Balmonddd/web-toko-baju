import CollectionsSidebar from "../components/CollectionsSidebar";
import ProductGrid from "../components/ProductGrid";

function Collections() {
  return (
    <main className="pt-32 pb-20 px-8 max-w-[1600px] mx-auto">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
        <div className="max-w-xl">
          <h1 className="text-5xl md:text-7xl font-headline leading-[0.9] tracking-tighter mb-4">
            The Seasonal Edit
          </h1>
          <p className="text-on-surface-variant font-body text-sm tracking-wide leading-relaxed">
            A curated collection of essential silhouettes, meticulously crafted
            for the modern individual. Quality over quantity, always.
          </p>
        </div>
        <div className="flex items-center gap-8 self-end">
          <div className="relative group">
            <button className="flex items-center gap-2 text-xs font-label tracking-widest uppercase pb-1 border-b border-outline-variant/40">
              Sort by: Featured
              <span className="material-symbols-outlined text-[16px]">
                expand_more
              </span>
            </button>
          </div>
          <div className="text-xs font-label tracking-widest text-on-surface-variant/60 uppercase">
            Showing 24 Results
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-16">
        <CollectionsSidebar />
        <ProductGrid />
      </div>
    </main>
  );
}

export default Collections;
