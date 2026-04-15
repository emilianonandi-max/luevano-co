"use client";

import React from "react";

export function Testimonial3() {
  return (
    <section id="relume" className="bg-black px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mx-auto mb-12 w-full max-w-lg text-center md:mb-18 lg:mb-20">
          <h1 className="mb-5 text-5xl font-bold text-white md:mb-6 md:text-7xl lg:text-8xl">
            What they say
          </h1>
          <p className="text-neutral-300 md:text-md">Real clients. Real results. Real praise.</p>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-3 md:gap-x-8 lg:gap-x-12 lg:gap-y-16">
          <div className="flex flex-col items-center justify-center border border-neutral-700 p-8 text-center">
            <blockquote className="mb-6 text-md font-bold leading-[1.4] text-white md:text-xl">
              "Elaine does my nails, Kari does my brows, Violet does my hair. The vibes at Luevano & Co are unmatched."
            </blockquote>
            <div className="flex flex-col items-center justify-center">
              <div className="mb-3 md:mb-4">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=85"
                  alt="Evelyn E. testimonial"
                  className="size-14 min-h-14 min-w-14 rounded-full object-cover"
                />
              </div>
              <p className="font-semibold text-white">Evelyn E.</p>
              <p className="text-neutral-400">Lancaster, CA</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center border border-neutral-700 p-8 text-center">
            <blockquote className="mb-6 text-md font-bold leading-[1.4] text-white md:text-xl">
              "I've been going to Lily for almost 2 decades. She's the only person I'll ever trust with my hair."
            </blockquote>
            <div className="flex flex-col items-center justify-center">
              <div className="mb-3 md:mb-4">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=85"
                  alt="Shelly T. testimonial"
                  className="size-14 min-h-14 min-w-14 rounded-full object-cover"
                />
              </div>
              <p className="font-semibold text-white">Shelly T.</p>
              <p className="text-neutral-400">Lancaster, CA</p>
            </div>
          </div>
          <div className="flex flex-col items-center justify-center border border-neutral-700 p-8 text-center">
            <blockquote className="mb-6 text-md font-bold leading-[1.4] text-white md:text-xl">
              "I make an almost 3-hour round trip to see Violet. Worth every mile, every time."
            </blockquote>
            <div className="flex flex-col items-center justify-center">
              <div className="mb-3 md:mb-4">
                <img
                  src="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=85"
                  alt="Chelsea R. testimonial"
                  className="size-14 min-h-14 min-w-14 rounded-full object-cover"
                />
              </div>
              <p className="font-semibold text-white">Chelsea R.</p>
              <p className="text-neutral-400">Driving distance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
