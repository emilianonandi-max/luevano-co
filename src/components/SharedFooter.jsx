"use client";

import { Button, Input } from "@relume_io/relume-ui";
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  BiLogoInstagram,
  BiLogoTiktok,
} from "react-icons/bi";

const useForm = () => {
  const [email, setEmail] = useState("");
  const handleSetEmail = (e) => setEmail(e.target.value);
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Subscribe:", email);
  };
  return { email, handleSetEmail, handleSubmit };
};

export function SharedFooter() {
  const formState = useForm();
  return (
    <footer id="relume" className="px-[5%] py-12 md:py-18 lg:py-20">
      <div className="container">
        <div className="grid grid-cols-1 gap-x-[8vw] gap-y-12 border border-border-primary p-8 md:gap-y-16 md:p-12 lg:grid-cols-[0.75fr_1fr] lg:gap-y-4">
          <div className="flex flex-col">
            <Link to="/" className="mb-5 md:mb-6">
              <span
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "#f5ede0",
                  letterSpacing: "-0.01em",
                }}
              >
                Luevano
              </span>
              <span
                style={{
                  color: "#b89a5a",
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.25rem",
                  fontWeight: 400,
                  fontStyle: "italic",
                }}
              >
                {" "}
                &amp; Co.
              </span>
            </Link>
            <p className="mb-5 md:mb-6">
              Get beauty tips and exclusive offers sent to your inbox.
            </p>
            <div className="max-w-md">
              <form
                className="mb-3 grid grid-cols-1 gap-x-4 gap-y-3 sm:grid-cols-[1fr_max-content] md:gap-y-4"
                onSubmit={formState.handleSubmit}
              >
                <Input
                  id="footer-email"
                  type="email"
                  placeholder="Your email"
                  value={formState.email}
                  onChange={formState.handleSetEmail}
                />
                <Button
                  title="Subscribe"
                  variant="secondary"
                  size="sm"
                  className="items-center justify-center"
                >
                  Subscribe
                </Button>
              </form>
              <p className="text-xs">
                We respect your privacy and only send what matters.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 items-start gap-y-10 sm:grid-cols-3 sm:gap-x-6 md:gap-x-8 md:gap-y-4">
            <div className="flex flex-col items-start justify-start">
              <h2 className="mb-3 font-semibold md:mb-4">Services</h2>
              <ul>
                <li className="py-2 text-sm">
                  <Link to="/services" className="flex items-center gap-3">
                    <span>Hair</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/services" className="flex items-center gap-3">
                    <span>Color</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/services" className="flex items-center gap-3">
                    <span>Lashes</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/services" className="flex items-center gap-3">
                    <span>Extensions</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/gallery" className="flex items-center gap-3">
                    <span>Gallery</span>
                  </Link>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start justify-start">
              <h2 className="mb-3 font-semibold md:mb-4">Studio</h2>
              <ul>
                <li className="py-2 text-sm">
                  <Link to="/meet-the-team" className="flex items-center gap-3">
                    <span>Meet us</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/book" className="flex items-center gap-3">
                    <span>Book now</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <Link to="/book" className="flex items-center gap-3">
                    <span>Contact</span>
                  </Link>
                </li>
                <li className="py-2 text-sm">
                  <a
                    href="https://maps.google.com/?q=44805+Beech+Ave+Lancaster+CA+93534"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3"
                  >
                    <span>Directions</span>
                  </a>
                </li>
                <li className="py-2 text-sm">
                  <a
                    href="tel:+16614180663"
                    className="flex items-center gap-3"
                  >
                    <span>(661) 418-0663</span>
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start justify-start">
              <h2 className="mb-3 font-semibold md:mb-4">Follow us</h2>
              <ul className="flex flex-col items-start">
                <li className="py-2 text-sm">
                  <a
                    href="https://instagram.com/luevano.co"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3"
                    aria-label="Instagram"
                  >
                    <BiLogoInstagram className="size-6" />
                    <span>@luevano.co</span>
                  </a>
                </li>
                <li className="py-2 text-sm">
                  <a
                    href="https://instagram.com/luevano.beauty"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3"
                    aria-label="Instagram Beauty"
                  >
                    <BiLogoInstagram className="size-6" />
                    <span>@luevano.beauty</span>
                  </a>
                </li>
                <li className="py-2 text-sm">
                  <a
                    href="#"
                    className="flex items-center gap-3"
                    aria-label="TikTok"
                  >
                    <BiLogoTiktok className="size-6" />
                    <span>TikTok</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse items-start justify-between pb-4 pt-6 text-sm md:flex-row md:items-center md:pb-0 md:pt-8">
          <p className="mt-6 md:mt-0">© 2025 Luevano &amp; Co. All rights reserved.</p>
          <ul className="grid grid-flow-row grid-cols-[max-content] justify-center gap-y-4 text-sm md:grid-flow-col md:gap-x-6 md:gap-y-0">
            <li className="underline">
              <Link to="/book">Privacy Policy</Link>
            </li>
            <li className="underline">
              <Link to="/book">Terms of Service</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
