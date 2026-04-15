import React from "react";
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
