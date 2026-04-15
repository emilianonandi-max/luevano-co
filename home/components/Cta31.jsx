"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { useNavigate } from "react-router-dom";

export function Cta31() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container flex flex-col items-center">
        <div className="mb-12 max-w-lg text-center md:mb-18 lg:mb-20">
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Stop settling. Find your person.
          </h2>
          <p className="md:text-md">
            DM us on Instagram to get started. Tell us who you want and what you need. We'll connect you.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Book now" onClick={() => navigate("/book")}>Book now</Button>
            <Button title="See gallery" variant="secondary" onClick={() => navigate("/gallery")}>
              See our work
            </Button>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1920&q=85"
          className="size-full object-cover"
          alt="Luevano & Co luxury salon interior"
        />
      </div>
    </section>
  );
}
