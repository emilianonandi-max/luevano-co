"use client";

import { Button } from "@relume_io/relume-ui";
import React, { Fragment } from "react";
import { RxChevronRight } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const services = [
  {
    num: "01",
    label: "Hair Color & Balayage",
    heading: "Color that lasts and transforms",
    body: "Lily and Violet specialize in balayage, reverse balayage, platinum, and color correction. From $140. Results that make you stop and stare.",
    img: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=85",
    alt: "Precision haircut in luxury salon",
  },
  {
    num: "02",
    label: "Cuts & Styling",
    heading: "The right cut changes everything",
    body: "Cuts that work with your texture, your lifestyle, and your face. From $60. You'll leave knowing how to recreate it at home.",
    img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1200&q=85",
    alt: "Hair coloring treatment being applied",
  },
  {
    num: "03",
    label: "Lashes & Brows",
    heading: "Wake up beautiful every single day",
    body: "Maria does lash extensions, lash lift & tint. Kari is Lancaster's go-to brow specialist. Book one. Come back every time.",
    img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=85",
    alt: "Professional lash extension application",
  },
  {
    num: "04",
    label: "Nails & Pedicures",
    heading: "Nails done right, by people who care",
    body: "Elaine focuses on nail health as much as nail art. Angelica matches any design from your phone, perfectly, every time. From $60.",
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85",
    alt: "Nail art and manicure services",
  },
];

const stickyOffsets = ["top-0 lg:mb-48", "top-16 lg:-mt-32 lg:mb-32", "top-32 lg:-mt-16 lg:mb-16", "top-0 lg:mb-16"];

export function Layout357() {
  const navigate = useNavigate();
  return (
    <section id="relume">
      <div className="sticky top-0">
        {services.map((s, i) => (
          <Fragment key={i}>
            <div className="relative -top-32 h-0" />
            <div className={`relative border-t border-border-primary bg-neutral-white pb-8 md:pb-14 lg:sticky lg:pb-0 ${stickyOffsets[i]}`}>
              <div className="px-[5%]">
                <div className="container">
                  <a href="#" className="flex h-16 w-full items-center underline">
                    <span className="mr-5 font-semibold md:mr-6 md:text-md">{s.num}</span>
                    <h1 className="font-semibold md:text-md">{s.label}</h1>
                  </a>
                  <div className="py-8 md:py-10 lg:py-12">
                    <div className="grid grid-cols-1 gap-y-12 md:items-center md:gap-x-12 lg:grid-cols-2 lg:gap-x-20">
                      <div>
                        <p className="mb-3 font-semibold md:mb-4">Specialist</p>
                        <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
                          {s.heading}
                        </h2>
                        <p className="md:text-md">{s.body}</p>
                        <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                          <Button title="Learn more" variant="secondary" onClick={() => navigate("/services")}>
                            Learn more
                          </Button>
                          <Button
                            title="→"
                            variant="link"
                            size="link"
                            iconRight={<RxChevronRight />}
                            onClick={() => navigate("/book")}
                          >
                            Book now
                          </Button>
                        </div>
                      </div>
                      <div className="relative">
                        <img
                          src={s.img}
                          className="h-[25rem] w-full object-cover sm:h-[30rem] lg:h-[60vh]"
                          alt={s.alt}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </section>
  );
}
