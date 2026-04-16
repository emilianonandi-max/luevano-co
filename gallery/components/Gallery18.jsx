"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@relume_io/relume-ui";
import clsx from "clsx";
import React, { useEffect, useState } from "react";

const useCarousel = () => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  const handleDotClick = (index) => () => {
    if (api) {
      api.scrollTo(index);
    }
  };

  const dotClassName = (index) => {
    return clsx("relative mx-[3px] inline-block size-2 rounded-full", {
      "bg-black": current === index + 1,
      "bg-neutral-darker/40": current !== index + 1,
    });
  };

  return { api, setApi, handleDotClick, dotClassName };
};

const spaceImages = [
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=85", alt: "Luevano & Co salon interior" },
  { src: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=85", alt: "Styling stations with warm lighting" },
  { src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85", alt: "Elegant salon reception area" },
  { src: "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=85", alt: "Vanity mirror with Hollywood lights" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=85", alt: "Stylist at work in the salon" },
  { src: "https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=800&q=85", alt: "Client enjoying their salon experience" },
];

export function Gallery18() {
  const carouselState = useCarousel();
  return (
    // overflow-hidden prevents carousel content from widening the page on mobile,
    // which was causing the browser viewport to zoom out
    <section id="relume" className="overflow-hidden">
      <div className="px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <div className="rb-12 mb-12 text-center md:mb-18 lg:mb-20">
            <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              The space
            </h2>
            <p className="md:text-md">
              Where comfort meets craft. A place built for you.
            </p>
          </div>
          <Carousel
            setApi={carouselState.setApi}
            opts={{ loop: true, align: "start", watchDrag: true }}
          >
            <div className="relative">
              {/* touch-action: pan-y lets Embla capture horizontal swipes
                  without the browser intercepting them as page scroll */}
              <CarouselContent className="ml-0" style={{ touchAction: "pan-y" }}>
                {spaceImages.map((img, i) => (
                  <CarouselItem key={i} className="basis-1/2 px-3 md:basis-1/3 md:px-4">
                    <div className="w-full">
                      <img
                        src={img.src}
                        alt={img.alt}
                        className="aspect-square size-full object-cover"
                        draggable="false"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>

              {/* Arrows: visible on all screen sizes with min 44px touch target */}
              <CarouselPrevious className="size-11 md:size-12 lg:size-14" />
              <CarouselNext className="size-11 md:size-12 lg:size-14" />
            </div>

            <div className="mt-[30px] flex items-center justify-center md:mt-[46px]">
              {spaceImages.map((_, i) => (
                // Enlarged touch target for dots: 44px invisible wrapper around 8px dot
                <button
                  key={i}
                  onClick={carouselState.handleDotClick(i)}
                  className="flex size-11 items-center justify-center"
                  aria-label={`Go to slide ${i + 1}`}
                >
                  <span className={carouselState.dotClassName(i)} />
                </button>
              ))}
            </div>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
