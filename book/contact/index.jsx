import React from "react";
import { Helmet } from "react-helmet-async";
import { SharedNavbar } from "../../src/components/SharedNavbar";
import { Header69 } from "./components/Header69";
import { Cta33 } from "./components/Cta33";
import { Cta32 } from "./components/Cta32";
import { Testimonial3 } from "./components/Testimonial3";
import { TeamPreview } from "./components/TeamPreview";
import { Contact14 } from "./components/Contact14";
import { Faq4 } from "./components/Faq4";
import { SharedFooter } from "../../src/components/SharedFooter";

export default function Page() {
  return (
    <div>
      <Helmet>
        <title>Book an Appointment | Luevano &amp; Co Lancaster CA</title>
        <meta name="description" content="Luxury hair color, extensions &amp; lashes in Lancaster, CA. Book your personal stylist at Luevano &amp; Co — the beauty salon Lancaster CA trusts." />
      </Helmet>
      <SharedNavbar />
      <Header69 />
      <Cta33 />
      <Cta32 />
      <Testimonial3 />
      <TeamPreview />
      <Contact14 />
      <Faq4 />
      <SharedFooter />
    </div>
  );
}
