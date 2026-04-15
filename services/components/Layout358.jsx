"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { RxChevronRight } from "react-icons/rx";
import { useNavigate } from "react-router-dom";

export function Layout358() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Elevate</p>
            <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
              Treatments that transform
            </h2>
            <p className="md:text-md">
              Add depth to every service with our premium upgrades.
            </p>
          </div>
        </div>
        <div className="grid auto-cols-fr grid-cols-1 border border-border-primary md:grid-cols-2">
          <div className="flex flex-col justify-center p-6 md:p-8 lg:p-12">
            <div>
              <p className="mb-2 text-sm font-semibold">Add-on</p>
              <h3 className="mb-5 text-4xl font-bold leading-[1.2] md:mb-6 md:text-5xl lg:text-6xl">
                Deep conditioning & gloss treatments
              </h3>
              <p>
                Olaplex, bond repair, and keratin-infused gloss add-ons available with any color or cut service. Protect your investment and leave with hair that feels as good as it looks.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
              <Button title="Add to my service" variant="secondary" onClick={() => navigate("/book")}>
                Add to my service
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
          <div className="flex items-center justify-center">
            <img
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=85"
              className="size-full object-cover"
              alt="Keratin gloss treatment on glossy hair"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
