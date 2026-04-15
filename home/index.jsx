import React from "react";
import { SharedNavbar } from "../src/components/SharedNavbar";
import { Header30 } from "./components/Header30";
import { Layout357 } from "./components/Layout357";
import { Gallery5 } from "./components/Gallery5";
import { Team8 } from "./components/Team8";
import { Testimonial28 } from "./components/Testimonial28";
import { Cta31 } from "./components/Cta31";
import { Faq6 } from "./components/Faq6";
import { Contact13 } from "./components/Contact13";
import { SharedFooter } from "../src/components/SharedFooter";

export default function Page() {
  return (
    <div>
      <SharedNavbar />
      <Header30 />
      <Layout357 />
      <Gallery5 />
      <Team8 />
      <Testimonial28 />
      <Cta31 />
      <Faq6 />
      <Contact13 />
      <SharedFooter />
    </div>
  );
}
