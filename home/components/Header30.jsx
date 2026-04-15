"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { useNavigate } from "react-router-dom";

export function Header30() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="relative px-[5%]">
      <div className="container relative z-10">
        <div className="flex max-h-[60rem] min-h-svh items-center justify-center py-16 text-center md:py-24 lg:py-28">
          <div className="w-full max-w-lg">
            <h1 className="mb-5 text-6xl font-bold text-text-alternative md:mb-6 md:text-9xl lg:text-10xl">
              Your hair. Your artist. Your chair.
            </h1>
            <p className="text-text-alternative md:text-md">
              Lancaster's collective of beauty specialists: hair, nails, lashes, and brows, all under one roof. Appointment only.
            </p>
            <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
              <Button title="Book now" onClick={() => navigate("/book")}>Book now</Button>
              <Button title="See gallery" variant="secondary-alt" onClick={() => navigate("/gallery")}>
                See our work
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1920&q=85"
          className="size-full object-cover"
          alt="Luxury hair salon interior with warm golden lighting"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>
    </section>
  );
}
