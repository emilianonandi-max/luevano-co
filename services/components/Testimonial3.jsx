"use client";

import React from "react";
import { BiSolidStar } from "react-icons/bi";

const testimonials = [
  {
    quote: "I've been going to Lily for almost 2 decades. She's the only person I'll ever trust with my hair.",
    name: "Shelly T.",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "My hair feels soft even after bleaching. That tells you they're using good products and the right technique.",
    name: "Maira S.",
    location: "Lancaster, CA",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=85",
  },
  {
    quote: "I make an almost 3-hour round trip to see Violet. Worth every mile, every time.",
    name: "Chelsea R.",
    location: "Driving distance",
    avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=85",
  },
];

export function Testimonial3() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
          <h1 className="mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            What clients say
          </h1>
          <p className="md:text-md">
            Real results from women who trusted us with their hair.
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
