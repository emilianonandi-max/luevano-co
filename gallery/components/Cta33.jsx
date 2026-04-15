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
            Ready for your moment
          </h2>
          <p className="md:text-md">
            These transformations are waiting for you. Book your appointment
            and let's make it happen.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 md:mt-8">
            <Button title="Book" onClick={() => navigate("/book")}>Book</Button>
            <Button title="Explore" variant="secondary" onClick={() => navigate("/services")}>
              Explore services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
