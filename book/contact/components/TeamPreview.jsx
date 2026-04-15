"use client";

import { Button } from "@relume_io/relume-ui";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { BiLogoInstagram } from "react-icons/bi";

const team = [
  {
    name: "Lily Luevano",
    title: "Co-founder & Color Specialist",
    bio: "Balayage, reverse balayage, platinum, and color correction. 15+ years of experience. The person clients follow for a decade.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    bookingNote: "Book via text: 661.350.7636",
    photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Violet",
    title: "Hair Stylist",
    bio: "Balayage, color correction, and precision cuts. Explains every step. Clients drive hours to see her.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&q=85",
  },
  {
    name: "Maria Luevano",
    title: "Co-founder & Licensed Esthetician",
    bio: "Lash extensions, lash lift & tint. Every set shaped to your eye. Book at @luevano.beauty.",
    instagram: "https://www.instagram.com/luevano.hairdolls",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=85",
  },
];

export function TeamPreview() {
  const navigate = useNavigate();
  return (
    <section id="team-preview" className="bg-black px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="rb-12 mb-12 md:mb-18 lg:mb-20">
          <p className="mb-3 font-semibold text-neutral-400 md:mb-4">Your specialists</p>
          <h2 className="rb-5 mb-5 text-5xl font-bold text-white md:mb-6 md:text-7xl lg:text-8xl">
            Book with the best
          </h2>
          <p className="text-neutral-300 md:text-md">
            Know who you're booking before you walk in.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:gap-x-12">
          {team.map((member, index) => (
            <div key={index} className="flex flex-col">
              <div className="relative mb-5 overflow-hidden md:mb-6">
                <img
                  src={member.photo}
                  alt={`${member.name} photo`}
                  className="aspect-square w-full object-cover"
                />
              </div>
              <div className="mb-3 md:mb-4">
                <h5 className="text-md font-semibold text-white md:text-lg">
                  {member.name}
                </h5>
                <h6 className="text-sm text-neutral-400 md:text-md">
                  {member.title}
                </h6>
              </div>
              <p className="flex-1 text-sm text-neutral-300">{member.bio}</p>
              {member.bookingNote && (
                <p className="mt-3 text-sm font-semibold text-white">{member.bookingNote}</p>
              )}
              <div className="mt-6 grid grid-flow-col grid-cols-[max-content] gap-[0.875rem] self-start">
                <a href={member.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <BiLogoInstagram className="size-6 text-white" />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center md:mt-20 lg:mt-24">
          <Button title="Book now" onClick={() => navigate("/book")}>Book now</Button>
          <Link
            to="/meet-the-team"
            className="ml-4 inline-flex items-center text-sm text-neutral-400 underline underline-offset-4 hover:text-white"
          >
            Meet the full team
          </Link>
        </div>
      </div>
    </section>
  );
}
