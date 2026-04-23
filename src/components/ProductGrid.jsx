import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const products = [
  {
    id: 1,
    name: "Structured Wool Overcoat",
    price: "$495.00",
    badge: null,
    offset: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAw6xgYE3KH2oP82ZfZK2MSOIkxwvLHvloHHkuTJ6QzaBsCtSaowJdL-clZa4qYimoWfwRsxgGfRNKM_5DNbW4oTkrSbJrVfhFW9kauCfoMxhOYBd6o3rqLeu8bUqXnuxtRdxPLCVWRafloMOPF9fzA16RNNyg7xrbVFhSLjmI2sUPW2uBrzKdF5ddAZUZieosOm4BLpC8lxQjzFTGxYxAMlS6ijzYKFTV6DJbYlyAhkeS2Fc5X0SaZoM_9fKy-McwOLuOcDUfbX_8",
  },
  {
    id: 2,
    name: "Heavyweight Silk Blend Tee",
    price: "$120.00",
    badge: null,
    offset: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDhpyE_avhMGmgPV_wd_0Va4DNLVg0qPfNrTz_coRDbLvXCVSgB7ym19D40SGmjgZOfaul2MxhWFnDFqTDxAiTmn7NnUTP2lCw3mNUPE74l3WX5--nX2EVA6fHvs_0xwOvf9w7b4j3mCUPYaHEkI2D4E1rIv-qRzEAUdzp9gR73FJ_kzZSHX1v9VtNwP0YEOOfh7AtqIC4-xMH9Rlnn5LZW89Vnqskp6sMB6afFBEJYUnBd_-ppjKeEGNFQ9aNxVULsfufc2U91DYA",
  },
  {
    id: 3,
    name: "Modern Tailored Trouser",
    price: "$240.00",
    badge: null,
    offset: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBV-smg3kgXh4C9wXL91bS9QjfhWuFFxSJ-weemXYfNSn2rhgXmodJslGI_ilK_mkORwsbAHuAFQhjTmxFTRqWMV40iUpWQHe9O5NfgzJ1U20cRsrJ9PIxC1V8wuIWkkESgHw-Awjw1LckVtbX9hsMZoZiJbB8wotE1LGEUgEidB-ZXmCq1mRxnwGbd3YpAxNfUIZg6DrFkw7S00s4enwOO5VLfvVCENVxyMo2HpexjhnPya9bQMp49i-4sKD1Dl5KR2xIf9-qu-bc",
  },
  {
    id: 4,
    name: "Raw Edge Indigo Jacket",
    price: "$310.00",
    badge: "New Arrival",
    offset: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbNegcXojghedxzjcTAkSgUATuU1pQZG2B5dhQbk7RPh6AOjuJNNuF8EngZWBJ47iAMSnIRVIQBg_M9-ko-9XruzNWaKaR4Ohw1K4FPVuYXfY_FI9KjC1-3CJ2zbggtUq-7hmrweEuRw-7yuDTiuPzP9zV_tRInLCs-CIEZLbmSHMjn17Gm_FIGGgzaabbv6W1WGq_1QstlFkRAJESGbBK6PyDq9XGM7NJ-tofysHoY7Nq6GnrI37S3PuJz5wSh46zcU3YlezeM",
  },
  {
    id: 5,
    name: "The Essential Poplin Shirt",
    price: "$185.00",
    badge: null,
    offset: true,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBytSsqq-bwT-StqTOyZmXqrfzuz8z16NLQoDC9pLPqPFIK3Z-HtFTqXatnuSJOYrdkXg7d4qbiq1ZprWrOt2UbOG3UcS7693sbNxaQmeLLt__amfprtli6WUWIHYv_Z-sy3BTwzCs8w9Qs1vWhxs5_4vQxCdsJds9FlccG_PkqUlxi7jHodXzaUc8w42YA_5aUDIXWeQZ8ugYw-UplqzFTc83ym8xuDU1fW3SwGBop9LMx1iQb60903gv7Z1hFvLpTNGMY6msBJTg",
  },
  {
    id: 6,
    name: "Box Calf Leather Tote",
    price: "$650.00",
    badge: null,
    offset: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAwz54jCoawLGms50CRn68lycFuo_dpx3pysfjjrmyJZwOIZBuN4YwxnuUe1UKm67Ih_yGm3uO8lK00_FHWHWDck3vEi7N3Q6fFHbFPrgY64edBAODD6p-bhBdf4o-yJsXVtjHqEKKY0iAZ3s1vx9U19zu60r6jlIW-IdVBHbxdTyQlKL7k4pfzWLaHwBrMQquXZ6eROxAo9coOqFYCZ2vk66iLMO8Se8ctO6JvCP3dVGvwj6pjtgx-kjHZL7cPSEG9KHqCwX0iUaM",
  },
];

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <div
      className={`group cursor-pointer ${product.offset ? "translate-y-8" : ""}`}
      onClick={() => {
        addToCart(product);
        navigate('/checkout');
      }}
    >
      <div className="aspect-[3/4] bg-surface-container-low overflow-hidden mb-6 relative">
        {product.badge && (
          <div className="absolute top-4 left-4 z-10 bg-surface px-3 py-1 text-[9px] font-label tracking-widest uppercase">
            {product.badge}
          </div>
        )}
        <img
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          alt={product.name}
          src={product.image}
        />
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
          <button 
            className="w-full bg-white text-black py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-black hover:text-white transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
            }}
          >
            Add to Cart
          </button>
          <button 
            className="w-full bg-black text-white py-2.5 text-xs font-semibold tracking-wider uppercase hover:bg-white hover:text-black transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product);
              navigate('/checkout');
            }}
          >
            Buy Now
          </button>
        </div>
      </div>
      <div className="space-y-1">
        <h2 className="text-lg font-headline tracking-tight group-hover:opacity-60 transition-opacity">
          {product.name}
        </h2>
        <p className="text-[11px] font-label text-secondary tracking-widest uppercase">
          {product.price}
        </p>
      </div>
    </div>
  );
}

function ProductGrid() {
  return (
    <div className="flex-grow">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-16">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-32 flex justify-center items-center gap-12">
        <button className="material-symbols-outlined text-primary/30 hover:text-primary transition-colors">
          west
        </button>
        <div className="flex gap-8 text-[11px] font-label tracking-widest uppercase">
          <span className="text-primary border-b border-primary cursor-pointer">
            01
          </span>
          <span className="text-on-surface-variant/40 hover:text-primary transition-colors cursor-pointer">
            02
          </span>
          <span className="text-on-surface-variant/40 hover:text-primary transition-colors cursor-pointer">
            03
          </span>
        </div>
        <button className="material-symbols-outlined text-primary hover:text-primary transition-colors">
          east
        </button>
      </div>
    </div>
  );
}

export default ProductGrid;
