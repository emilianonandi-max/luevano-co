"use client";

import React from "react";

export function Header69() {
  return (
    <section id="relume" className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container relative z-10 max-w-lg text-center">
        <h1 className="mb-5 text-6xl font-bold text-text-alternative md:mb-6 md:text-9xl lg:text-10xl">
          Real transformations
        </h1>
        <p className="text-text-alternative md:text-md">
          Every photo here is one of our clients. No filters, no stock images,
          just the work we do.
        </p>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&w=1920&q=85"
          className="size-full object-cover"
          alt="Beautiful woman with stunning hair transformation"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
}
