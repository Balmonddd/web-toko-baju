import { useState } from "react";

const categories = [
  { name: "Outerwear", count: "12", active: true },
  { name: "Knitwear", count: "08", active: false },
  { name: "Tailoring", count: "15", active: false },
  { name: "Accessories", count: "21", active: false },
];

const sizes = ["XS", "S", "M", "L", "XL"];

const palette = [
  { color: "#1b1c19", active: true },
  { color: "#e4e2dd", active: false },
  { color: "#556157", active: false },
  { color: "#9e7f48", active: false },
];

function CollectionsSidebar() {
  const [activeSize, setActiveSize] = useState("S");
  const [activeColor, setActiveColor] = useState("#1b1c19");
  const [activeCategory, setActiveCategory] = useState("Outerwear");

  return (
    <aside className="w-full md:w-64 flex-shrink-0 space-y-12">
      {/* Category */}
      <section>
        <h3 className="text-xs font-label tracking-[0.2rem] uppercase mb-6 text-on-surface/80">
          Category
        </h3>
        <ul className="space-y-4">
          {categories.map((cat) => (
            <li key={cat.name}>
              <button
                onClick={() => setActiveCategory(cat.name)}
                className={`text-sm font-body hover:opacity-60 transition-all flex justify-between w-full text-left ${
                  activeCategory === cat.name
                    ? "text-primary"
                    : "text-on-surface-variant/70 hover:opacity-100"
                }`}
              >
                {cat.name}
                <span className="text-[10px] opacity-40">{cat.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      {/* Size */}
      <section>
        <h3 className="text-xs font-label tracking-[0.2rem] uppercase mb-6 text-on-surface/80">
          Size
        </h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => setActiveSize(size)}
              className={`w-10 h-10 flex items-center justify-center text-[10px] font-label transition-colors ${
                activeSize === size
                  ? "bg-primary text-on-primary"
                  : "border border-outline-variant/20 hover:border-primary"
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </section>

      {/* Palette */}
      <section>
        <h3 className="text-xs font-label tracking-[0.2rem] uppercase mb-6 text-on-surface/80">
          Palette
        </h3>
        <div className="flex gap-3">
          {palette.map((p) => (
            <button
              key={p.color}
              onClick={() => setActiveColor(p.color)}
              className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${
                activeColor === p.color
                  ? "ring-offset-2 ring-1 ring-primary"
                  : ""
              }`}
              style={{ backgroundColor: p.color }}
            />
          ))}
        </div>
      </section>

      {/* Price Range */}
      <section>
        <h3 className="text-xs font-label tracking-[0.2rem] uppercase mb-6 text-on-surface/80">
          Price Range
        </h3>
        <div className="h-[1px] w-full bg-outline-variant/30 relative">
          <div className="absolute h-[1px] bg-primary w-2/3 left-0"></div>
          <div className="absolute w-3 h-3 bg-primary rounded-full top-1/2 -translate-y-1/2 left-0"></div>
          <div className="absolute w-3 h-3 bg-primary rounded-full top-1/2 -translate-y-1/2 left-2/3"></div>
        </div>
        <div className="mt-4 flex justify-between text-[10px] font-label text-on-surface-variant uppercase tracking-widest">
          <span>$0</span>
          <span>$850</span>
        </div>
      </section>
    </aside>
  );
}

export default CollectionsSidebar;
