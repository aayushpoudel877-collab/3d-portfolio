// src/sections/MarqueeSection.tsx
import { useRef, useEffect, useState, useCallback } from 'react';

const allGifs = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif',
];

const row1Gifs = allGifs.slice(0, 11);
const row2Gifs = allGifs.slice(11, 21);

function GifTile({ src }: { src: string }) {
  return (
    <div className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden">
      <img
        src={src}
        alt=""
        className="w-full h-full object-cover rounded-2xl"
        loading="lazy"
      />
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  const handleScroll = useCallback(() => {
    if (!sectionRef.current) return;
    const sectionTop = sectionRef.current.offsetTop;
    const scrollOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
    setOffset(scrollOffset);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const tripledRow1 = [...row1Gifs, ...row1Gifs, ...row1Gifs];
  const tripledRow2 = [...row2Gifs, ...row2Gifs, ...row2Gifs];

  return (
    <section ref={sectionRef} className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      {/* Row 1 - Moves RIGHT */}
      <div
        className="flex gap-3 mb-3"
        style={{
          willChange: 'transform',
          transform: `translateX(${offset - 200}px)`,
        }}
      >
        {tripledRow1.map((src, i) => (
          <GifTile key={`r1-${i}`} src={src} />
        ))}
      </div>

      {/* Row 2 - Moves LEFT */}
      <div
        className="flex gap-3"
        style={{
          willChange: 'transform',
          transform: `translateX(${-(offset - 200)}px)`,
        }}
      >
        {tripledRow2.map((src, i) => (
          <GifTile key={`r2-${i}`} src={src} />
        ))}
      </div>
    </section>
  );
}