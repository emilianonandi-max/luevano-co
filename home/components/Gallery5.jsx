"use client";

import React from "react";
import { Link } from "react-router-dom";

export function Gallery5() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 text-center md:mb-18 lg:mb-20">
          <h2 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Our work
          </h2>
          <p className="md:text-md">
            Real clients, real results, real hair in Lancaster
          </p>
        </div>
        <div className="grid grid-cols-2 items-start justify-center gap-6 md:gap-8 lg:grid-cols-3">
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85"
              alt="Blonde balayage transformation"
              className="size-full object-cover"
            />
          </Link>
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85"
              alt="Precision haircut and style"
              className="size-full object-cover"
            />
          </Link>
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=800&q=85"
              alt="Vibrant hair color treatment"
              className="size-full object-cover"
            />
          </Link>
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85"
              alt="Beautiful hair extension result"
              className="size-full object-cover"
            />
          </Link>
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85"
              alt="Lash extension close-up"
              className="size-full object-cover"
            />
          </Link>
          <Link to="/gallery">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=800&q=85"
              alt="Luxury salon interior at Luevano & Co"
              className="size-full object-cover"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
