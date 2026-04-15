"use client";

import { Button, Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@relume_io/relume-ui";
import clsx from "clsx";
import React, { useEffect, useState } from "react";
import { BiLogoInstagram } from "react-icons/bi";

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
    clsx("mx-[3px] inline-block size-2 rounded-full transition-colors", {
      "bg-black": current === index + 1,
      "bg-neutral-300": current !== index + 1,
    });

  return { api, setApi, handleDotClick, dotClassName };
};

const stylists = [
  {
    name: "Lily Luevano",
    title: "Co-founder & Color Specialist",
    bio: "Balayage, reverse balayage, platinum, and color correction. Clients have followed Lily for over 15 years. She reads your hair before she touches it. The result always shows.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    instagramHandle: "@luevano.hairdolls",
    bookingNote: "Book via text: 661.350.7636",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Maria Luevano",
    title: "Co-founder & Licensed Esthetician",
    bio: "Lash extensions, lash lift & tint. Maria is meticulous. Every set is shaped to your eye, never templated. Book directly with Maria at @luevano.beauty.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Violet",
    title: "Hair Stylist",
    bio: "Balayage, color correction, and precision cuts. Violet explains every step so you understand your own hair better after every visit. Clients drive hours for her.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1614644147724-2d4785d69962?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Monique",
    title: "Certified Painted Hair Artist",
    bio: "Your hair is her canvas. Monique does freehand color work that turns heads: from soft lived-in looks to bold, dimensional color art.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Kari",
    title: "Brow Specialist",
    bio: "Lancaster's go-to for brow shaping, waxing, and tinting. Kari sculpts brows that frame your face and match your features, not just a trend.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Elaine",
    title: "Nail Specialist",
    bio: "Known for nail health as much as nail art. Elaine does acrylics, gel, dip, and nail art. She'll tell you if something will damage your natural nail and find you a better option.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=800&q=85",
  },
  {
    name: "Angelica",
    title: "Nail Artist",
    bio: "Nail art specialist. From clean minimalist sets to intricate custom designs. Angelica can match any vibe, any aesthetic, any inspo photo you bring.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=600&h=800&q=85",
  },
];

export function StylistCarousel() {
  const carousel = useCarousel();

  return (
    <>
      {/* Stylist Carousel Section */}
      <section id="stylists" className="overflow-hidden px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <div className="rb-12 mb-12 md:mb-18 lg:mb-20">
            <p className="mb-3 font-semibold md:mb-4">The specialists</p>
            <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Seven artists. One standard.
            </h2>
            <p className="md:text-md">
              Every artist at Luevano & Co is a working professional and a specialist in their craft. You book a specific person, not a random chair.
            </p>
          </div>

          <Carousel
            setApi={carousel.setApi}
            opts={{ loop: true, align: "start" }}
          >
            <CarouselContent className="ml-0">
              {stylists.map((stylist, index) => (
                <CarouselItem
                  key={index}
                  className="basis-[90%] pl-0 pr-6 sm:basis-[75%] md:basis-1/2 md:pr-8 lg:basis-1/3"
                >
                  <div className="flex h-full flex-col border border-border-primary p-6 md:p-8">
                    {/* Photo placeholder */}
                    <div className="relative mb-5 overflow-hidden md:mb-6">
                      <img
                        src={stylist.photo}
                        alt={`${stylist.name} photo`}
                        className="aspect-[3/4] w-full object-cover"
                      />
                    </div>

                    {/* Name + title */}
                    <div className="mb-3 md:mb-4">
                      <h5 className="text-md font-semibold md:text-lg">
                        {stylist.name}
                      </h5>
                      <h6 className="text-sm text-neutral-500 md:text-md">
                        {stylist.title}
                      </h6>
                    </div>

                    <p className="flex-1 text-sm">{stylist.bio}</p>

                    {stylist.bookingNote && (
                      <p className="mt-3 text-sm font-semibold">{stylist.bookingNote}</p>
                    )}

                    {/* Social icons */}
                    <div className="mt-6 flex items-center gap-3">
                      <a href={stylist.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <BiLogoInstagram className="size-6" />
                      </a>
                      {stylist.instagramHandle && (
                        <a
                          href={stylist.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm underline"
                        >
                          {stylist.instagramHandle}
                        </a>
                      )}
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <div className="rt-8 mt-8 flex items-center justify-between">
              <div className="mt-5 flex w-full items-start justify-start">
                {stylists.map((_, i) => (
                  <button
                    key={i}
                    onClick={carousel.handleDotClick(i)}
                    className={carousel.dotClassName(i)}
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

      {/* Join Us Section */}
      <section id="join-us" className="bg-black px-[5%] py-16 md:py-24 lg:py-28">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-3 font-semibold text-neutral-400 md:mb-4">Careers</p>
            <h2 className="mb-5 text-5xl font-bold text-white md:mb-6 md:text-7xl lg:text-8xl">
              Join us
            </h2>
            <p className="mb-8 text-neutral-300 md:text-md">
              We're growing. If you're a licensed stylist, colorist, or lash
              artist in the Antelope Valley. We want to hear from you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                title="See positions"
                variant="secondary-alt"
              >
                See positions
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
