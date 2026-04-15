"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { useNavigate } from "react-router-dom";

export function Cta33() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto w-full max-w-lg text-center">
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Ready to book your appointment
          </h2>
          <p className="md:text-md">
            See real-time availability for your service and stylist.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Book now" onClick={() => navigate("/book")}>Book now</Button>
            <Button title="Contact us" variant="secondary" onClick={() => navigate("/book")}>
              Contact us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
