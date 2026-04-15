"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@relume_io/relume-ui";
import React, { useEffect, useState } from "react";
import { BiSolidStar } from "react-icons/bi";

const useCarousel = () => {
  const [api, setApi] = useState();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap() + 1);
    api.on("select", () => setCurrent(api.selectedScrollSnap() + 1));
  }, [api]);

  const handleDotClick = (index) => () => {
    if (api) api.scrollTo(index);
  };

  const dotClassName = (index) =>
    `mx-[3px] inline-block size-2 rounded-full ${current === index + 1 ? "bg-black" : "bg-neutral-light"}`;

  return { api, setApi, current, handleDotClick, dotClassName };
};

const testimonials = [
  {
    quote: "I've been going to Lily for almost 2 decades. She shows so much attention to my hair's needs. Always an amazing experience.",
    name: "Shelly T.",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "I moved to Lancaster and after a long search found my one-stop shop. Elaine does my nails, Kari does my brows, Violet does my hair. The vibes at Luevano & Co are unmatched.",
    name: "Evelyn E.",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "Liz has been my stylist for 12 years. When she opened Luevano & Co I followed without hesitation. I make an almost 3-hour round trip. Worth every mile.",
    name: "Chelsea R.",
    location: "Driving distance",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "My first time with Violet. I was so nervous. The minute I walked in I felt welcomed. My hair feels soft even after bleaching. That tells you good products are being used.",
    name: "Maira S.",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=85",
  },
];

export function Testimonial28() {
  const carouselState = useCarousel();
  return (
    <section
      id="relume"
      className="overflow-hidden px-[5%] py-16 md:py-24 lg:py-28"
    >
      <div className="container">
        <div className="rb-12 mb-12 md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            What clients say
          </h2>
          <p className="md:text-md">Real people. Real results. Years of trust.</p>
        </div>
        <Carousel
          setApi={carouselState.setApi}
          opts={{ loop: true, align: "start" }}
        >
          <CarouselContent className="ml-0">
            {testimonials.map((t, i) => (
              <CarouselItem
                key={i}
                className="basis-[95%] pl-0 pr-6 sm:basis-[80%] md:basis-1/2 md:pr-8"
              >
                <div className="flex w-full flex-col items-start justify-between border border-border-primary p-6 md:p-8">
                  <div className="rb-6 mb-6 flex items-center">
                    {[...Array(5)].map((_, s) => (
                      <BiSolidStar key={s} className="mr-1 size-6" />
                    ))}
                  </div>
                  <blockquote className="rb-5 mb-5 md:mb-6 md:text-md">
                    "{t.quote}"
                  </blockquote>
                  <div className="flex w-full flex-col items-start gap-4 md:w-auto md:flex-row md:items-center">
                    <img
                      src={t.avatar}
                      alt={`${t.name} testimonial`}
                      className="size-12 min-h-12 min-w-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p>{t.location}</p>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="rt-8 mt-8 flex items-center justify-between">
            <div className="mt-5 flex w-full items-start justify-start">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={carouselState.handleDotClick(i)}
                  className={carouselState.dotClassName(i)}
                />
              ))}
            </div>
            <div className="flex items-end justify-end gap-2 md:gap-4">
              <CarouselPrevious className="static right-0 top-0 size-12 -translate-y-0" />
              <CarouselNext className="static right-0 top-0 size-12 -translate-y-0" />
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
