"use client";

import React from "react";

const portfolioImages = [
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85", alt: "Blonde balayage result" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85", alt: "Precision cut and style" },
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85", alt: "Stunning hair transformation" },
  { src: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=1200&q=85", alt: "Rich color treatment" },
  { src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85", alt: "Volume lash set" },
  { src: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85", alt: "Client portrait after color" },
  { src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=85", alt: "Fresh salon look" },
];

export function Gallery10() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Live portfolio
          </h2>
          <p className="md:text-md">
            Follow along. See what we're doing right now.
          </p>
        </div>
        <div className="gap-8 space-y-8 md:columns-3">
          {portfolioImages.map((img, i) => (
            <a key={i} href="#" className="block w-full">
              <img
                src={img.src}
                alt={img.alt}
                className="size-full object-cover"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
