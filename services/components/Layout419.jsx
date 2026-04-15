"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

const hairTypes = [
  {
    img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85",
    alt: "Curly and coily hair treatment",
    label: "Curly and coily",
    body: "Cuts that honor your curl pattern and color that doesn't strip texture. We work with your hair, not against it.",
  },
  {
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
    alt: "Fine and straight hair styling",
    label: "Fine and straight",
    body: "Volume-building cuts and color that adds dimension without weighing fine hair down.",
  },
  {
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1200&q=85",
    alt: "Wavy hair balayage",
    label: "Wavy and textured",
    body: "Effortless beachy texture, balayage that catches the light, and cuts that let waves do their thing.",
  },
  {
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=1200&q=85",
    alt: "Color-treated hair care",
    label: "Color-treated",
    body: "Protective treatments and specialized cuts to keep color-treated hair healthy, shiny, and vibrant.",
  },
];

export function Layout419() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="pt-24 md:pt-0">
      <div className="grid grid-cols-1 gap-y-16 md:grid-cols-2 md:gap-y-0">
        <div>
          <div className="md:sticky md:top-0 md:gap-y-0">
            <div className="flex flex-col items-end md:h-screen md:justify-center">
              <div className="mx-[5%] max-w-md md:ml-[5vw] md:mr-12 lg:mr-20">
                <p className="mb-3 font-semibold md:mb-4">Matched</p>
                <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
                  Services built for your hair
                </h2>
                <p className="md:text-md">
                  We know curly hair needs different hands than straight.
                  Textured hair requires different timing than fine. We've built
                  our menu around what your hair actually is, not what we wish
                  it were.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                  <Button title="Explore" variant="secondary" onClick={() => navigate("/services")}>
                    Explore
                  </Button>
                  <Button
                    title="Book"
                    variant="link"
                    size="link"
                    iconRight={<RxChevronRight />}
                    onClick={() => navigate("/book")}
                  >
                    Book
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div>
          {hairTypes.map((ht, i) => (
            <div
              key={i}
              className="sticky top-0 flex h-screen flex-col justify-center border-t border-t-border-primary bg-background-secondary px-[5%] py-10 md:px-10"
            >
              <div className="max-w-md">
                <div className="mb-6 md:mb-8">
                  <img
                    src={ht.img}
                    alt={ht.alt}
                    className="size-full object-cover"
                  />
                </div>
                <h3 className="mb-3 text-md font-bold md:mb-4 md:text-2xl">
                  {ht.label}
                </h3>
                <p>{ht.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
