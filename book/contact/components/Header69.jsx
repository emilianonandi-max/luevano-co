"use client";

import React from "react";

export function Header69() {
  return (
    <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container relative z-10 max-w-lg text-center">
        <h1 className="mb-5 text-6xl font-bold text-text-alternative md:mb-6 md:text-9xl lg:text-10xl">
          Find your person. Book your chair.
        </h1>
        <p className="text-text-alternative md:text-md">
          DM us on Instagram @luevano.co. Tell us who you want to see and what you're looking for. We'll handle the rest.
        </p>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1920&q=85"
          className="size-full object-cover"
          alt="Elegant luxury salon reception with fresh flowers"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
}
