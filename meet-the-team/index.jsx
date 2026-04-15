import React from "react";
import { Helmet } from "react-helmet-async";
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
      <Helmet>
        <title>Meet the Team | Luevano &amp; Co Hair Salon Lancaster CA</title>
        <meta name="description" content="Luxury hair color, extensions &amp; lashes in Lancaster, CA. Book your personal stylist at Luevano &amp; Co — the beauty salon Lancaster CA trusts." />
      </Helmet>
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
