"use client";

import React from "react";

export function Header69() {
  return (
    <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container relative z-10 max-w-lg text-center">
        <h1 className="mb-5 text-6xl font-bold text-text-alternative md:mb-6 md:text-9xl lg:text-10xl">
          Every service. One roof.
        </h1>
        <p className="text-text-alternative md:text-md">
          Hair, color, lashes, brows, nails. Done by specialists who've made it their whole thing. Appointment only.
        </p>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=1920&q=85"
          className="size-full object-cover"
          alt="Hair stylist applying balayage color in luxury salon"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
}
