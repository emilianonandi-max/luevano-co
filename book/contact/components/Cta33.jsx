"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";

export function Cta33() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto w-full max-w-lg text-center">
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Reserve your time now
          </h2>
          <p className="md:text-md">
            See what's open today and lock in your slot instantly.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Book" onClick={() => (window.location.href = "#booking-form")}>Book</Button>
            <Button title="Call" variant="secondary" onClick={() => (window.location.href = "tel:+16615550147")}>
              Call us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
