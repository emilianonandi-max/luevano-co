"use client";

import React from "react";
import { BiSolidStar } from "react-icons/bi";

const testimonials = [
  {
    quote: "They transformed my hair completely. Worth every penny.",
    name: "Sarah Martinez",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "First time getting lash extensions and I'm obsessed. Professional doesn't begin to cover it.",
    name: "Jennifer Walsh",
    location: "Antelope Valley",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "The color work here is unreal. I've been to three salons and this is the only one I trust.",
    name: "Michelle Torres",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=85",
  },
];

export function Testimonial3() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
          <h1 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Real clients
          </h1>
          <p className="md:text-md">
            4.9 stars from 232 women who know quality.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-12 lg:gap-y-16">
          {testimonials.map((t, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center">
              <div className="mb-6 flex md:mb-8">
                {[...Array(5)].map((_, s) => (
                  <BiSolidStar key={s} className="mr-0.5 size-5" style={{ color: '#b89a5a' }} />
                ))}
              </div>
              <blockquote className="text-md font-bold leading-[1.4] md:text-xl">
                "{t.quote}"
              </blockquote>
              <div className="mt-6 flex flex-col items-center justify-center md:mt-8">
                <div className="mb-3 md:mb-4">
                  <img
                    src={t.avatar}
                    alt={`${t.name} testimonial`}
                    className="size-14 min-h-14 min-w-14 rounded-full object-cover"
                  />
                </div>
                <p className="font-semibold">{t.name}</p>
                <p>{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
