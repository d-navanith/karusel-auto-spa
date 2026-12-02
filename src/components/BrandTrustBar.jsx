import React from 'react';

export default function BrandTrustBar() {
  const brandLogos = [
    { name: 'BYD', src: '/images/brands/byd.svg', sizeClass: 'h-7 sm:h-9' },
    { name: 'CITROËN', src: '/images/brands/citroen.svg', sizeClass: 'h-11 sm:h-14' },
    { name: 'IVECO', src: '/images/brands/iveco.svg', sizeClass: 'h-7 sm:h-9' },
    { name: 'OPEL', src: '/images/brands/opel.svg', sizeClass: 'h-11 sm:h-14' },
    { name: 'DACIA', src: '/images/brands/dacia.svg', sizeClass: 'h-8 sm:h-10' },
    { name: 'TOYOTA', src: '/images/brands/toyota.svg', sizeClass: 'h-10 sm:h-12' },
    { name: 'RENAULT', src: '/images/brands/renault.svg', sizeClass: 'h-11 sm:h-14' },
    { name: 'ASTRA', src: '/images/brands/astra.svg', sizeClass: 'h-9 sm:h-11' },
    { name: 'VOLVO', src: '/images/brands/volvo.svg', sizeClass: 'h-11 sm:h-14' },
    { name: 'PEUGEOT', src: '/images/brands/peugeot.svg', sizeClass: 'h-12 sm:h-14' },
  ];

  const renderLogoTrack = (prefix) => (
    <div className="flex items-center shrink-0 gap-3 sm:gap-5 pr-3 sm:pr-5">
      {brandLogos.map((brand, idx) => (
        <div
          key={`${prefix}-${idx}`}
          className="shrink-0 flex items-center justify-center h-16 sm:h-24 min-w-[132px] sm:min-w-[205px] px-5 sm:px-9 rounded-xl sm:rounded-2xl bg-white border border-zinc-300/90 shadow-[0_2px_10px_rgba(0,0,0,0.05)] hover:border-[#ff2a1a] hover:shadow-[0_6px_22px_rgba(255,42,26,0.16)] hover:-translate-y-0.5 transition-all duration-300"
        >
          <img
            src={brand.src}
            alt={brand.name}
            className={`${brand.sizeClass} w-auto max-w-[100px] sm:max-w-[160px] object-contain select-none`}
            draggable="false"
          />
        </div>
      ))}
    </div>
  );

  return (
    <section
      aria-label="Automotive Brands"
      className="w-full bg-zinc-100 py-5 sm:py-6 border-y border-zinc-200 shadow-md overflow-hidden relative select-none"
    >
      {/* Subtle edge gradients matching strip background */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-zinc-100 via-zinc-100/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-zinc-100 via-zinc-100/80 to-transparent z-10 pointer-events-none" />

      {/* Continuous Seamless Looping Logo Cards */}
      <div className="animate-logo-marquee flex items-center w-max py-1">
        {renderLogoTrack('set-1')}
        {renderLogoTrack('set-2')}
      </div>
    </section>
  );
}
