import React from "react";
import { SharedNavbar } from "../src/components/SharedNavbar";
import { Header69 } from "./components/Header69";
import { StylistCarousel } from "./components/StylistCarousel";
import { Testimonial3 } from "./components/Testimonial3";
import { Gallery22 } from "./components/Gallery22";
import { Cta33 } from "./components/Cta33";
import { SharedFooter } from "../src/components/SharedFooter";

export default function Page() {
  return (
    <div>
      <SharedNavbar />
      <Header69 />
      <StylistCarousel />
      <Testimonial3 />
      <Gallery22 />
      <Cta33 />
      <SharedFooter />
    </div>
  );
}
