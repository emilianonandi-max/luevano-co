"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { BiLogoInstagram, BiEnvelope, BiMap, BiPhone } from "react-icons/bi";
import { RxChevronRight } from "react-icons/rx";

export function Contact13() {
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">Visit us</p>
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Find us in Lancaster
          </h2>
          <p className="md:text-md">
            44805 Beech Ave, Lancaster, CA 93534. Easy parking, stunning interior, and a vibe that makes you feel like you belong.
          </p>
        </div>
        <div className="grid auto-cols-fr grid-cols-1 gap-x-12 gap-y-12 sm:grid-cols-2 md:gap-x-20 md:gap-y-16 lg:grid-cols-[0.5fr_1fr]">
          <div className="grid auto-cols-fr grid-cols-1 gap-x-4 gap-y-10">
            <div>
              <div className="mb-3 md:mb-4">
                <BiLogoInstagram className="size-8" />
              </div>
              <h3 className="mb-2 text-md font-bold leading-[1.4] md:text-xl">
                Instagram
              </h3>
              <p className="mb-2">Book by DM. The fastest way to get your chair.</p>
              <a className="underline" href="https://instagram.com/luevano.co" target="_blank" rel="noopener noreferrer">
                @luevano.co
              </a>
            </div>
            <div>
              <div className="mb-3 md:mb-4">
                <BiPhone className="size-8" />
              </div>
              <h3 className="mb-2 text-md font-bold leading-[1.4] md:text-xl">
                Phone
              </h3>
              <p className="mb-2">Call or text us anytime</p>
              <a className="underline" href="tel:+16614180663">
                (661) 418-0663
              </a>
            </div>
            <div>
              <div className="mb-3 md:mb-4">
                <BiMap className="size-8" />
              </div>
              <h3 className="mb-2 text-md font-bold leading-[1.4] md:text-xl">
                Location
              </h3>
              <p className="mb-2">
                44805 Beech Ave, Lancaster, CA 93534
              </p>
              <div className="mt-5 md:mt-6">
                <Button
                  title="Get directions"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                  onClick={() => window.open("https://maps.google.com/?q=44805+Beech+Ave+Lancaster+CA+93534", "_blank")}
                >
                  Get directions
                </Button>
              </div>
            </div>
          </div>
          <div>
            <iframe
              title="Luevano & Co location map"
              src="https://maps.google.com/maps?q=44805+Beech+Ave,+Lancaster,+CA+93534&output=embed"
              width="100%"
              height="100%"
              className="size-full min-h-[400px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
