"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const serviceCards = [
  {
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85",
    alt: "Hair cut and styling at Luevano & Co",
    heading: "Cuts & Styling",
    body: "From bobs to layers to blowouts. Lily, Violet, and Monique cut for your face, your lifestyle, and your texture. From $60.",
  },
  {
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=800&q=85",
    alt: "Balayage color treatment",
    heading: "Hair Color & Balayage",
    body: "Balayage, reverse balayage, platinum, and color correction. Lily and Violet have 15+ years of color experience. From $140.",
  },
  {
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85",
    alt: "Lash extensions and brow shaping",
    heading: "Lashes & Brows",
    body: "Maria does lash extensions, lift & tint. Kari is Lancaster's go-to brow specialist for shaping, waxing, and tinting. From $45.",
  },
  {
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=85",
    alt: "Nail art and manicure services",
    heading: "Nails & Pedicures",
    body: "Elaine and Angelica do acrylics, gel, dip, and nail art. Health-first: your natural nail is always the priority. From $60.",
  },
];

export function Layout521() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Our services</p>
            <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Everything you need, under one roof
            </h2>
            <p className="md:text-md">
              Specialists in every category. No generalists, no compromises.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:grid-cols-4">
          {serviceCards.map((card, i) => (
            <div key={i} className="relative p-6">
              <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/50" />
                <img
                  src={card.img}
                  className="size-full object-cover"
                  alt={card.alt}
                />
              </div>
              <div className="relative z-10">
                <div className="mb-3 md:mb-4">
                  <div className="size-12 rounded-full border border-gold opacity-60" style={{ borderColor: '#b89a5a' }} />
                </div>
                <h3 className="mb-2 text-xl font-bold text-text-alternative md:text-2xl">
                  {card.heading}
                </h3>
                <p className="text-text-alternative">{card.body}</p>
                <div className="mt-5 flex items-center md:mt-6">
                  <Button
                    variant="link-alt"
                    size="link"
                    iconRight={<RxChevronRight />}
                    onClick={() => navigate("/book")}
                  >
                    Book
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
