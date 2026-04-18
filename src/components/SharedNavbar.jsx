"use client";

import { Button, useMediaQuery } from "@relume_io/relume-ui";
import { AnimatePresence, motion } from "framer-motion";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { RxChevronDown } from "react-icons/rx";

const useRelume = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const isMobile = useMediaQuery("(max-width: 991px)");
  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const openOnMobileDropdownMenu = () => setIsDropdownOpen((prev) => !prev);
  const openOnDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(true);
  const closeOnDesktopDropdownMenu = () => !isMobile && setIsDropdownOpen(false);
  const animateMobileMenu = isMobileMenuOpen ? "open" : "close";
  const animateMobileMenuButtonSpan = isMobileMenuOpen
    ? ["open", "rotatePhase"]
    : "closed";
  const animateDropdownMenu = isDropdownOpen ? "open" : "close";
  const animateDropdownMenuIcon = isDropdownOpen ? "rotated" : "initial";
  return {
    toggleMobileMenu,
    openOnDesktopDropdownMenu,
    closeOnDesktopDropdownMenu,
    openOnMobileDropdownMenu,
    animateMobileMenu,
    animateMobileMenuButtonSpan,
    animateDropdownMenu,
    animateDropdownMenuIcon,
  };
};

export function SharedNavbar() {
  const nav = useRelume();
  const navigate = useNavigate();

  return (
    <section
      id="navbar"
      className="flex w-full items-center border-b border-border-primary bg-background-primary md:min-h-18 lg:px-[5%]"
    >
      <div className="mx-auto size-full items-center justify-between lg:flex">
        <div className="grid min-h-16 grid-cols-2 items-center justify-between px-[5%] md:min-h-18 lg:min-h-full lg:px-0">
          <Link to="/" className="flex items-baseline gap-1">
            <span
              style={{ fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 700, color: '#f5ede0', letterSpacing: '-0.01em' }}
            >
              Luevano
            </span>
            <span style={{ color: '#b89a5a', fontFamily: "'Playfair Display', serif", fontSize: '1.25rem', fontWeight: 400, fontStyle: 'italic' }}>
              &amp; Co.
            </span>
          </Link>
          <button
            className="-mr-2 flex size-12 flex-col items-center justify-center justify-self-end lg:hidden"
            onClick={nav.toggleMobileMenu}
          >
            <motion.span
              className="my-[3px] h-0.5 w-6" style={{ backgroundColor: '#F5ECD7' }}
              animate={nav.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: 8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: -45, transition: { delay: 0.2 } },
                closed: { translateY: 0, rotate: 0, transition: { duration: 0.2 } },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6" style={{ backgroundColor: '#F5ECD7' }}
              animate={nav.animateMobileMenu}
              variants={{
                open: { width: 0, transition: { duration: 0.1 } },
                closed: { width: "1.5rem", transition: { delay: 0.3, duration: 0.2 } },
              }}
            />
            <motion.span
              className="my-[3px] h-0.5 w-6" style={{ backgroundColor: '#F5ECD7' }}
              animate={nav.animateMobileMenuButtonSpan}
              variants={{
                open: { translateY: -8, transition: { delay: 0.1 } },
                rotatePhase: { rotate: 45, transition: { delay: 0.2 } },
                closed: { translateY: 0, rotate: 0, transition: { duration: 0.2 } },
              }}
            />
          </button>
        </div>

        <motion.div
          variants={{
            open: { height: "var(--height-open, 100dvh)" },
            close: { height: "var(--height-closed, 0)" },
          }}
          initial="close"
          exit="close"
          animate={nav.animateMobileMenu}
          transition={{ duration: 0.3 }}
          className="overflow-hidden px-[5%] lg:flex lg:items-center lg:overflow-visible lg:px-0 lg:[--height-closed:auto] lg:[--height-open:auto]"
        >
          <nav className="lg:flex lg:items-center">
            <Link
              to="/services"
              className="block py-3 text-left text-md first:pt-7 lg:px-4 lg:py-2 lg:text-base lg:first:pt-2"
            >
              Services
            </Link>
            <Link
              to="/gallery"
              className="block py-3 text-left text-md first:pt-7 lg:px-4 lg:py-2 lg:text-base lg:first:pt-2"
            >
              Gallery
            </Link>
            <Link
              to="/meet-the-team"
              className="block py-3 text-left text-md first:pt-7 lg:px-4 lg:py-2 lg:text-base lg:first:pt-2"
            >
              Team
            </Link>

            <div
              className="lg:relative"
              onMouseEnter={nav.openOnDesktopDropdownMenu}
              onMouseLeave={nav.closeOnDesktopDropdownMenu}
            >
              <button
                className="flex w-full items-center justify-between gap-2 py-3 text-left text-md lg:flex-none lg:justify-start lg:px-4 lg:py-2 lg:text-base"
                onClick={nav.openOnMobileDropdownMenu}
              >
                <span>More</span>
                <AnimatePresence>
                  <motion.div
                    animate={nav.animateDropdownMenuIcon}
                    variants={{
                      rotated: { rotate: 180 },
                      initial: { rotate: 0 },
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <RxChevronDown />
                  </motion.div>
                </AnimatePresence>
              </button>

              <AnimatePresence>
                <motion.nav
                  animate={nav.animateDropdownMenu}
                  initial="close"
                  exit="close"
                  variants={{
                    open: {
                      visibility: "visible",
                      opacity: "var(--opacity-open, 100%)",
                      y: 0,
                      display: "block",
                    },
                    close: {
                      visibility: "hidden",
                      opacity: "var(--opacity-close, 0)",
                      y: "var(--y-close, 0%)",
                      display: "none",
                    },
                  }}
                  transition={{ duration: 0.3 }}
                  className="z-50 bg-background-primary lg:absolute lg:right-0 lg:w-[420px] lg:border lg:border-border-primary lg:py-6 lg:pl-6 lg:pr-8 lg:[--y-close:25%]"
                >
                  <div className="grid grid-cols-1 gap-y-2 py-3 md:py-3 lg:gap-y-4 lg:py-0">
                    <Link
                      to="/meet-the-team"
                      className="block py-2 lg:py-1"
                    >
                      <p className="text-md font-semibold lg:text-base">Meet the Team</p>
                      <p className="hidden text-sm md:block">
                        Get to know the stylists behind the chair
                      </p>
                    </Link>
                    <Link
                      to="/services"
                      className="block py-2 lg:py-1"
                    >
                      <p className="text-md font-semibold lg:text-base">Services</p>
                      <p className="hidden text-sm md:block">
                        Hair, color, lashes, and extensions
                      </p>
                    </Link>
                    <Link
                      to="/gallery"
                      className="block py-2 lg:py-1"
                    >
                      <p className="text-md font-semibold lg:text-base">Gallery</p>
                      <p className="hidden text-sm md:block">
                        Real transformations from real clients
                      </p>
                    </Link>
                    <Link
                      to="/book"
                      className="block py-2 lg:py-1"
                    >
                      <p className="text-md font-semibold lg:text-base">Book / Contact</p>
                      <p className="hidden text-sm md:block">
                        Schedule your appointment with your artist
                      </p>
                    </Link>
                  </div>
                </motion.nav>
              </AnimatePresence>
            </div>
          </nav>

          <div className="mt-6 flex flex-col gap-4 lg:ml-4 lg:mt-0 lg:flex-row lg:items-center">
            <Button
              title="Call"
              variant="secondary"
              size="sm"
              onClick={() => (window.location.href = "tel:+16614180663")}
            >
              Call
            </Button>
            <Button
              title="Book"
              size="sm"
              onClick={() => navigate("/book")}
            >
              Book
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
