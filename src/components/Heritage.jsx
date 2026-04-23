function Heritage() {
  return (
    <section className="bg-surface-container-low py-32 px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="relative">
          <img
            alt="Fashion runway with models"
            className="w-full aspect-[4/5] object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAm4HTHjuub3c7Sgftw9jYT93i3txvSf67tDg5eEWBIA6sWOMO9rNmJQwJUE2isLxOWuci9_RNFJ76HIXwuGYZJUrqSf_oBtL9vIm845Li8sLX_aoYhr2ncefqfw8dw-Cny212bRwE0qCWHdQvI_mx3dU8Lp-VivMvbeC1QbX7fPl7MX87HTEaHzpab09qdVeDZcrfG3waQ5jez_q3cJhywlixxORWrPBP97smQHeb7p2LcdycS0YkPajtKQrJBgRaDAkRUDgmxDlU"
          />
          <div className="absolute -bottom-10 -right-10 hidden lg:block w-64 h-80 border border-outline-variant/20 p-4 bg-surface shadow-2xl">
            <img
              alt="Fine silk fabric detail"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA76DyqINpEweXTDp94BjZx4Kte33Lujxq7pV-OXL4iI3vJjoYIITRYJ_dn6gy8abZ3McUhxeMOk2HMaygtoQmGVQT5KzJXrbwBWK9tVH7OLSBB9jt7b5qAwVgaLhudaNmKLFzsHFRaVK8NrCPzvhTH18Vlij5rCwdOppVH_SVMGFx8ekyqWTgUBl1ZmXFPsvBS7oAzp2cF_tu2Q8Gs13id9ZcAW2LxIaW6MtkqyYLZG5DXUKiONyBudqG7rLxVFWcgt-gHMuNYpXE"
            />
          </div>
        </div>
        <div className="md:pl-10">
          <span className="font-label text-[10px] tracking-[0.3rem] uppercase mb-8 block text-on-surface-variant">
            Since 1994
          </span>
          <h2 className="font-headline text-5xl leading-tight mb-10">
            Crafted for the Contemporary Archive.
          </h2>
          <p className="font-body text-on-surface-variant leading-[1.8] mb-8 text-lg">
            The Atelier began with a single vision: to create garments that
            transcend the seasonal cycle. We believe in the longevity of design
            and the emotional resonance of material.
          </p>
          <p className="font-body text-on-surface-variant leading-[1.8] mb-12 italic">
            Every piece is finished by hand in our family-owned workshop,
            ensuring that the human touch remains at the core of our digital
            world.
          </p>
          <button className="px-10 py-4 bg-transparent border border-primary/20 text-primary font-label text-xs tracking-widest uppercase hover:bg-primary hover:text-on-primary transition-all">
            Our Story
          </button>
        </div>
      </div>
    </section>
  );
}

export default Heritage;
