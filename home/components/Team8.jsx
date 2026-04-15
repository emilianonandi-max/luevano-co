"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { useNavigate } from "react-router-dom";
import { BiLogoInstagram } from "react-icons/bi";

const artists = [
  {
    name: "Lily Luevano",
    title: "Co-founder & Color Specialist",
    bio: "Balayage, reverse balayage, platinum, and color correction. Clients have followed Lily for over a decade and a half. Her chair is always full for a reason.",
    img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Maria Luevano",
    title: "Co-founder & Licensed Esthetician",
    bio: "Lash extensions, lash lift & tint. @luevano.beauty. Her lash work speaks for itself.",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Violet",
    title: "Hair Stylist",
    bio: "Balayage, color correction, cuts. She explains every step. You leave knowing exactly what happened and why your hair feels this good.",
    img: "https://images.unsplash.com/photo-1614644147724-2d4785d69962?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Monique",
    title: "Certified Painted Hair Artist",
    bio: "Your hair is her canvas. The results are always a masterpiece.",
    img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Kari",
    title: "Brow Specialist",
    bio: "Lancaster's brow guru. Clients book her on repeat and never look back.",
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Elaine",
    title: "Nail Specialist",
    bio: "Known for nail health as much as nail art. Come to grow your nails. Stay because you're obsessed.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=85",
  },
];

export function Team8() {
  const navigate = useNavigate();
  return (
    <section id="relume" className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 max-w-lg md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold md:mb-4">The artists</p>
          <h2 className="rb-5 mb-5 text-5xl font-bold md:mb-6 md:text-7xl lg:text-8xl">
            Find your person
          </h2>
          <p className="md:text-md">
            Every artist here is a specialist. Not a student, not a generalist. Someone who has spent years getting exceptionally good at one thing.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
          {artists.map((a, i) => (
            <div key={i} className="flex flex-col">
              <div className="relative mb-5 aspect-square size-full overflow-hidden md:mb-6 md:pt-[100%]">
                <img
                  src={a.img}
                  alt={a.name}
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="mb-3 md:mb-4">
                <h5 className="text-md font-semibold md:text-lg">{a.name}</h5>
                <h6 className="md:text-md">{a.title}</h6>
              </div>
              <p>{a.bio}</p>
              <div className="mt-6 grid grid-flow-col grid-cols-[max-content] gap-[0.875rem] self-start">
                <a href="https://instagram.com/luevano.co" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <BiLogoInstagram className="size-6" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-14 w-full max-w-md md:mt-20 lg:mt-24">
          <h4 className="mb-3 text-2xl font-bold md:mb-4 md:text-3xl md:leading-[1.3] lg:text-4xl">
            Want to join us?
          </h4>
          <p className="md:text-md">
            We're a collective of specialists, not a traditional salon. If you're a licensed artist in Lancaster who does exceptional work, we'd love to connect.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
            <Button title="See positions" variant="secondary" onClick={() => navigate("/book")}>
              Get in touch
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
